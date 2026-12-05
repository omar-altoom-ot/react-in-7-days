# React in 7 Days

An interactive React 18 course in English and Arabic. The course contains all ten modules, with 27 concepts, 81 quiz questions, the seven-day roadmap, a hooks and Redux cheat sheet, and the Day 7 capstone brief.

## Run locally

Use Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the localhost URL printed by Vite. Run `npm run lint` to check the source and `npm run build` to generate the production site in `dist/`. For static hosting, serve `index.html` for client routes such as `/module/2/lists`.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and deploys `dist/` from the `main` branch. Select **GitHub Actions** as the Pages source in the repository settings. The Pages build uses the site’s repository path for its assets and hash routes such as `#/module/2/lists` so a shared lesson link can be opened or refreshed directly.

Sandpack loads its bundler from CodeSandbox when a learner opens a playground. The API labs use the live JSONPlaceholder demo API, and the Tailwind playground loads Tailwind’s browser build. The lesson content, quizzes, progress tracking, and other in-page demos run locally.

## Project structure

```text
public/                   Course artwork and icon
src/
  components/             Navigation, lesson sections, and live demos
  content/
    locales/              English and Arabic course and interface content
    course.js             Day plan, catalog, and concept IDs
    examples.js          Runnable examples for Modules 1–3
    labs/                Shared live demos and playground source for Modules 4–10
    labs.js              Playground setup, dependency pins, and challenge solutions
    progress.js          Module completion calculation
  pages/                  Roadmap, module, cheat sheet, and capstone views
  i18n.js                 Language discovery and translation setup
  store.js                Redux Toolkit slices and localStorage persistence
  theme-context.js        useTheme hook and Context
  theme.jsx               Context provider and document preferences
  index.css               Tailwind entry, design tokens, and animations
```

To add a language, copy a file in `src/content/locales/` under its locale code (for example, `fr.json`), translate it, and set `meta.name`, `meta.short`, and `meta.dir`. The header discovers new locale files automatically. Keep concept IDs, option order, and checklist item order consistent across translations so saved progress follows the learner when they switch languages. Code and editor panes stay left-to-right.

Each locale has the explanations, diagram steps, line-by-line annotations, challenges, demo labels, quiz questions, and module tasks. When an example changes, keep its annotation list aligned with its non-empty code lines. Progress accounts for concept completion and task checklist items, with each module contributing equally to the overall bar. The capstone shows finished quizzes that still have incorrect answers.

## Landing artwork

The hero uses `public/react-orbit.webp`, generated with built-in ImageGen and animated in CSS. The generation prompt was:

> Use case: stylized-concept. Generate a wide website hero background asset, without typography. Extremely dark black and midnight aubergine (#120e1d). On the right half only, one large, unmistakable React atom symbol formed by three intertwined elliptical orbital rings and a glowing central sphere, rendered as high-end 3D sculpted translucent amethyst glass, purple neon along the edges, subtle lavender reflections with slight white highlights. Network of very faint concentric circular orbit tracks with occasional small star-like points around the object. Elegant editorial tech art, clean and minimal. Center of the atom sits at 74% of canvas width and 49% height, ample room around it. Entire left 44% of image should be smooth, almost solid midnight aubergine with no objects, so an HTML headline can overlay it. Wide landscape ratio. No text, no lettering, no code, no badges, no border.
