# DESIGN.md

Design system for the romantic proposal website. Dark, warm, intimate, cinematic. Not childish, not neon-gaming. The "neon" in the pink accent means soft glow, not harsh brightness.

**Source of truth split:**
- **Base colors, derived palette limits, and technical rules** (inline SVG icons, no emoji as UI icons, `prefers-reduced-motion`, no hover-only interactions): defined here.
- **Typography, radius, spacing, side padding, and section layout**: synced from the 9 dark Stitch screens (see `docs/STITCH-REFERENCE.md`), constrained to a centered `max-width: 480px` container.

## 1. Color Tokens

### Base Tokens (4)

| Token | Hex | Usage |
|-------|-----|-------|
| `background` (`bg`) | `#181416` | Page background (Warm Dark Charcoal) |
| `surface` | `#251E21` | Cards, music player, letter card, polaroid frames, lightbox panels (Muted Plum Dark) |
| `accent` | `#F497B6` | Primary buttons, highlights, icons, italic accents, glow, progress bar fill (Soft Neon Rose Pink) |
| `text` | `#F5ECEF` | Primary text (Off-White) |

### Derived Tokens (8 max)

Derived strictly from colors actually used across the 9 dark Stitch screens, with near-duplicates merged:

| Token | Value | Merged Stitch hexes / Usage |
|-------|-------|-----------------------------|
| `on-accent` | `#591733` | Text & icons on `accent` buttons and wax seals (merges `#591733`, `#3D011E`) |
| `text-muted` | `#D7C1C6` | Secondary text, subtitles, captions, timestamps, credit line |
| `surface-deep` | `#1F1A1C` | Stacked letter sheet backings, photo wells, dark envelope folds (merges `#1F1A1C`, `#1A1517`, `#1E181A`, `#1C1618`, `#20191C`) |
| `surface-raised` | `#2D2428` | Envelope flap highlight, subtle pressed/active surface lift (merges `#2D2428`, `#362C30`, `#2A2226`, `#271F23`) |
| `border-muted` | `#524347` | Polaroid frame borders, envelope border, neutral dividers |
| `accent-soft` | `#FFBCD0` | Soft pink petal variations and wax-seal highlight (merges `#FFBCD0`, `#FFD9E3`, `#FFB0C9`, `#DFA5BE`) |
| `accent-deep` | `#65394E` | Washi tape, wax-seal inner shading, ambient envelope glow halo (merges `#65394E`, `#732C48`, `#9E3A62`) |
| `border-soft` | `rgba(244, 151, 182, 0.20)` | Card borders, timeline thread, progress bar track (`accent` at 20%; step to 25–35% for outlined buttons/badges) |

### Overlay & Opacity Rules
- **No raw `#000` or `#FFF` overlays:** replace Stitch's raw black/white overlays with `background` (`#181416`) or `text` (`#F5ECEF`) at opacity (e.g., `bg/90` for lightbox backdrop, `bg/50` for photo vignettes, `text/10`–`text/20` for tape/sheen highlights).
- **Drop the amber tint:** do not use Stitch's `amber-950/20` overlay in the lightbox.
- **Glow:** `accent` at 35% opacity (`0 0 20px rgba(244, 151, 182, 0.35)`), used on primary buttons, active play button, and subtle climax accents.
- **Text on `accent`:** use `on-accent` (`#591733`) for high contrast (6.2:1).
- Pink accent is for emphasis only; do not flood large background areas with it.

Tailwind theme (example):
```js
// tailwind.config.js
theme: {
  extend: {
    colors: {
      bg: '#181416',
      surface: '#251E21',
      'surface-deep': '#1F1A1C',
      'surface-raised': '#2D2428',
      accent: '#F497B6',
      'accent-soft': '#FFBCD0',
      'accent-deep': '#65394E',
      'on-accent': '#591733',
      text: '#F5ECEF',
      'text-muted': '#D7C1C6',
      'border-muted': '#524347',
    },
  },
}
```

## 2. Typography

Synced from the Stitch dark screens (limited weights, loaded via Google Fonts with `display=swap`):
- **Headings & italic "script" accents:** `Playfair Display` — weights `400, 600` normal and `400` italic. Italic Playfair Display handles all romantic accent moments (`"A letter for you"`, girlfriend's name, `"Dear …,"`, signature, `"Girlfriend?"`, `"Thankyou So Much Sayang"`).
- **Narrative & body:** `Literata` — weight `400` normal and `400` italic.
- **UI labels & buttons:** `Manrope` — weights `500, 600` (used consistently across all screens, including Lightbox).

Google Fonts URL example:
`Playfair+Display:ital,wght@0,400;0,600;1,400&family=Literata:ital,wght@0,400;1,400&family=Manrope:wght@500;600&display=swap`

| Role | Font | Size / Line-Height | Weight / Style | Usage |
|------|------|--------------------|----------------|-------|
| Hero heading | Playfair Display | 20px / 28px | 400 (second line italic) | `"For The Prettiest Girl"` / `*In The World*` |
| Hero name | Playfair Display | 52px / 1.15 | 400 italic, `accent` | Girlfriend's name (`{girlfriendName}`) |
| Proposal climax | Playfair Display | 32px / 40px | 400 italic, `accent` | `"Girlfriend?"` |
| Section title | Playfair Display | 26px / 34px | 400–600 (italic on Opening & `"About You"`) | Section headings, Celebration heading |
| Greeting / Drop cap | Playfair Display | 24px / 32px | 400 italic | `"Dear {girlfriendName},"` |
| Card title / Numbers / Signature | Playfair Display | 20px / 28px | 400 (italic for signature) | Track title, reason titles, `01`–`05`, signature |
| Body | Literata | 16px / 26px | 400 (italic for subtext) | Letter paragraphs, proposal & celebration subtext |
| Body small | Literata | 14px / 22px | 400 (italic for subtitles) | Reason descriptions, track artist, section subtitles |
| Polaroid caption | Literata | 12px / 16px | 400 italic | Gallery polaroid captions |
| Button / Primary label | Manrope | 14px / 20px, tracking `0.06em` | 600 | `"Tap to open"`, `"Yes, Forever"` |
| Secondary label / Chip | Manrope | 12px / 16px, tracking `0.08em` | 600 | `"No"` button, `"Promise Accepted"` chip |
| Micro label | Manrope | 10–11px / 14px, tracking `0.04–0.08em` | 500–600 | `"Play Music"`, `"Scroll down to unfold"`, `"Always & truly"`, `"made by …"`, timestamps, polaroid tags |

## 3. Spacing, Layout and Shape

Synced from the Stitch dark screens inside a centered `max-width: 480px` mobile-first shell:
- **Spacing tokens:** `xs 4px`, `sm 8px`, `md 16px`, `lg 24px`, `xl 40px`, `2xl 64px`.
- **Side padding:** `20px` (`px-5`) on main sections; `24px` (`px-6`) on Opening splash.
- **Section vertical rhythm:** `40px`–`64px` vertical padding between sections; `24px` vertical gap between stacked blocks/cards; `16px`–`24px` inner card padding.
- **Gallery grid:** 2 columns, `14px` horizontal gap (`gap-3.5`), `16px` vertical gap (`gap-4`), right column offset down `12px` (`mt-3`).
- **Viewport height:** use `100dvh` (never `100vh`). Section 6 (Proposal / Celebration container) has `min-height: 100dvh`.

### Border Radius (Stitch Dark Screens)
| Element | Radius |
|---------|--------|
| Music player card | `24px` (`rounded-3xl`) |
| Reason cards | `20px` (`rounded-[20px]`) |
| Envelope frame & album cover | `16px` (`rounded-2xl`) |
| Opening `"Tap to open"` button | `12px` (`rounded-xl`) |
| Letter card & Proposal card | `8px` (`rounded-lg`) |
| Lightbox polaroid frame | `8px` (`rounded-lg`) |
| Gallery & Celebration polaroid frames | `4px` (`rounded`) |
| Photos inside polaroids | `4px` (`rounded`) |
| Proposal `"Yes"` / `"No"` pills, round play button, timeline number circles, lightbox close/prev/next buttons | `9999px` (`rounded-full`) |

## 4. Elevation and Effects
- **Cards:** `surface` background, `1px` `border-soft` (or `border-muted` on polaroids), soft shadow `0 16px 36px -8px rgba(24, 20, 22, 0.65)`.
- **Primary buttons & active play button:** `glow` shadow (`0 4px 20px rgba(244, 151, 182, 0.35)`).
- **Subtle paper texture:** dotted or grain texture in `accent` at `3–5%` opacity max on the dark background.
- **Section dividers:** thin line in `border-soft` with a centered inline SVG heart (or delicate leaf/heart flourish) in `accent`.

## 5. Components (Kept Scope Only)

All Stitch-only extra buttons and widgets (listed in `docs/PRD.md` §6.3) are omitted. Interactive controls are strictly limited to: **open envelope, play/pause, lightbox close/prev/next, Yes, No**.

**Opening envelope**
- Full-height (`100dvh`) scroll-locked overlay with `24px` side padding and subtle corner botanical inline SVG flourishes in `accent` at low opacity.
- `"A letter for you"` in italic Playfair Display, subheading `"A tender keepsake waiting in ink"` in italic Literata (`text-muted`).
- Closed dark envelope (`surface` / `surface-raised` / `surface-deep`, `border-soft` flap line, `accent` wax seal with `on-accent` inline heart SVG).
- `"Tap to open"` button (`surface` bg, `border-soft`, `12px` radius, subtle pink glow, inline heart SVG) + `"made by {senderName}"` below.
- On tap: flap opens, letter rises (using Stitch's unfolding envelope visual as animation reference), overlay fades out to reveal Hero (~1.5–2s) and starts audio playback.

**Hero + Music player**
- Small inline SVG floral laurel ornament in `accent`.
- Fixed heading `"For The Prettiest Girl"` / `*In The World*`, girlfriend's name below in `52px` italic `accent` Playfair Display.
- Music micro-header: `"Play Music"` (uppercase) left, `"Listen while you read..."` right.
- Music player card (`24px` radius, `surface` bg, `1px` `border-soft`): `96px` square album cover (`16px` radius) left; right side has track title, artist, thin progress bar (`border-soft` track, `accent` fill), live timestamps, and a single round `accent` play/pause button (`on-accent` inline SVG icon, glow). No prev/next/repeat/heart buttons, no `"Nº 1012"` stamp, no Hero quote card.
- `"Scroll down to unfold"` label with gently animated inline SVG chevron below.

**Letter card (`"Love Letters For You"`)**
- Section title + inline heart divider.
- `surface` card (`8px` radius, `24px` padding, `1px` `border-soft`, optional subtle rotated `surface-deep` backing sheets) with greeting (`"Dear {girlfriendName},"`), 2–4 Literata paragraphs (optional pink drop cap), `"Always & truly"` label + italic Playfair signature (`{senderName}`). No `"Fold & Keep"` button.

**Reason cards (`"Reason Why You So Special For Me"`)**
- Section title + inline heart divider.
- 5 stacked rows connected by a thin vertical `border-soft` timeline line: circular numbered badge (`01`–`05`, `surface` bg, `accent` outline/text) + `20px`-radius `surface` card with Playfair title and one-line Literata description. No extra buttons or extra footnote clutter.

**Gallery (`"About You"`) & Lightbox**
- Section title `"About You"` (italic Playfair + inline camera SVG), subheading `"Quiet fragments of warmth caught in time."` (+ inline heart SVG).
- 2-column staggered polaroid grid (`surface` frames, `4px` radius, `border-muted`, slight alternating tilt `±1°`, varied photo heights, optional `12px` italic captions). No `"Add a Memory Note"` button or bookplate quote card.
- Lightbox: `bg/90` backdrop with blur, top header with `"{index} / {total}"` counter + close button top right, centered polaroid (`8px` radius) with caption, prev/next circular buttons, swipe navigation, and pinch/double-tap zoom. No favorite button, soundtrack bar, film badge, `"Story"`, or `"Save to Keepsake Box"`.

**Proposal section (`"And now, do you want to be my Girlfriend?"`)**
- Lives inside a `min-height: 100dvh` section container (`surface` translucent card, `8px` radius, `border-soft`, centered text).
- Heading in Playfair Display with `"Girlfriend?"` on its own line in `32px` italic `accent` with soft glow; italic subheading below; footer `"Penned with all my love, always."` below card.
- Open play arena with ample space for movement:
  - `"Yes, Forever"` (+ inline heart SVG): large `accent` pill (`9999px`), `on-accent` text, pink glow. Grows on each `"No"` dodge attempt (capped at scale `1.6`).
  - `"No"`: smaller outlined pill (`9999px`, `bg/85`, `accent/35` border, `text` label). Starts labeled `"No"`, dodges on `pointerdown`/`touchstart` (`preventDefault`), cycles through taunt labels from `content.js` (`"Are you sure?"`, `"Catch me if you can!"`, `"Almost had it!"`, `"Still no?"`), stays in bounds, never overlaps `"Yes"`, never completes a click.
- No `"You said yes!"` bottom sheet.

**Celebration (`"Finally We’re Official, Thankyou So Much Sayang"`)**
- Swaps **in place** inside section 6 (`min-height: 100dvh`) when `"Yes"` is pressed, smoothly scrolling the page to the top of section 6.
- Falling tiny hearts and petals (`accent` and `accent-soft`) render in a `position: fixed; inset: 0; pointer-events: none` layer over the viewport (disabled/reduced under `prefers-reduced-motion`).
- Slightly tilted polaroid frame (`4px` radius, `accent-deep` `"Forever"` washi tape, `accent` corner wax badge with inline SVG) + caption.
- `"Promise Accepted"` chip (`surface`, `border-soft`, inline heart SVG), heading `"Finally We’re Official,"` / `*Thankyou So Much Sayang*` (+ inline heart SVG), subheading `"From this quiet moment forward, every tomorrow is ours."`, and `"From your man, {senderName}"` sign-off. No `"Save Our Milestone Date"` button.

## 6. Motion
- Easing: `ease-out`, durations `300–600ms` for UI transitions, `1.5–2s` for the opening envelope animation.
- Sections fade and rise (`translateY(16px)` → `0`) once on entering the viewport.
- Respect `prefers-reduced-motion`: reduce or disable decorative motion (falling hearts/petals, floating/pulsing loops).
- No flashing or harsh strobing effects.

## 7. Do and Don't
- Do keep the mood warm, dark, and intimate with generous breathing room.
- Do keep contrast readable (`text` on `bg`/`surface`, `on-accent` on `accent`).
- Don't invent colors outside the 4 base + 8 derived tokens. No raw `#000`/`#FFF` overlays, no amber/blue/green hues.
- Don't use emojis or Material Symbols icon fonts for UI icons — use inline SVGs.
- Don't use hover-only interactions.
