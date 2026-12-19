# Third-Party Notices & Attributions

THIEPN Japanese incorporates the following verified open-source libraries, datasets, typography, and linguistic references:

## 1. KanjiVG (Stroke Order Data)
- **Website**: https://kanjivg.tagaini.net/
- **Repository**: https://github.com/KanjiVG/kanjivg
- **License**: Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0) — https://creativecommons.org/licenses/by-sa/3.0/
- **Copyright**: Copyright © 2009–2024 Ulrich Apel
- **Usage**: Authentic SVG stroke-order paths and stroke-number coordinates bundled offline in `src/data/kanjivgStrokes.ts` for all 161 individual hiragana, katakana, dakuten/handakuten, small kana, and prolonged sound mark (`ー`) forms.

## 2. ts-fsrs (v6.0.0)
- **Website**: https://open-spaced-repetition.github.io/ts-fsrs/
- **License**: MIT License
- **Usage**: Genuine Free Spaced Repetition Scheduler (FSRS-6) memory scheduling, interval previews, and forgetting curve retrievability estimation (`src/engine/fsrsEngine.ts`).

## 3. UI & Runtime Libraries
- **React & React DOM** — MIT License
- **idb** — ISC License (IndexedDB promise wrapper for `src/services/storage.ts`)
- **lucide-react** — ISC License (UI iconography)
- **motion** — MIT License (gentle optional animations respecting reduced-motion)
- **Tailwind CSS** — MIT License
- **vite-plugin-pwa & Workbox** — MIT License

## 4. Typography (Google Fonts)
- **Plus Jakarta Sans**, **DM Sans**, **IBM Plex Mono**, **Noto Sans JP**, **Shippori Mincho**, **Klee One**, **Noto Sans KR**
- **License**: SIL Open Font License 1.1 (OFL)
- **Usage**: Bilingual EN/KO interface typography and multi-font Japanese reading generalization (sans, serif, handwritten textbook style) with local system-font offline fallbacks.

## 5. Linguistic & Pedagogical Reference Guidelines
Original instructional explanations in THIEPN Japanese were authored independently while consulting standard public linguistic references:
- **Agency for Cultural Affairs, Government of Japan (文化庁)** — *Gairaigo no Hyōki* (Cabinet Notification No. 2, 1991) for extended katakana orthographic tier classification.
- **Tokyo University of Foreign Studies (TUFS)** — Japanese Pronunciation Modules methodological reference for mora timing, vowel/consonant length, and nasal `ん` conditioning.
