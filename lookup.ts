import {fetchReleaseData} from './releaseRecovery';
import { deinflect } from "./k/src/engine/deinflect";
import type { KotobaCanonicalLexicalService } from "./k/src/module";
import type {
  LexicalLookupPort,
  LexicalCandidate,
} from "./t/src/convergence/sharedContract";
import { contentService } from "./k/src/services/contentLoader";
type Row = [string, string[], string[], string];
const forms = new Map<string, Row[]>();
const norm = (s: string) => s.normalize("NFKC").trim();
let ready: Promise<void> | undefined;
function initialize() {
  return (ready ??= Promise.all([
    contentService.initCore(),
    fetchReleaseData("/locator.json")
      .then((r) => r.json())
      .then((rows: Row[]) => {
        for (const row of rows)
          for (const f of new Set([row[0], ...row[1], ...row[2]].map(norm))) {
            const hits = forms.get(f) ?? [];
            hits.push(row);
            forms.set(f, hits);
          }
      }),
  ])
    .then(() => {})
    .catch((e) => {
      ready = undefined;
      throw e;
    }));
}
export function lookup(
  service: KotobaCanonicalLexicalService,
): LexicalLookupPort {
  return {
    async lookupSurface(q) {
      if (
        q.sourceRef?.domain === "assessment" ||
        q.sourceRef?.kind === "assessment-item"
      )
        return { status: "restricted" };
      const surface = norm(q.surface);
      if (!surface) return { status: "not-found" };
      try {
        await initialize();
        const found = new Map<string, Row>();
        for (const s of [
          surface,
          ...deinflect(surface).map((x) => norm(x.lemma)),
        ]) {
          for (const row of forms.get(s) ?? [])
            if (!q.reading || row[2].some((r) => norm(r) === norm(q.reading!)))
              found.set(row[0], row);
          if (s === surface && found.size) break;
        }
        if (!found.size) return { status: "not-found" };
        // Prefer curriculum packs to general dictionary variants at equal rank.
        const rows = [...found.values()].sort((a,b) =>
          Number(!a[3].startsWith("vocab-"))-Number(!b[3].startsWith("vocab-"))
        ).slice(0, Math.max(1, q.limit ?? 12));
        await service.loadRequiredPacks([...new Set(rows.map((x) => x[3]))]);
        const values: LexicalCandidate[] = rows.map(([id]) => {
          const hit = service.getFullLexeme(id);
          if (hit.status !== "found") throw Error("Missing pack");
          const x = hit.value,
            ko =
              q.preferredLanguage === "ko" &&
              x.senses.some((s) => s.koGradable && s.ko?.length);
          return {
            lexemeId: id,
            writtenForm: x.primaryForm,
            reading: x.primaryReading,
            resolution: found.size > 1 ? "ambiguous" : "candidate",
            gloss: x.senses.slice().sort((a,b)=>Number(b.index===(x.instructionSense??0))-Number(a.index===(x.instructionSense??0)))
              .flatMap((s) => (ko ? s.koGradable ? s.ko : [] : s.en))
              .slice(0, 5)
              .join(" · "),
            glossLanguage: ko ? "ko" : "en",
          };
        });
        return found.size > 1
          ? { status: "ambiguous", candidates: values.map((v) => [v]) }
          : { status: "found", value: values };
      } catch {
        return { status: "unavailable" };
      }
    },
  };
}
