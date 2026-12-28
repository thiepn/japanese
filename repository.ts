import { studyInsights, goalsKey, normalizeStudyGoals, type StudyGoals } from './studyInsights';
import type { ResumableSessionCheckpoint } from './b/src/utils/navigation';
import { parseBackup, sealBackup, recordings as blobs } from "./backupSafety";
import { LEARNING_GOAL_PRESETS } from "./k/src/engine/lexicalIntelligence";
import { SENTENCE_DIRECTORY_BY_ID } from "./b/src/data/sentenceDirectory";
import { buildDailyRecommendation } from "./t/src/engine/planner";
import { buildAdaptiveDailyPlan } from "./k/src/engine/planner";
import { contentService } from "./k/src/services/contentLoader";
import { reviewEventToEvidenceEvent } from "./t/src/convergence/evidenceAdapter";
import { toUnifiedLearningEvidenceEvent } from "./k/src/convergence/evidenceAdapter";
import { openDB } from "idb";
import { createInMemoryFoundationsRepository as foundation } from "./t/src/convergence/repository";
import { createInMemoryKotobaRepository as kotoba } from "./k/src/storage/repository";
import { p05 } from "./k/src/convergence/p05";
import {
  createInMemoryRepository as bunsho,
  toAsyncRepository,
} from "./b/src/convergence/repository";
import { partitionReviewTargetEnvelopes } from "./t/src/convergence/schedulerAdapter";
import { readSharedReviewTargets } from "./b/src/convergence/reviewRows";
import {
  exportSharedMigrationPackageEnvelope as exportT,
  validateCompleteMigrationExport,
} from "./t/src/convergence/migrationExport";
import { validateCompleteMigrationExport as validateK } from "./k/src/convergence/migrationExport";
import { validateMigrationExportBundle } from "./b/src/convergence/migrationExport";
import {
  parseAndValidateBackup,
  envelopeToSnapshot,
} from "./t/src/services/backup";
import { validateBackupJson } from "./k/src/engine/backup";
import type {
  LearningEvidenceEvent,
  ReviewTargetEnvelope,
} from "./t/src/convergence/sharedContract";

export const db = openDB("thiepn-japanese-unified", 1, {
  upgrade(d) {
    for (const s of ["state", "events", "imports"]) d.createObjectStore(s);
  },
});
export const changed = () => window.dispatchEvent(new Event("learner"));
export const failure = (e: unknown) =>
  window.dispatchEvent(new CustomEvent("storageError", { detail: String(e) }));
export const today = () => new Date().toLocaleDateString("sv-SE");
export function due(rows: ReviewTargetEnvelope[]) {
  const time = Date.now(),
    date = today();
  return rows.filter(
    (x) =>
      !x.suspended &&
      (x.due.precision === "instant"
        ? Date.parse(x.due.dueAt) <= time
        : x.due.dueDate <= date),
  );
}
export async function connect() {
  const d = await db;
  const rows = await Promise.all(
    ["t", "k", "b"].map((key) => d.get("state", key)),
  );
  const [t, k, b] = rows.map((x) => x?.data);
  const rev = Object.fromEntries(
    ["t", "k", "b"].map((key, i) => [key, rows[i]?.rev ?? 0]),
  );
  const pendingB = new Map<string, LearningEvidenceEvent>();
  let tail = Promise.resolve(),
    blocked = false;
  function enqueue(
    key: string,
    snapshot: () => Promise<any>,
    event?: string,
    proof?: LearningEvidenceEvent,
  ) {
    const task = tail.then(async () => {
      if (blocked) throw Error("Reload to recover the last saved revision");
      const data = await snapshot();
      const tx = d.transaction(["state", "events"], "readwrite"),
        store = tx.objectStore("state");
      const prev = await store.get(key);
      if ((prev?.rev ?? 0) !== rev[key])
        throw Error("Another tab changed progress. Reload before continuing.");
      if (key === "b") {
        const existing = new Set(
          prev?.data.state.committedReviewEventIds ?? [],
        );
        for (const id of data.state.committedReviewEventIds ?? [])
          if (!existing.has(id)) {
            await tx.objectStore("events").add(true, "commit/b/" + id);
            const proof = pendingB.get(id);
            if (proof)
              await tx.objectStore("events").add(proof, "bunsho/" + id);
          }
      }
      if (event)
        await tx.objectStore("events").add(true, "commit/" + key + "/" + event);
      if (proof)
        await tx
          .objectStore("events")
          .add(proof, proof.sourceApp + "/" + proof.eventId);
      await store.put({ data, rev: rev[key] + 1 }, key);
      await tx.done;
      rev[key]++;
      changed();
    });
    tail = task.catch((e) => {
      blocked = true;
      failure(e);
    });
    return task;
  }
  const tr = foundation(
      { ...t?.state, storageStatus: "indexeddb" },
      t?.recordings,
    ),
    kr = kotoba(k),
    br = bunsho(b?.state);
  if (b?.rollback) br.saveRollback(b.rollback);
  // Keep the in-memory mutation and its durable snapshot together. A second
  // command may not change the first command's snapshot while IndexedDB waits.
  let mutations = Promise.resolve();
  function persist<T extends object>(
    repo: T,
    key: string,
    snapshot: () => Promise<any>,
  ): T {
    return new Proxy(repo, {
      get(obj, p: string) {
        const f = Reflect.get(obj, p);
        if (p === "kind" && key === "t") return "host-supplied";
        if (
          typeof f !== "function" ||
          /^(get|load|read|subscribe|export|validate|parse)/.test(p)
        )
          return f;
        return (...args: any[]) => {
          if (blocked) throw Error("Storage conflict. Reload required.");
          if (p === "commitReview" || p === "commitReviewTransaction") {
            const { reviewEvent: e, target, updatedTarget: m } = args[0];
            if (
              e &&
              (!e.eventId?.trim() ||
                e.targetId !== (target?.targetId ?? m?.id) ||
                (m &&
                  (e.testedAbility !== m.ability ||
                    e.nextRevision !== m.revision)) ||
                (target &&
                  (e.kanaId !== target.kanaId || e.skill !== target.skill)))
            )
              throw Error("Review target mismatch");
          }
          if (key === "b") {
            const result = f.apply(obj, args);
            const snap = { state: br.load(), rollback: br.loadRollback() };
            enqueue(key, async () => snap);
            return result;
          }
          const command = mutations.then(async () => {
            if (blocked) throw Error("Storage conflict. Reload required.");
            const value = await f.apply(obj, args);
            if (value?.committed !== false) {
              const event = args[0]?.reviewEvent;
              const proof = !event
                ? undefined
                : key === "k"
                  ? toUnifiedLearningEvidenceEvent(event, args[0].updatedTarget)
                  : reviewEventToEvidenceEvent(event, {
                      isAssessment:
                        args[0].checkpoint?.purpose === "assessment",
                      exerciseId: event.exerciseId,
                      responseTimeMs: args[0].attempt?.responseTimeMs,
                    });
              await enqueue(key, snapshot, event?.eventId, proof);
            }
            return value;
          });
          mutations = command.then(
            () => {},
            () => {},
          );
          return command;
        };
      },
    });
  }
  const T = persist(tr, "t", async () => ({
    state: await tr.loadState(),
    recordings: await tr.loadRecordings(),
  }));
  const K = persist(kr, "k", async () => ({
    ...(await kr.loadFullState()),
    localStorage: k?.localStorage,
    recordings: await kr.getAllRecordings(),
  }));
  const B = persist(br, "b", async () => br.load());
  async function evidence(e: LearningEvidenceEvent) {
    if (
      !e.eventId?.trim() ||
      !e.entity.id ||
      (e.senseRef && e.senseRef.lexemeId !== e.entity.id)
    )
      throw Error("Invalid event");
    if (e.entity.domain === "lexical" && e.sourceApp !== "kotoba") {
      if (
        e.evidenceClass !== "exposure" ||
        e.metadata?.resolution !== "confirmed"
      )
        return;
      e = { ...e, eligibleForScheduling: false, appliedToSchedule: false };
    }
    if (e.sourceApp === "bunsho") pendingB.set(e.eventId, e);
    await tail;
    pendingB.delete(e.eventId);
    if (blocked) throw Error("Progress was not saved");
    const tx = d.transaction("events", "readwrite"),
      id = e.sourceApp + "/" + e.eventId;
    if (!(await tx.store.get(id))) await tx.store.add(e, id);
    await tx.done;
  }
  function plansFor(
    audioAvailable: boolean,
    s: ReturnType<typeof tr.getSnapshot>,
    l: Awaited<ReturnType<typeof kr.loadFullState>>,
  ) {
    const kana = buildDailyRecommendation({
      targets: Object.values(s.targets),
      lessonProgress: s.lessons,
      confusions: Object.values(s.confusions),
      settings: s.settings,
      now: new Date(),
    });
    const words = buildAdaptiveDailyPlan({
      preferences: l.preferences,
      targets: l.memoryTargets.filter((x) => !x.archivedReason),
      confusions: l.confusions,
      lessonProgress: l.lessonProgress,
      curriculum: contentService.curriculum,
      audioAvailable,
    });
    return {
      kana,
      words,
      checkpoint: s.activeCheckpoint,
      wordResume: l.studySessions.some(
        (x) => !x.completedAt && x.currentIndex < x.queue.length,
      ),
    };
  }
  async function plan(audioAvailable: boolean) {
    return plansFor(audioAvailable, tr.getSnapshot(), await kr.loadFullState());
  }
  async function buildSummary(audio: boolean) {
    const [k,{learningPath}] = await Promise.all([kr.loadFullState(),import("./learningPath")]);
    const t = tr.getSnapshot(), b = br.load();
    const plans = plansFor(audio, t, k);
    const kana = partitionReviewTargetEnvelopes(
      Object.values(t.targets).filter(
        (x) =>
          !x.suspended &&
          (t.settings.includeHandwriting || x.skill !== "handwriting") &&
          (audio || x.skill !== "audio_discrimination"),
      ),
      { desiredRetention: t.settings.desiredRetention, revision: t.revision },
    ).envelopes;
    // Keep unavailable historical records in backups, never offer them as playable.
    const mined = new Set(
      (b.minedSentences ?? []).filter((x) => x.reviewActive).map((x) => x.id),
    );
    const grammar = Object.keys(b.grammarRecords ?? {}).length
      ? (await import("./b/src/data/grammarCatalog")).GRAMMAR_BY_ID
      : {};
    const sentence = readSharedReviewTargets(b).scheduled.filter((x) => {
      if (x.suspended) return false;
      const id = x.sourceTargetId;
      return x.entity.kind === "grammar-target"
        ? Object.hasOwn(grammar, id) && b.grammarRecords?.[id]?.grammarId === id
        : (Object.hasOwn(SENTENCE_DIRECTORY_BY_ID, id) || mined.has(id)) &&
            b.records[id]?.sentenceId === id;
    });
    const targets = k.memoryTargets.filter(
      (x) =>
        !x.archivedReason &&
        !x.suspended &&
        (audio || x.ability !== "vocab-listening") &&
        (k.preferences.handwritingEnabled || x.ability !== "kanji-handwriting"),
    );
    const all = [
      ...kana,
      ...targets.map((x) => p05.scheduler.toReviewTargetEnvelope(x)),
      ...sentence,
    ];
    const rows = due([
      ...kana,
      ...plans.words.unifiedDueTargets.map((x) =>
        p05.scheduler.toReviewTargetEnvelope(x),
      ),
      ...sentence,
    ]);
    const date = today(),
      log = b.dailyLogs[date];
    const kanaToday = t.sessions.filter((x) => x.localDate === date);
    const newKana = new Set(kanaToday.flatMap((x) => x.introducedKanaIds)).size;
    const newWords = new Set(
      targets
        .filter(
          (x) => new Date(x.createdAt).toLocaleDateString("sv-SE") === date,
        )
        .map((x) => x.entityId),
    ).size;
    const insights = studyInsights(t, k, b);
    const studyGoals=normalizeStudyGoals(await d.get("state",goalsKey));
    const todayInsight = insights.days[insights.days.length - 1];
    const knownMinutes = Math.floor(todayInsight.recordedMs / 60000);
    const completedToday = todayInsight.reviews.reduce((total,n)=>total+n,0);
    return {
      rows,
      all,
      plans,
      path: learningPath(t,k,b,audio,new Date(),studyGoals),
      insights,
      studyGoals,
      placement: (b.assessmentAttempts||[]).filter(x=>x.assessmentId==="multidimensional-placement")
        .sort((a,b)=>b.completedAt.localeCompare(a.completedAt))[0]||null,
      goal: t.settings.dailyGoalMinutes,
      focus: LEARNING_GOAL_PRESETS.find(
        (p) => p.id === k.preferences.activeGoalPreset,
      ),
      wordLevel: k.preferences.selectedLevel,
      courseLevel:
        b.settings.academyFocus?.sentenceCourse ?? b.settings.selectedLevel,
      completed: t.sessions.length,
      words: k.memoryTargets.filter((x) => !x.archivedReason).length,
      sentences: Object.keys(b.records).length,
      grammar: Object.keys(b.grammarRecords ?? {}).length,
      bResume: Object.keys(b.sessionCheckpoints ?? {}).length > 0,
      // Exact checkpoint identities, not a boolean or a guessed activity.
      resumable: [
        ...(t.activeCheckpoint ? [{
          glyph: "あ", title: {...t.activeCheckpoint.title,de:t.activeCheckpoint.title.de||t.activeCheckpoint.title.en},
          detail: `${Math.min(t.activeCheckpoint.currentIndex + 1,t.activeCheckpoint.items.length)} / ${t.activeCheckpoint.items.length}`,
          href: "/?module=foundations&section=resume#hub", updatedAt: t.activeCheckpoint.updatedAt
        }] : []),
        ...k.studySessions.filter(x => !x.completedAt && x.currentIndex < x.queue.length).map(x => ({
          glyph: x.mode.startsWith("kanji") ? "字" : "語",
          title: {en:x.title || "Vocabulary session",ko:x.title || "어휘 학습",de:x.title || "Wortschatztraining"},
          detail: `${x.currentIndex + 1} / ${x.queue.length}`,
          href: "/?module=kotoba&section=resume&checkpoint=" + encodeURIComponent(x.sessionId),
          updatedAt: x.updatedAt
        })),
        ...(Object.values(b.sessionCheckpoints ?? {}) as ResumableSessionCheckpoint[]).filter(x=>x && typeof x.id==="string" && typeof x.titleEn==="string").map(x => ({
          glyph: x.kind === "reading" ? "読" : x.kind === "dialogue" ? "話" : "文",
          title: {en:x.titleEn,ko:x.titleKo,de:x.titleDe || x.titleEn},
          detail: x.level || "",
          href: x.id==="active-listening-lab" || x.id==="active-listening-depth" ? "/?module=bunshou&section=reading&lab=1&resumeListening=1&level="+encodeURIComponent(x.level??"")+(x.id==="active-listening-depth"?"&depth=1&depthQuestion="+encodeURIComponent(String((x.listeningState as {key?:string}|undefined)?.key??"").slice(6)):"") : "/?module=bunshou&section=resume&checkpoint=" + encodeURIComponent(x.id),
          updatedAt:x.updatedAt
        })),
      ].sort((a,b) => String(b.updatedAt).localeCompare(String(a.updatedAt))),
      mistakes: (b.mistakes ?? []).filter(
        (x) => !x.resolved && !x.dismissed && x.academy !== "assessment",
      ).length,
      introduced: Object.keys(t.lessons).length,
      dailyNew: Math.max(
        0,
        b.settings.dailyNewTarget -
          newKana -
          newWords -
          (log?.newStudiedCount ?? 0),
      ),
      completedToday,
      knownMinutes,
      log,
    };
  }
  let cached:
    { tag: string; data: ReturnType<typeof buildSummary> } | undefined;
  function summary(audio: boolean) {
    const tag = [
      rev.t,
      rev.k,
      rev.b,
      audio,
      Math.floor(Date.now() / 60000),
      !!contentService.curriculum,
    ].join("/");
    if (!cached || cached.tag !== tag) {
      const data = buildSummary(audio);
      cached = { tag, data };
      void data.catch(() => {
        if (cached?.data === data) cached = undefined;
      });
    }
    return cached.data;
  }
  async function saveStudyGoals(value: Partial<StudyGoals>) {
    if(Object.keys(value).some(key=>key!=="sessionMinutes"))await flush();
    if(blocked)throw Error("Storage conflict. Reload required.");
    const tx=d.transaction("state","readwrite");
    const goals=normalizeStudyGoals({...normalizeStudyGoals(await tx.store.get(goalsKey)),...value});
    await tx.store.put(goals,goalsKey);await tx.done;
    cached = undefined;
    changed();
    return goals;
  }
  async function workload(audio: boolean) {
    return (await summary(audio)).rows;
  }
  async function exportWords(includeRecordingBlobs: boolean) {
    await flush();
    const { buildCompleteMigrationExport } =
      await import("./k/src/convergence/migrationExport");
    return buildCompleteMigrationExport({
      repository: K,
      localStorageSnapshot: k?.localStorage ?? {},
      includeRecordingBlobs,
    });
  }
  async function exportSentences() {
    await flush();
    const { buildCompleteMigrationExportFromRepository } =
      await import("./b/src/convergence/migrationExport");
    return buildCompleteMigrationExportFromRepository(toAsyncRepository(B));
  }
  async function backup(includeArchivedOriginals = true) {
    await flush();
    const { buildSharedMigrationPackageEnvelopeFromRepository: exportB } =
      await import("./b/src/convergence/sharedAdapters");
    const before = { ...rev };
    const bundles = await Promise.all([
      exportT(T, {
        includeRecordingBlobs: true,
        sessionStorageSnapshot: t?.state?.sessionState ?? {
          studyTimer: null,
          flashcardPrefs: null,
          customPracticePrefs: null,
        },
      }),
      p05.exportMigration(K, k?.localStorage),
      exportB(toAsyncRepository(B)),
    ]);
    const tx = d.transaction(["state", "events", "imports"], "readonly");
    const states = tx.objectStore("state"),
      events = tx.objectStore("events");
    for (const key of ["t", "k", "b"]) {
      if (
        ((await states.get(key))?.rev ?? 0) !== before[key] ||
        rev[key] !== before[key]
      )
        throw Error("Progress changed during backup. Reload and retry.");
    }
    const snapshot = {
      bundles,
      profile: await states.get("profile"),
      [goalsKey]: await states.get(goalsKey),
      "shared-texts/b": await states.get("shared-texts/b"),
      "shared-texts/k": await states.get("shared-texts/k"),
      "review-round-1": await states.get("review-round-1"),
      "native-collection-v1": await states.get("native-collection-v1"),
      collection: await states.get("collection"),
      events: (await events.getAll()).filter((x) => x?.eventId),
      commitKeys: (await events.getAllKeys()).filter((k) =>
        String(k).startsWith("commit/"),
      ),
      // Portability files carry active records and media, not recursively embedded
      // copies of older imported files. The original complete export is unchanged.
      originals: includeArchivedOriginals ? (await tx.objectStore("imports").getAll()).filter(
        (x) => typeof x === "string",
      ) : [],
      ...(!includeArchivedOriginals ? {transfer:{createdAt:new Date().toISOString(),version:1}} : {}),
    };
    await tx.done;
    return sealBackup(snapshot);
  }
  async function decodeImport(text: string) {
    const { raw, hash, unified } = await parseBackup(text);
    const items = unified ? raw.bundles : [raw];
    const entries = new Map<string, any>();
    for (const item of items) {
      const x = item.originalBundle ?? item;
      if (!x || typeof x !== "object") throw Error("Invalid bundle");
      const domain = x.rawRecords
        ? "t"
        : x.rawStorage
          ? "k"
          : x.rawState
            ? "b"
            : null;
      if (unified && !domain) throw Error("Invalid domain bundle");
      if (domain && entries.has(domain))
        throw Error("Duplicate module in backup");
      if (
        item.originalBundle &&
        (item.unifiedContractVersion !== "2.0.0" ||
          item.sourceApp !== x.manifest?.sourceApp)
      )
        throw Error("Mismatched envelope");
      if (x.rawRecords && validateCompleteMigrationExport(x).ok)
        entries.set("t", {
          state: x.rawRecords,
          recordings: blobs(x.attachments.recordings),
        });
      else if (x.rawStorage && validateK(JSON.stringify(x)).valid)
        entries.set("k", {
          ...x.rawStorage.indexedDb,
          localStorage: x.rawStorage.localStorage,
          recordings: blobs(x.manifest.attachmentInventory ?? []),
        });
      else if (x.rawState && validateMigrationExportBundle(x).valid)
        entries.set("b", { state: x.rawState, rollback: x.rollbackSnapshot });
      else {
        if (domain) throw Error("Invalid domain data");
        const f = parseAndValidateBackup(text),
          l = validateBackupJson(text),
          s = br.parseBackupJson(text);
        if (f.ok && f.envelope)
          entries.set("t", { state: envelopeToSnapshot(f.envelope) });
        else if (l.valid && l.payload) {
          const temp = kotoba();
          await temp.restoreValidatedBackup(l.payload);
          entries.set("k", await temp.loadFullState());
        } else if (s.state) entries.set("b", { state: s.state });
        else throw Error("Unsupported or invalid backup");
      }
    }
    return {raw,hash,unified,entries};
  }
  const transferKeys=["profile",goalsKey,"collection","shared-texts/b","shared-texts/k","review-round-1","native-collection-v1"] as const;
  const domainKeys=["t","k","b"] as const;
  const rollbackPointer="r120-transfer-rollback";
  const domainCounts=(key:string,data:any)=>{
    const count=(x:any)=>Array.isArray(x)?x.length:x&&typeof x==="object"?Object.keys(x).length:0;
    if(key==="t")return {targets:count(data?.state?.targets),activity:count(data?.state?.sessions),recordings:count(data?.recordings)};
    if(key==="k")return {targets:count(data?.memoryTargets),activity:count(data?.exerciseAttempts),recordings:count(data?.recordings)};
    return {targets:count(data?.state?.records)+count(data?.state?.grammarRecords),activity:count(data?.state?.practiceHistory),recordings:0};
  };
  async function inspectTransfer(text:string){
    await flush();
    const {raw,hash,entries}=await decodeImport(text);
    const tx=d.transaction(["state","imports"],"readonly");
    const states=tx.objectStore("state");
    const modules=await Promise.all(domainKeys.filter(key=>entries.has(key)).map(async key=>{
      const saved=await states.get(key);
      return {key,existing:Boolean(saved),current:domainCounts(key,saved?.data),incoming:domainCounts(key,entries.get(key))};
    }));
    const alreadyImported=Boolean(await tx.objectStore("imports").getKey(hash));
    await tx.done;
    return {modules,alreadyImported,canReplace:raw.format==="thiepn-2"&&entries.size===3,
      createdAt:typeof raw.transfer?.createdAt==="string"?raw.transfer.createdAt:undefined};
  }
  async function previousTransferInfo(){
    const pointer=await d.get("state",rollbackPointer);
    return pointer?.date as string|undefined;
  }
  async function previousTransfer(){
    const tx=d.transaction(["state","imports"],"readonly");
    const pointer=await tx.objectStore("state").get(rollbackPointer);
    const text=pointer&&await tx.objectStore("imports").get(pointer.key);
    await tx.done;
    return typeof text==="string"?{text,date:String(pointer.date)}:undefined;
  }
  async function replaceFromTransfer(text:string){
    await flush();
    const {raw,hash,entries}=await decodeImport(text);
    if(raw.format!=="thiepn-2"||entries.size!==3||domainKeys.some(key=>!entries.has(key)))
      throw Error("Replacing this device requires a checksummed complete three-academy file.");
    const expected={...rev};
    const previous=await backup(false);
    const previousText=JSON.stringify(previous);
    await flush();
    const tx=d.transaction(["state","events","imports"],"readwrite");
    const states=tx.objectStore("state"),events=tx.objectStore("events"),archive=tx.objectStore("imports");
    try{
      // The old snapshots and event ledger must still match what we just exported.
      // Any concurrent write or quota failure aborts the whole replacement.
      for(const key of domainKeys){
        if(rev[key]!==expected[key]||((await states.get(key))?.rev??0)!==expected[key])
          throw Error("Progress changed during transfer. Reload and preview the file again.");
      }
      for(const key of transferKeys){
        if(JSON.stringify(await states.get(key))!==JSON.stringify(previous[key]))
          throw Error("Settings or shared content changed during transfer. Reload and retry.");
      }
      const currentEvents=(await events.getAll()).filter(x=>x?.eventId);
      const currentCommits=(await events.getAllKeys()).filter(key=>String(key).startsWith("commit/"));
      if(JSON.stringify(currentEvents)!==JSON.stringify(previous.events)||JSON.stringify(currentCommits)!==JSON.stringify(previous.commitKeys))
        throw Error("Study history changed during transfer. Reload and retry.");
      const key="transfer-rollback/"+crypto.randomUUID(),date=new Date().toISOString();
      await archive.add(previousText,key);
      await states.put({key,date},rollbackPointer);
      if(!(await archive.getKey(hash)))await archive.add(text,hash);
      for(const domain of domainKeys)await states.put({data:entries.get(domain),rev:expected[domain]+1},domain);
      for(const key of transferKeys){
        if(raw[key]===undefined)await states.delete(key);
        else await states.put(key===goalsKey?normalizeStudyGoals(raw[key]):raw[key],key);
      }
      await events.clear();
      for(const key of raw.commitKeys??[])await events.put(true,key);
      for(const event of raw.events??[])await events.add(event,event.sourceApp+"/"+event.eventId);
      await tx.done;
      // This host still contains pre-transfer in-memory repositories. Refuse
      // subsequent writes until the UI reloads them from the committed revision.
      blocked=true;cached=undefined;
      return "Transfer complete";
    }catch(error){
      try{tx.abort();}catch{}
      await tx.done.catch(()=>{});
      throw error;
    }
  }
  async function ingest(text: string, preview = false) {
    await flush();
    const {raw,hash,unified,entries}=await decodeImport(text);
    await flush();
    if (preview) {
      if (await d.getKey("imports", hash)) return "Already imported";
      const names: Record<string, string> = {
        b: "Grammar and sentences",
        k: "Vocabulary and kanji",
        t: "Kana",
      };
      return (
        await Promise.all(
          [...entries.keys()].map(
            async (key) =>
              names[key] +
              ((await d.getKey("state", key))
                ? " — keep current, archive incoming"
                : " — restore"),
          ),
        )
      ).join("\n");
    }
    const tx = d.transaction(["imports", "state", "events"], "readwrite"),
      archive = tx.objectStore("imports"),
      states = tx.objectStore("state");
    if (await archive.getKey(hash)) return "Already imported";
    await archive.add(text, hash);
    const skipped: string[] = [];
    for (const [key, data] of entries) {
      if (await states.getKey(key)) {
        skipped.push(key);
        continue;
      }
      await states.add({ data, rev: 1 }, key);
    }
    if (unified) {
      for (const id of raw.commitKeys ?? []) {
        const owner = id.split("/")[1];
        if (!skipped.includes(owner))
          await tx.objectStore("events").put(true, id);
      }
      if (!skipped.length)
        for (const key of ["review-round-1", "native-collection-v1"]) {
          if (raw[key] && !(await states.getKey(key)))
            await states.add(raw[key], key);
        }
      for (const key of [
        "profile",
        "collection",
        "shared-texts/b",
        "shared-texts/k",
      ])
        if (!skipped.length && raw[key] && !(await states.getKey(key)))
          await states.add(raw[key], key);
      if (!skipped.length && raw[goalsKey] && !(await states.getKey(goalsKey)))
        await states.add(normalizeStudyGoals(raw[goalsKey]), goalsKey);
      for (const e of raw.events ?? [])
        if (e?.eventId) {
          const owner =
            e.sourceApp === "foundations"
              ? "t"
              : e.sourceApp === "kotoba"
                ? "k"
                : e.sourceApp === "bunsho"
                  ? "b"
                  : null;
          if (!owner || !entries.has(owner) || skipped.includes(owner))
            continue;
          const id = e.sourceApp + "/" + e.eventId;
          if (!(await tx.objectStore("events").getKey(id)))
            await tx.objectStore("events").add(e, id);
        }
    }
    await tx.done;
    return skipped.length
      ? "Original archived. Existing modules kept unchanged: " +
          skipped.join(", ")
      : "Import complete";
  }
  // Share only explicit learner saves. Keep source IDs and local reading progress
  // separate. Never infer a vocabulary sense or activate a review from a save.
  const lastTextScan:Partial<Record<"k"|"b",string>>={};
  async function shareTexts(to: "k" | "b") {
    const tag=[rev.t,rev.k,rev.b].join('/');
    if(lastTextScan[to]===tag)return;
    const state = br.load(),
      words = await kr.loadFullState();
    const prefix = "thiepn:shared:";
    const sources = tr
      .getSnapshot()
      .hubWorkspace.captureItems.filter(
        (c) =>
          !c.done &&
          (c.target === "general" ||
            c.target === (to === "k" ? "kotoba" : "bunshou")),
      )
      .map((c) => ({
        id: prefix + "capture:" + c.id,
        title: c.text.slice(0, 60),
        text: c.text,
        date: c.createdAt,
      }));
    if (to === "k") {
      for (const doc of state.personalTexts ?? [])
        if (!doc.id.startsWith(prefix))
          sources.push({
            id: prefix + "bunsho:" + doc.id,
            title: doc.title,
            text: doc.rawText,
            date: doc.createdDate,
          });
      for (const row of state.minedSentences ?? [])
        sources.push({
          id: prefix + "sentence:" + row.id,
          title: row.sourceTitle,
          text: row.japanese,
          date: row.savedDate,
        });
    } else {
      for (const doc of words.savedTexts)
        if (!doc.id.startsWith(prefix) && doc.text.length <= 20000)
          sources.push({
            id: prefix + "kotoba:" + doc.id,
            title: doc.title,
            text: doc.text,
            date: doc.createdAt,
          });
    }
    const seenKey = "shared-texts/" + to;
    const seen = new Set<string>((await d.get("state", seenKey)) ?? []);
    const existing = new Set(
      (to === "k" ? words.savedTexts : (state.personalTexts ?? [])).map(
        (doc) => doc.id,
      ),
    );
    const additions = sources.filter(
      (x) => x.text.trim() && !seen.has(x.id) && !existing.has(x.id),
    );
    if (!additions.length) {lastTextScan[to]=tag;return;}
    if (to === "b") {
      B.save({
        ...state,
        personalTexts: [
          ...(state.personalTexts ?? []),
          ...additions.map((x) => ({
            id: x.id,
            title: x.title,
            rawText: x.text,
            createdDate: x.date.slice(0, 10),
          })),
        ],
      });
      await tail;
    } else {
      for (const x of additions) {
        const date = x.date.length === 10 ? x.date + "T00:00:00.000Z" : x.date;
        await K.savePersonalText({
          id: x.id,
          title: x.title,
          text: x.text,
          createdAt: date,
          updatedAt: date,
          source: x.id.startsWith(prefix + "capture:")
            ? "Foundations"
            : "Bunsho",
          scrollPosition: 0,
          minedIds: [],
        });
      }
    }
    if (!blocked)
      await d.put("state", [...seen, ...additions.map((x) => x.id)], seenKey);
  }
  async function flush() {
    await mutations;
    await tail;
    if (blocked) throw Error("Storage conflict. Reload required.");
  }
  return {
    T,
    K,
    B,
    flush,
    shareTexts,
    plan,
    evidence,
    summary,
    saveStudyGoals,
    workload,
    exportWords,
    exportSentences,
    backup,
    ingest,
    inspectTransfer,
    replaceFromTransfer,
    previousTransfer,
    previousTransferInfo,
  };
}
