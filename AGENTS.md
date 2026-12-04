# AGENTS.md

Instructions for AI coding agents working on this repository. Read this file, `docs/PRD.md`, `docs/DESIGN.md`, and `docs/STITCH-REFERENCE.md` before writing any code.

## Project
Mobile-first, front-end only romantic proposal website. No backend, no database, no API calls, no auth. Scaffolded with Vite at the workspace root next to `docs/`.

## Source of Truth
1. `docs/PRD.md`: what to build, wording rules, kept vs dropped Stitch elements, and acceptance criteria.
2. `docs/DESIGN.md`: 4 base color tokens + derived tokens, typography (`Playfair Display`, `Literata`, `Manrope`), spacing, radius, layout rules, and technical rules (inline SVG icons, no emoji as UI icons, `prefers-reduced-motion`).
3. The Stitch project `'Romantic Love Letter Mobile Website'`, read via the Stitch MCP (summarized in `docs/STITCH-REFERENCE.md`): visual layout reference and UI wording source of truth (except Hero heading `"For The Prettiest Girl In The World"` and the dropped Stitch-only extras listed in `docs/PRD.md` §6.3). If Stitch colors or technical rules differ from `docs/DESIGN.md`, `docs/DESIGN.md` wins.

## Tech Stack (do not change without asking)
- Vite + React (JavaScript, not TypeScript)
- Tailwind CSS
- Framer Motion
- Deploy target: Vercel

Do not add Next.js, Redux, a backend, a database, or any UI kit. Add a new dependency only if there is no reasonable way to do it with the stack above, and say why.

## Folder Structure
```
/AGENTS.md                agent instructions (root)
/.gitignore               excludes node_modules, dist, .env, secrets/API keys
/docs/PRD.md              product requirements and acceptance criteria
/docs/DESIGN.md           color tokens, typography, spacing, radius, components
/docs/STITCH-REFERENCE.md Stitch dark-screen layout and wording reference
/public/images/gallery/   gallery photos (local placeholders until replaced)
/public/images/           album cover, celebration photo (local placeholders)
/public/audio/            song file (app must run gracefully if missing)
/src/data/content.js      ALL editable text, taunt labels, and file paths
/src/components/          one component per section
/src/hooks/               custom hooks
/src/App.jsx
```

## Rules
1. **No hardcoded content in components.** Names, letter text, reasons, runaway button taunt labels, photo paths, captions, and song title/artist all come from `src/data/content.js`.
2. **No hardcoded colors.** Use Tailwind theme tokens defined from `docs/DESIGN.md` (4 base tokens + max 8 derived tokens). Never write raw hex values, raw `#000`/`#FFF` overlays, or amber tints inside components.
3. **Mobile first.** Design for 360–430px width with Stitch dark-screen side padding (`20px` main sections, `24px` Opening). On wider screens, center the app with `max-width: 480px`. Use `100dvh`, not `100vh`.
4. **Touch, not hover.** Never rely on hover for any core interaction. Use pointer events.
5. **Audio must start from a user gesture.** Start playback from the tap on the envelope in the Opening section. Handle `play()` promise rejection and missing `/public/audio/` file gracefully without crashing.
6. **Runaway "No" button & Celebration swap** (see `docs/PRD.md` §§6–7): starts labeled `"No"`, moves on `pointerdown`/`touchstart` with `preventDefault`, cycles through the taunt array in `content.js` (`"Are you sure?"`, `"Catch me if you can!"`, `"Almost had it!"`, `"Still no?"` — no `"Destiny says Yes"`), stays inside the viewport, never overlaps `"Yes"`, and never lets a click complete. `"Yes"` grows on each attempt, capped at scale `1.6`. Section 6 uses `min-height: 100dvh`; pressing `"Yes"` scrolls to the top of section 6, swaps its content in-place to Celebration, and activates a `position: fixed; pointer-events: none` falling hearts/petals overlay.
7. **Interactive scope (no Stitch-only extras):** Keep only open envelope, play/pause, lightbox close/prev/next (plus swipe/zoom), Yes, and No. Omit all dropped Stitch-only buttons and widgets listed in `docs/PRD.md` §6.3.
8. **Respect `prefers-reduced-motion`:** reduce or disable heavy animations (falling hearts/petals, floating/pulsing motion).
9. **Icons & Performance:** use inline SVG icons (no emoji as UI icons, no Material Symbols icon font). Lazy-load gallery images with `loading="lazy"` and explicit width/height. Use clean local placeholder images in `public/images/` matching `content.js`. Keep each component small.
10. **Accessibility & Simplicity:** `alt` text on all images, visible focus states, readable contrast on the dark theme. Keep code simple and readable — no over-engineering, no premature abstractions, no unused code.

## Workflow
- Build ONE section per task, in this order: scaffold and theme, Opening, Hero + Music, Love Letters, Reasons, Gallery + Lightbox, Proposal (Yes/No), Celebration, polish, deploy.
- After each section: run the dev server, check it at 390x844 viewport, fix console errors/warnings, then summarize what changed in a few lines.
- Do not start the next section until the current one meets its checklist in `docs/PRD.md`.
- If a requirement is unclear or conflicts between files, ask instead of guessing.
- Do not delete or rewrite files unrelated to the current task.

## Commands
```
npm install
npm run dev
npm run build
npm run preview
```

## Definition of Done (per section)
- Matches `docs/DESIGN.md` tokens and the Stitch dark-screen layout (`docs/STITCH-REFERENCE.md`).
- No console errors or warnings.
- Works at 360px, 390px, and 430px width.
- Text and images come from `src/data/content.js` / `public/`.
