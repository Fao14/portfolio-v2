# Faith Ouma — Portfolio

My UI/UX design portfolio. React, TypeScript, Vite and Tailwind CSS, with no other dependencies.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173. Case studies live at `/work/<slug>`, e.g. `/work/pedni-honey`.

## Where things are

- `src/data/profile.ts` — my details, intro, principles, toolkit, links (add Behance here)
- `src/data/projects.ts` — projects shown in Selected Work, in order
- `src/data/case-studies/` — one file per case study; `types.ts` explains every field
- `src/sections/home/` — home page sections
- `src/pages/CaseStudyPage.tsx` — the case study template
- `src/index.css` — colours, fonts and animations
- `public/images/` — screenshots and my photo

## Adding a case study

1. Copy `src/data/case-studies/pedni-honey.ts`, rename it and fill it in.
2. Add it to the list in `src/data/case-studies/index.ts`.
3. Set `hasCaseStudy: true` for that project in `src/data/projects.ts`.

## Placeholders

- Showcase items with `placeholder` show an "Image to add" box. Replace them with `{ src, alt, caption }` once the screenshot is in `public/images/`.
- Any text containing `[CONFIRM ...]` is highlighted on the page until it is edited.
