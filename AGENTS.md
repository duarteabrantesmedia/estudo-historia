# AGENTS.md — HCT Study App

## Project type
100% client-side HTML + CSS + vanilla JS. No build step, no framework, no package manager at project root.

## How to run
Serve from project root (not `src/`), because image paths in data files are relative to `src/index.html`:

```bash
python3 -m http.server 8000
# open http://localhost:8000/src/
```

`open src/index.html` directly also works but may have `localStorage` quirks on `file://`.

## Verification command
```bash
node --check src/data/data_m*.js   # syntax-only, no runtime
```

## Key architecture
- **4 views** toggled by JS: Map, Study, Flashcards, Boss Fight
- **`index.html`** declares `var appData = []`, then loads all 17 data modules (m1–m17), then 3 JS files
- **Load order matters:** data modules → `study_tools.js` → `productivity.js` → `app.js`
- **Features:** score + tier system (Bronze→Mestre), per-module study timers, dashboard (cards/graphs), global search, flashcards, dark mode, module filters/sorting, boss-completion 🏆 badges

## Data module structure (`src/data/data_m*.js`)
Each file does `appData.push({...})`. Every module object has:
```
{
  id: "m1",           // used in localStorage keys
  title: "...",
  sections: [         // rendered sequentially in Study view
    {
      title: "...",
      text: "<p>HTML content...</p>",   // HTML strings, NOT Markdown
      images: ["assets/images/mX_slideN.png", ...],
      quizzes: [{ q, options, answer, hint, explanation }, ...]
    },
    ...
  ],
  bossFight: [...]    // 12-22 challenge questions (desafios)
}
```

## Critical conventions
- **Text is HTML, not Markdown.** Use `<strong>`, `<em>`, `<p>`, never `**` or `_`. It is injected as-is (no Markdown parser).
- **Image paths** in data files: `assets/images/...` (relative from `src/index.html`).
- **`img-ref` spans** link text to sticky images: `<span class="img-ref" data-img="..." data-caption="...">slide N</span>`. Every image in `images[]` must also have an `img-ref` somewhere in the text.
- **Last section** of every module is `"Fim do Módulo X"` with `quizzes: []`. No test sections (these were deliberately removed; the desafios live in `bossFight`).
- **No `Teste de Avaliação Global` sections.** If asked to add them back, confirm with the user first.
- **Portuguese (pt-PT)** content throughout. Variable/method names and comments in JS are English.
- **Neo-Brutalist design:** heavy borders (`2px–3px solid`), `border-radius: 0`, `box-shadow` without blur, dark backgrounds, emerald green accents. Fonts: Bebas Neue (headings), Space Grotesk (body).
- **LocalStorage keys:** `hct_*` (settings/stats/score), `passed_v4_<mod>_s<idx>` (quiz progress), `passed_v4_<mod>_boss` (boss done), `studyTimer_<mod>` (timers). Global reset must only delete these prefixes — never `localStorage.clear()`.
- **Responsive:** mobile breakpoint `max-width: 768px`. Header height is measured by JS into the `--header-h` CSS var; mobile views pad by it. Mobile-specific overrides that must beat desktop sidebar/dashboard rules live at the END of `style.css` (source order matters).

## Image inventory
1562 files in `src/assets/images/` (1556 PNG slides + 6 `mX_test.jpg`). All PNGs are referenced in `images[]` arrays and via `img-ref` spans. Module counts: m1=90, m2=79, m3=73, m4=82, m5=73, m6=93, m7=78, m8=101, m9=107, m10=125, m11=90, m12=85, m13=101, m14=94, m15=77, m16=85, m17=123. Maintain 100% coverage.

## Manual review required
The user insists on manual review by the AI agent for all generated content (text, code, data). Do not rely solely on automated checks like `node -c` — read the actual output to verify correctness and quality.

## Context file
Full project history, feature details, and change log are in `docs/MEMORY.md`. Read it on first session and update it after significant changes.
