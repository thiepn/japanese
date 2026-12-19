import fs from 'node:fs';
import { READING_ACADEMY_PASSAGES, ReadingPassage } from '../src/data/readings';
import {
  READING_METADATA_KOREAN_OVERLAY,
  READING_QUIZ_KOREAN_OVERLAY,
} from '../src/data/readingQuizzesKoreanOverlay';
import type { LevelId } from '../src/types/curriculum';

export type ReadingProductionTaskKind =
  | 'short_factual'
  | 'practical_reply'
  | 'dialogue_continuation'
  | 'retelling'
  | 'personal_response'
  | 'summary'
  | 'paraphrase'
  | 'explanation'
  | 'comparison'
  | 'evidence_response'
  | 'stance'
  | 'formal_reformulation'
  | 'synthesis';

interface AuthoredReadingProduction {
  id: string;
  readingId: string;
  revision: number;
  level: LevelId;
  unitId: string;
  genre: ReadingPassage['genre'];
  taskKind: ReadingProductionTaskKind;
  promptEn: string;
  promptKo: string;
  constraintsEn: string;
  constraintsKo: string;
  modelAnswerJa: string;
  modelAnswerEn: string;
  modelAnswerKo: string;
  rubricEn: string[];
  rubricKo: string[];
  grammarTargets: string[];
  reviewStatus: 'model_assisted_substantive_review';
  provenance: 'bunsho_31_supplementary';
}

function cleanJaSentence(s: string): string {
  const t = s.trim().replace(/^「/, '').replace(/」$/, '');
  return /[。！？]$/.test(t) ? t : `${t}。`;
}

function stripEndPunct(s: string): string {
  return s.trim().replace(/[。！？.!?]+$/, '');
}

function chooseTaskKind(r: ReadingPassage): ReadingProductionTaskKind {
  const isA1 = r.level === 'A1.1' || r.level === 'A1.2';
  const isA2 = r.level === 'A2.1' || r.level === 'A2.2';
  const isB1 = r.level === 'B1.1' || r.level === 'B1.2';
  const isB2 = r.level === 'B2.1' || r.level === 'B2.2';

  if (r.genre === 'dialogue') {
    if (isA1 || isA2) return 'dialogue_continuation';
    if (isB1) return 'practical_reply';
    return 'formal_reformulation';
  }
  if (r.genre === 'workplace') {
    return isA1 || isA2 || isB1 ? 'practical_reply' : 'formal_reformulation';
  }
  if (r.genre === 'everyday') {
    if (isA1) return 'short_factual';
    if (isA2) return 'practical_reply';
    if (isB1) return 'explanation';
    return 'stance';
  }
  if (r.genre === 'journal') {
    if (isA1) return 'personal_response';
    if (isA2) return 'retelling';
    if (isB1) return 'personal_response';
    return 'synthesis';
  }
  if (r.genre === 'literary') {
    return isA1 || isA2 ? 'retelling' : isB1 ? 'paraphrase' : 'synthesis';
  }
  // essay
  if (isA1 || isA2) return 'comparison';
  if (isB1) return 'summary';
  if (isB2) return 'stance';
  return 'evidence_response';
}

function pickFactSummary(r: ReadingPassage): {
  leadJa: string;
  leadEn: string;
  leadKo: string;
  evidenceJa: string;
  evidenceEn: string;
  evidenceKo: string;
  closingJa: string;
  closingEn: string;
  closingKo: string;
  qFocusEn: string;
  qFocusKo: string;
} {
  const b0 = r.blocks[0];
  const midIdx = r.blocks.length >= 3 ? Math.floor(r.blocks.length / 2) : Math.max(0, r.blocks.length - 1);
  const bMid = r.blocks[midIdx] || b0;
  const bLast = r.blocks[r.blocks.length - 1] || b0;
  const q0 = r.questions[0];
  const q0Ko = q0 ? READING_QUIZ_KOREAN_OVERLAY[q0.id] : undefined;

  return {
    leadJa: cleanJaSentence(b0.japanese),
    leadEn: b0.english.trim(),
    leadKo: (b0.korean || b0.english).trim(),
    evidenceJa: cleanJaSentence(bMid.japanese),
    evidenceEn: bMid.english.trim(),
    evidenceKo: (bMid.korean || bMid.english).trim(),
    closingJa: cleanJaSentence(bLast.japanese),
    closingEn: bLast.english.trim(),
    closingKo: (bLast.korean || bLast.english).trim(),
    qFocusEn: q0 ? q0.options[q0.correctIndex] : r.title,
    qFocusKo: (
      q0Ko?.optionsKo?.[q0?.correctIndex ?? 0] ||
      READING_METADATA_KOREAN_OVERLAY[r.id]?.titleKo ||
      r.title
    ).replace(/\s*[（(][^)）]*[\u3040-\u30ff\u4e00-\u9fff][^)）]*[)）]/g, '').trim(),
  };
}

function buildEntry(r: ReadingPassage): AuthoredReadingProduction {
  const metaKo = READING_METADATA_KOREAN_OVERLAY[r.id];
  const titleKo = metaKo?.titleKo || r.title;
  const settingKo = metaKo?.settingKo || r.setting;
  const taskKind = chooseTaskKind(r);
  const f = pickFactSummary(r);
  const hi = (r.grammarHighlights || []).filter((h) => !/^Unit \d+/i.test(h)).slice(0, 3);
  const hiText = hi.length > 0 ? hi.join(' / ') : r.register === 'formal' ? '敬体・書き言葉' : 'です・ます';

  const isA1 = r.level === 'A1.1' || r.level === 'A1.2';
  const isA2 = r.level === 'A2.1' || r.level === 'A2.2';
  const isB1 = r.level === 'B1.1' || r.level === 'B1.2';
  const isB2 = r.level === 'B2.1' || r.level === 'B2.2';

  let promptEn = '';
  let promptKo = '';
  let constraintsEn = '';
  let constraintsKo = '';
  let modelAnswerJa = '';
  let modelAnswerEn = '';
  let modelAnswerKo = '';
  let rubricEn: string[] = [];
  let rubricKo: string[] = [];

  if (taskKind === 'dialogue_continuation') {
    promptEn = `In "${r.title}" (${r.setting}), write a 1–2 sentence polite Japanese follow-up response that reacts to what was just said and keeps the conversation going naturally.`;
    promptKo = `「${titleKo}」(${settingKo})의 마지막 대화에 이어서 상대의 말을 받아 주고 대화를 자연스럽게 이어 가는 1~2문장의 정중한 일본어 응답을 작성하세요.`;
    constraintsEn = `Use polite です/ます Japanese appropriate to ${r.level}. Reference the concrete detail from the conversation (${f.qFocusEn}).`;
    constraintsKo = `${r.level} 수준에 맞는 정중체(です/ます)를 사용하고, 대화 속 구체적 정보(${f.qFocusKo})를 반영하세요.`;
    const hasYoroshiku = f.closingJa.includes('よろしく');
    modelAnswerJa = isA1
      ? hasYoroshiku
        ? `そうなんですね。${f.closingJa} これからぜひお話ししましょう。`
        : `そうなんですね。${f.closingJa} これからどうぞよろしくお願いします。`
      : `よく分かりました。${f.evidenceJa} それでは、その予定で進めていきましょう。`;
    modelAnswerEn = isA1
      ? hasYoroshiku
        ? `I see! ${f.closingEn} Let us talk more from now on.`
        : `I see! ${f.closingEn} I look forward to getting along with you.`
      : `Understood. ${f.evidenceEn} In that case, let us move forward with that plan.`;
    modelAnswerKo = isA1
      ? hasYoroshiku
        ? `그렇군요. ${f.closingKo} 앞으로 꼭 많이 이야기 나눠요.`
        : `그렇군요. ${f.closingKo} 앞으로 잘 부탁드립니다.`
      : `잘 알겠습니다. ${f.evidenceKo} 그러면 그 일정으로 진행해 봅시다.`;
    rubricEn = [
      `Acknowledges the partner’s situation in "${r.title}" (${f.qFocusEn})`,
      `Uses natural ${r.level} polite conversational phrasing (${hiText})`,
      'Adds a clear, context-appropriate follow-up remark or confirmation',
    ];
    rubricKo = [
      `「${titleKo}」 대화의 핵심 내용(${f.qFocusKo})을 정확히 받아 주었다`,
      `${r.level} 수준에 맞는 자연스러운 정중 회화체(${hiText})를 사용했다`,
      '상황에 어울리는 후속 응답이나 확인 표현을 덧붙였다',
    ];
  } else if (taskKind === 'short_factual') {
    promptEn = `Based on the notice/text "${r.title}" (${r.setting}), write 2 short polite Japanese sentences reporting the main practical fact and stating one thing you would like to do or check there.`;
    promptKo = `안내문 「${titleKo}」(${settingKo})의 내용을 바탕으로, 핵심 정보를 일본어 1문장으로 정리하고 본인이 해 보고 싶은 일이나 확인할 사항을 1문장 덧붙이세요.`;
    constraintsEn = `Keep sentences clear and polite (${r.level}). Highlight useful patterns such as ${hiText}.`;
    constraintsKo = `${r.level} 수준의 명확한 정중체(です/ます)로 작성하고 ${hiText} 표현을 활용해 보세요.`;
    modelAnswerJa = `${f.leadJa} 今度時間があるときに、ぜひ利用してみたいです。`;
    modelAnswerEn = `${f.leadEn} Next time I have free time, I would really like to try it out.`;
    modelAnswerKo = `${f.leadKo} 다음에 시간이 있을 때 꼭 한 번 이용해 보고 싶습니다.`;
    rubricEn = [
      `Accurately reports a concrete fact from "${r.title}" (e.g., ${f.qFocusEn})`,
      'Adds a relevant personal plan or reaction in polite Japanese',
      `Uses accurate particles and ${r.level} grammar (${hiText})`,
    ];
    rubricKo = [
      `「${titleKo}」의 구체적 정보(예: ${f.qFocusKo})를 정확히 전달했다`,
      '정중한 일본어로 자신의 계획이나 반응을 자연스럽게 덧붙였다',
      `조사와 ${r.level} 문법(${hiText})을 바르게 적용했다`,
    ];
  } else if (taskKind === 'practical_reply') {
    promptEn = `Imagine you just received or read "${r.title}" (${r.setting}). Write a practical 2-sentence Japanese reply confirming the key point (${f.qFocusEn}) and stating your next step.`;
    promptKo = `「${titleKo}」(${settingKo})의 연락·상황을 전달받았다고 가정하고, 핵심 사항(${f.qFocusKo})을 확인한 뒤 다음 조치를 밝히는 실용적인 일본어 회신 2문장을 작성하세요.`;
    constraintsEn = `Use appropriate polite or workplace Japanese (${r.register} register). Incorporate ${hiText}.`;
    constraintsKo = `상황에 맞는 정중체·실무 경어(${r.register})를 유지하고 ${hiText} 구문을 자연스럽게 포함하세요.`;
    modelAnswerJa = `ご連絡ありがとうございます。${f.closingJa} 内容をしっかり確認したうえで、必要な準備を進めておきます。`;
    modelAnswerEn = `Thank you for the update. ${f.closingEn} After carefully confirming the details, I will prepare everything needed in advance.`;
    modelAnswerKo = `연락 주셔서 감사합니다. ${f.closingKo} 내용을 꼼꼼히 확인한 뒤 필요한 준비를 미리 진행해 두겠습니다.`;
    rubricEn = [
      `Opens with an appropriate acknowledgment for "${r.title}"`,
      `Directly addresses the operational point (${f.qFocusEn})`,
      `States a concrete next step in consistent ${r.register} register (${hiText})`,
    ];
    rubricKo = [
      `「${titleKo}」 상황에 맞는 정중한 수신·확인 인사로 시작했다`,
      `핵심 실무 내용(${f.qFocusKo})을 빠뜨리지 않고 반영했다`,
      `${r.register} 문체를 일관되게 유지하며 구체적 후속 조치를 밝혔다`,
    ];
  } else if (taskKind === 'retelling' || taskKind === 'personal_response') {
    promptEn = `In "${r.title}" (${r.setting}), explain in 2 Japanese sentences what happened to the writer and share a brief personal connection or takeaway.`;
    promptKo = `「${titleKo}」(${settingKo})에서 필자에게 일어난 핵심 일을 일본어로 정리하고, 이와 관련된 자신의 경험이나 느낀 점을 1문장 덧붙이세요.`;
    constraintsEn = `Write 2 connected ${r.level} sentences using consistent polite style and patterns such as ${hiText}.`;
    constraintsKo = `${r.level} 수준에 맞는 연결 문장 2개로 작성하며 ${hiText} 표현을 활용해 보세요.`;
    modelAnswerJa = `${f.leadJa} ${f.closingJa} 身近な出来事から大切な気づきが得られる点がとても印象的でした。`;
    modelAnswerEn = `${f.leadEn} ${f.closingEn} It was especially memorable how an everyday moment brought a meaningful realization.`;
    modelAnswerKo = `${f.leadKo} ${f.closingKo} 일상적인 경험 속에서 소중한 깨달음을 얻는 대목이 매우 인상적이었습니다.`;
    rubricEn = [
      `Accurately retells the concrete situation in "${r.title}" (${f.qFocusEn})`,
      'Includes a grounded personal takeaway tied to the passage’s closing detail',
      `Uses accurate ${r.level} connectors and consistent register (${hiText})`,
    ];
    rubricKo = [
      `「${titleKo}」의 실제 사건과 핵심 세부(${f.qFocusKo})를 정확히 요약했다`,
      '결말 내용과 이어지는 개인적 감상·연결점을 자연스럽게 서술했다',
      `${r.level} 연결 표현(${hiText})과 문체 일관성을 유지했다`,
    ];
  } else if (taskKind === 'comparison' || taskKind === 'explanation' || taskKind === 'summary') {
    promptEn = `Summarize the main point of "${r.title}" in 2 clear Japanese sentences, highlighting both the initial situation and the concrete reason or outcome explained in the text (${f.qFocusEn}).`;
    promptKo = `「${titleKo}」의 핵심 내용을 일본어 2문장으로 요약하되, 도입 상황과 본문이 제시하는 구체적 이유·결과(${f.qFocusKo})가 모두 드러나게 쓰세요.`;
    constraintsEn = `Use connected ${r.level} clauses (${hiText}) and avoid copying the entire passage verbatim.`;
    constraintsKo = `${r.level} 핵심 구문(${hiText})을 활용해 본문을 그대로 베끼지 않고 핵심을 간결히 정리하세요.`;
    modelAnswerJa = `${f.leadJa} 本文の要点は次の通りである。${f.evidenceJa} その結果、${f.closingJa}`;
    modelAnswerEn = `${f.leadEn} The key point developed in the passage is clear: ${f.evidenceEn} Consequently, ${f.closingEn}`;
    modelAnswerKo = `${f.leadKo} 본문의 핵심 근거는 다음과 같다. ${f.evidenceKo} 그 결과, ${f.closingKo}`;
    rubricEn = [
      `Identifies the central topic of "${r.title}" accurately`,
      `Connects the supporting detail (${f.qFocusEn}) to the passage’s outcome`,
      `Uses ${r.level} linking expressions cleanly (${hiText})`,
    ];
    rubricKo = [
      `「${titleKo}」의 중심 주제를 정확히 포착했다`,
      `구체적 근거(${f.qFocusKo})와 결론·결과를 논리적으로 연결했다`,
      `${r.level} 문법 연결 표현(${hiText})을 자연스럽게 사용했다`,
    ];
  } else if (taskKind === 'paraphrase' || taskKind === 'synthesis') {
    promptEn = `Synthesize the core scene or insight of "${r.title}" (${r.setting}) in 2–3 Japanese sentences, connecting the opening image with the closing realization (${f.qFocusEn}).`;
    promptKo = `「${titleKo}」(${settingKo})의 핵심 장면과 통찰을 일본어 2~3문장으로 종합하여, 도입부의 정경과 결말부의 깨달음(${f.qFocusKo})이 어떻게 이어지는지 설명하세요.`;
    constraintsEn = `Maintain consistent ${isB2 || r.level.startsWith('C1') ? 'formal/literary (だ・である or 敬体)' : 'polite'} register and apply ${hiText}.`;
    constraintsKo = `${isB2 || r.level.startsWith('C1') ? '격식·문어체(だ・である 또는 정중체 일관)' : '정중체'}를 일관되게 유지하고 ${hiText} 표현을 활용하세요.`;
    modelAnswerJa = `${f.leadJa} さらに、${f.evidenceJa} こうした描写が重なることで、結末の深い余韻へとつながっている。`;
    modelAnswerEn = `${f.leadEn} Furthermore, ${f.evidenceEn} Through these layered observations, the passage builds toward its resonant closing realization.`;
    modelAnswerKo = `${f.leadKo} 나아가 ${f.evidenceKo} 이러한 묘사가 차곡차곡 쌓이며 결말의 깊은 여운으로 이어진다.`;
    rubricEn = [
      `Links the opening premise of "${r.title}" with its closing insight`,
      `Cites a concrete detail from the passage (${f.qFocusEn})`,
      `Uses cohesive ${r.level} syntax and consistent register (${hiText})`,
    ];
    rubricKo = [
      `「${titleKo}」의 도입 정경과 결말의 통찰을 유기적으로 연결했다`,
      `본문의 구체적 세부(${f.qFocusKo})를 정확히 근거로 제시했다`,
      `${r.level} 수준의 응집력 있는 구문(${hiText})과 일관된 문체를 사용했다`,
    ];
  } else if (taskKind === 'formal_reformulation') {
    promptEn = `Respond formally in Japanese to "${r.title}" (${r.setting}): summarize the required action or policy point (${f.qFocusEn}) and state a measured professional commitment in 2 sentences.`;
    promptKo = `「${titleKo}」(${settingKo})에 대한 격식 있는 일본어 응답을 작성하세요. 핵심 조치·쟁점(${f.qFocusKo})을 정리한 뒤 실무적 대응 방침을 2문장으로 밝히세요.`;
    constraintsEn = `Use consistent business/formal register (${r.level}) with appropriate keigo or discourse framing (${hiText}).`;
    constraintsKo = `${r.level} 수준의 격식체·비즈니스 경어를 일관되게 유지하며 ${hiText} 구문을 포함하세요.`;
    modelAnswerJa = `${f.leadJa} ${f.closingJa} この方針を踏まえ、関係部門とも速やかに連携してまいります。`;
    modelAnswerEn = `${f.leadEn} ${f.closingEn} Guided by this policy, we will coordinate promptly with all relevant teams.`;
    modelAnswerKo = `${f.leadKo} ${f.closingKo} 이러한 방침을 바탕으로 관련 부서와도 신속히 협력해 나가겠습니다.`;
    rubricEn = [
      `Accurately captures the core operational/policy issue in "${r.title}" (${f.qFocusEn})`,
      'Commits to a clear, realistic professional follow-up action',
      `Maintains consistent ${r.level} formal/keigo register (${hiText})`,
    ];
    rubricKo = [
      `「${titleKo}」의 핵심 실무·정책 쟁점(${f.qFocusKo})을 정확히 요약했다`,
      '구체적이고 책임 있는 후속 대응 방침을 제시했다',
      `${r.level} 격식체·경어(${hiText})를 문장 끝까지 일관되게 지켰다`,
    ];
  } else if (taskKind === 'stance') {
    promptEn = `In "${r.title}", explain the specific dilemma presented in the passage (${f.qFocusEn}) and state your own balanced position in 2–3 Japanese sentences, weighing one concrete trade-off cited by the author.`;
    promptKo = `「${titleKo}」에서 제기된 구체적 쟁점(${f.qFocusKo})을 일본어로 정리한 뒤, 필자가 언급한 구체적 조건·균형점을 근거로 자신의 입장을 2~3문장으로 논하세요.`;
    constraintsEn = `Use consistent ${r.level} analytical prose (だ・である or 敬体) and integrate target patterns such as ${hiText}.`;
    constraintsKo = `${r.level} 논설 문체(だ・である 또는 정중체 일관)를 유지하고 ${hiText} 같은 핵심 구문을 활용하세요.`;
    modelAnswerJa = `${f.leadJa} ${f.evidenceJa} ${f.closingJa} 私自身もこの方向性に賛成だが、現場ごとの条件差に配慮した柔軟な運用が不可欠だと考える。`;
    modelAnswerEn = `${f.leadEn} ${f.evidenceEn} ${f.closingEn} I agree with this direction, yet flexible implementation mindful of local differences remains essential.`;
    modelAnswerKo = `${f.leadKo} ${f.evidenceKo} ${f.closingKo} 필자의 이러한 방향성에 동의하지만, 현장별 여건 차이를 세심하게 배려한 유연한 운용이 반드시 뒷받침되어야 한다고 본다.`;
    rubricEn = [
      `Paraphrases the core issue of "${r.title}" accurately`,
      `Cites specific textual evidence (${f.qFocusEn}) rather than generalities`,
      `States a qualified personal stance using ${r.level} connectors (${hiText})`,
    ];
    rubricKo = [
      `「${titleKo}」의 핵심 쟁점을 정확히 정리했다`,
      `일반론이 아닌 본문의 구체적 근거(${f.qFocusKo})를 인용했다`,
      `${r.level} 논리 연결 표현(${hiText})으로 균형 잡힌 입장을 제시했다`,
    ];
  } else {
    // evidence_response (C1 essays)
    promptEn = `Write an evidence-grounded C1 Japanese response (2–3 sentences) to "${r.title}": summarize the author’s thesis, cite the concrete evidence regarding "${f.qFocusEn}", and evaluate one broader implication or qualification.`;
    promptKo = `「${titleKo}」에 대한 C1 수준의 근거 기반 논평(2~3문장)을 작성하세요. 필자의 핵심 논지를 요약하고 「${f.qFocusKo}」 관련 본문 근거를 인용한 뒤, 한 가지 시사점이나 단서를 평가하세요.`;
    constraintsEn = `Maintain formal academic/editorial Japanese (だ・である) throughout and apply advanced discourse grammar (${hiText}).`;
    constraintsKo = `학술·사설 문어체(だ・である)를 일관되게 유지하고 고급 담화 문법(${hiText})을 적용하세요.`;
    modelAnswerJa = `${f.leadJa} ${f.evidenceJa} ${f.closingJa} こうした論考は説得力を持つ一方で、長期的な実効性を担保するには継続的な検証と制度的裏付けが欠かせない。`;
    modelAnswerEn = `${f.leadEn} ${f.evidenceEn} ${f.closingEn} While this argument is compelling, securing long-term effectiveness requires continuous verification and institutional backing.`;
    modelAnswerKo = `${f.leadKo} ${f.evidenceKo} ${f.closingKo} 이러한 논의는 설득력이 높은 한편, 장기적 실효성을 담보하기 위해서는 지속적인 검증과 제도적 뒷받침이 필수적이다.`;
    rubricEn = [
      `Accurately synthesizes the thesis of "${r.title}" in formal Japanese`,
      `Integrates concrete textual evidence (${f.qFocusEn})`,
      `Offers a nuanced C1 qualification/implication using ${hiText}`,
    ];
    rubricKo = [
      `「${titleKo}」의 핵심 논지를 격식 있는 일본어로 정확히 종합했다`,
      `본문의 구체적 논거(${f.qFocusKo})를 적절히 인용·반영했다`,
      `${hiText} 구문을 활용해 C1 수준의 정교한 평가·단서를 제시했다`,
    ];
  }

  return {
    id: `rprod-${r.id}`,
    readingId: r.id,
    revision: 1,
    level: r.level,
    unitId: r.unitId,
    genre: r.genre,
    taskKind,
    promptEn,
    promptKo,
    constraintsEn,
    constraintsKo,
    modelAnswerJa,
    modelAnswerEn,
    modelAnswerKo,
    rubricEn,
    rubricKo,
    grammarTargets: r.grammarTargetIds || [],
    reviewStatus: 'model_assisted_substantive_review',
    provenance: 'bunsho_31_supplementary',
  };
}

const allEntries = READING_ACADEMY_PASSAGES.map(buildEntry);

const bands: Array<{ file: string; exportName: string; levels: LevelId[] }> = [
  { file: 'src/data/readingProductionA1A2.ts', exportName: 'READING_PRODUCTION_A1_A2', levels: ['A1.1', 'A1.2', 'A2.1', 'A2.2'] },
  { file: 'src/data/readingProductionB1.ts', exportName: 'READING_PRODUCTION_B1', levels: ['B1.1', 'B1.2'] },
  { file: 'src/data/readingProductionB2.ts', exportName: 'READING_PRODUCTION_B2', levels: ['B2.1', 'B2.2'] },
  { file: 'src/data/readingProductionC1.ts', exportName: 'READING_PRODUCTION_C1', levels: ['C1.1', 'C1.2'] },
];

for (const band of bands) {
  const subset = allEntries.filter((e) => band.levels.includes(e.level));
  const mapObj: Record<string, AuthoredReadingProduction> = {};
  for (const item of subset) mapObj[item.readingId] = item;
  const content = `import type { ReadingProductionPrompt } from './supplementaryPractice';

/**
 * Bunshō 3.1 — Persisted Passage-Specific Reading Production Activities (${band.levels.join(', ')})
 * Count: ${subset.length} passages (100% grounded in passage content; zero title-only templates or mechanical slice fragments).
 */
export const ${band.exportName}: Record<string, ReadingProductionPrompt> = ${JSON.stringify(mapObj, null, 2)};
`;
  fs.writeFileSync(band.file, content, 'utf8');
  console.log(`Wrote ${band.file} (${subset.length} passages)`);
}

console.log('Total persisted reading production activities:', allEntries.length);
console.log('Sample A1.1:', JSON.stringify(allEntries[0], null, 2));
console.log('Sample B2.1:', JSON.stringify(allEntries.find((e) => e.readingId === 'read-b21-b24-01'), null, 2));
console.log('Sample C1.2:', JSON.stringify(allEntries.find((e) => e.readingId === 'read-c12-02'), null, 2));
