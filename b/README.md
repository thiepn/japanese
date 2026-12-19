# Bunshō — 文章 (v3.1.1)

Local-first Japanese language learning application and installable Progressive Web App covering **CEFR A1.1–C1.2** with full **English** and **Korean** instructional support.

## Curriculum & Learning Architecture

- **Five Primary Destinations**: Today (`오늘`), Learn (`학습`), Practice (`연습`), Review (`복습`), and Library (`서재`).
- **Protected Canonical Curriculum**:
  - 10 courses (`A1.1` through `C1.2`), 112 integrated curriculum units
  - 5,420 authored canonical core sentences with contextual furigana and audio
  - 420 canonical grammar targets (`G001–G420`), 112 grammar lessons, 40 dedicated grammar contrasts
  - 260 graded readings across 8 collections (with passage-specific writing tasks)
  - 20 preserved canonical A1 mini-dialogues
  - 602 held-out assessment items (112 unit checks, 10 course transfer checks, 5 proficiency band benchmarks, 25 placement items) strictly isolated from study corpora and Global Search
- **Supplementary Active Practice Corpora**:
  - 440 contextual grammar cloze items covering all 420/420 canonical targets
  - 439 sentence transformations (233 authored contextual + 206 verified morphological)
  - 233 guided sentence variations
  - 100 interactive branching dialogues across A1.1–C1.2 with learner production turns
  - 260 persisted passage-specific reading production prompts
- **Dual Spaced-Repetition Engines**:
  - SM-2 for sentence reviews
  - FSRS-4.5 for explicitly activated grammar targets
- **Local-First Persistence**:
  - All learner state persists locally in browser `localStorage` (`bunsho_app_state_v1`, schema v3) with JSON Export/Import backup in Settings.
  - No remote accounts, cloud sync, or runtime LLM calls are required.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification & Qualification

```bash
npm run lint
npm run test
npm run qualify
npm run build
```

## Browser Audio & Recording Notes

- Japanese speech playback uses the browser's Web Speech API (`speechSynthesis`) with generation-guarded cancellation and voice selection in Settings.
- Optional local microphone rehearsal records and replays audio strictly in-browser memory without uploading audio or fabricating automated pronunciation scores.
