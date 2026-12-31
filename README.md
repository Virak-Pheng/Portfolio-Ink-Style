# Virak Pheng portfolio

Bilingual (English and Khmer) portfolio in the "Ink" style: black, white and one red, with
brush drawings that paint themselves and ink that floods the page between sections.

## Run it

Needs Node.js 20.9 or later and pnpm (`npm install -g pnpm`).

```bash
pnpm install
pnpm dev         # http://localhost:3000
pnpm typecheck
pnpm lint
pnpm build && pnpm start
```

## Edit the content

| What | Where |
| --- | --- |
| Email, social links, availability | `src/data/site.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Skills, experience, education | `src/data/skills.ts`, `experience.ts`, `education.ts` |
| Interface text | `src/i18n/dictionaries/en.ts`, `km.ts` |
| CV | add `public/resume/virak-pheng-cv.pdf` |
| Portrait (replaces the ink face) | add `public/profile/virak-pheng.jpg` |
| Project screenshots | add to `public/projects/`, then list them in `projects.ts` |

Anything written as `todo("...", "...")` shows on the site as `[To add: ...]`. Replace the whole
call with the real value. To list what is left: `grep -rn "todo(\|null" src/data`.
The CV and portrait are detected at build time, so rebuild after adding them.

## Contact form

Copy `.env.example` to `.env.local` and fill in the Resend values. Until then the form says that
nothing was sent. Set `NEXT_PUBLIC_SITE_URL` in production for correct canonical links.

## How the ink works

- `src/lib/ink/brush.ts` turns points into brush strokes; `drawings.ts` holds the drawings.
- `ink-canvas.tsx` floods the page with WebGL. Every `[data-ink]` block alternates between white
  and black by position. The dark theme starts on black.
- Text over the page uses the `d` class (`mix-blend-mode: difference`), so it is always readable.
  Never give an ancestor of `.d` opacity, a transform, a filter or a z-index: it breaks the blend.
  Animate the `.d` element itself, as `Reveal` does.
