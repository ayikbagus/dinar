# STITCH-REFERENCE.md

Reference pulled from the Stitch project **"Romantic Love Letter Mobile Website"** (`projects/1710426185652932877`) through the Stitch MCP on 2026-11-25. This is a visual, layout, and wording snapshot of the 9 dark Stitch screens. **For the resolved rules (base colors, 8 derived tokens, synced typography/radius/spacing, dropped Stitch-only extras, and the `"No"` button taunt list), see `docs/DESIGN.md` and `docs/PRD.md`.**

> Only the 9 visible `[Dark]` screens are documented. The project canvas also has 16 hidden screens (older light "sage/cream" versions, standalone envelope and photo assets) and a project-level light design system called "Epistolary Romance" (`#FDFBF7` paper, `#E8AEB7` rose, `#8FA998` sage, `#2F3632` charcoal). The dark screens do not use any of that, so it is ignored here.

---

## 1. Screens (exact names, in canvas order)

| # | Exact screen name | Stitch screen ID | Canvas size |
|---|---|---|---|
| 1 | `Letters of Us - Opening Splash (Closed) [Dark]` | `5381521e383f4e1da958c709c5ac2238` | 390 × 884 |
| 2 | `Letters of Us - Opening Splash (Unfolding) [Dark]` | `065ce52fb61b41a9a41560160f437a22` | 390 × 884 |
| 3 | `Letters of Us - Hero Dedication to Dinar [Dark]` | `67a03609388e43f7a4e0a29a37094df4` | 390 × 884 |
| 4 | `Letters of Us - Love Letters For Dinar [Dark]` | `91b6a86c53f54a8dbf568631502bd72f` | 390 × 1297 |
| 5 | `Letters of Us - Our Memories (Photo Lightbox) [Dark]` | `0ef18ba0f76b47a1a32ad4eea18de994` | 390 × 884 |
| 6 | `Letters of Us - Reasons Why You Are Special [Dark]` | `e26ab582d003436190fcf92ff2d9ab86` | 390 × 1457 |
| 7 | `Letters of Us - Our Memories (Masonry Grid) [Dark]` | `59433835380b4c3bb7440c20a942827b` | 390 × 1512 |
| 8 | `Letters of Us - The Final Question [Dark]` | `99cfd4e0560044ebb872265c0b192a6e` | 390 × 884 |
| 9 | `Letters of Us - Finally Official (Celebration) [Dark]` | `63e62bc3b1f8499fac305c9bf0206dd0` | 390 × 900 |

The order comes from the left-to-right canvas position and matches what `list_screens` returns. Note: in Stitch the Lightbox (5) comes **before** Reasons (6), and the Masonry Grid (7) comes **after** Reasons.

---

## 2. Design Tokens Used in the Dark Screens

### 2.1 Colors

Core (same in all 9 screens):

| Role in Stitch | Hex | Where |
|---|---|---|
| background / surface | `#181416` | Page background |
| surface-container | `#251E21` | Cards, player, polaroid frames, secondary buttons |
| primary | `#F497B6` | Buttons, icons, accents, progress fill, glow |
| on-surface | `#F5ECEF` | Primary text |

Extra colors that show up in the screens:

| Hex | Where |
|---|---|
| `#D7C1C6` | Muted/secondary text, labels, captions (`on-surface-variant`) |
| `#591733` | Text/icons on pink buttons (screens 2–7) |
| `#3D011E` | Text on pink button + wax stamp icon (screen 9) |
| `#181416` | Text on pink buttons (screen 8 only) |
| `#524347` | Polaroid borders, envelope border, tonal dividers (`outline-variant`) |
| `#65394E` | Washi tape, glow gradient, "saved" toggled button state |
| `#1F1A1C`, `#1A1517` | Badges, stacked paper backings behind the letter |
| `#732C48` | Inner disc of the wax-seal button (screen 4) |
| `#A08C90` | Outline token (rarely used) |
| `#FFBCD0`, `#FFD9E3`, `#DFA5BE`, `#FFB0C9` | Falling petal colors (screen 9), wax-seal gradient highlight |
| `#9E3A62` | Dark end of the envelope wax-seal gradient (screen 1) |
| `#2D2428`, `#362C30`, `#2A2226`, `#1E181A`, `#1C1618`, `#20191C`, `#271F23` | Envelope paper shading (screen 1) |
| `black/30–80`, `white/5–20`, `amber-950/20` | Photo vignette gradients, shine overlays, shadow colors |

Opacity usage: accent borders at 15–40%, dividers at 25–40%, glows at 8–55%, lightbox backdrop `#181416` at 95%.

Shadows:
- Cards: `0 16px 36px -8px rgba(0,0,0,0.6)` + `0 0 24px rgba(244,151,182,0.08–0.15)`.
- Player card: `0 8px 24px -2px rgba(0,0,0,0.4)`, `0 12px 32px -4px rgba(244,151,182,0.12)`.
- Pink buttons: `0 4px 16–24px rgba(244,151,182,0.35–0.5)`.

Gradients: radial pink glow behind the envelope, linear page gradient `#181416 → #251E21 → #181416` on the Final Question, blurred pink "blob" glows in corners, a dotted pink "tactile-paper" background texture (`rgba(244,151,182,0.03–0.06)`) on screens 3, 4 and 6.

### 2.2 Fonts

| Role | Family | Notes |
|---|---|---|
| Headings, display, "script" moments | **Playfair Display** (400/500/600, italic) | The name "Dinar", "Girlfriend?", "Dear Dinar,", "Bagus", "Thankyou So Much Sayang" and "A letter for you" are all **Playfair Display italic**. No handwritten script font is used anywhere. |
| Body | **Literata** (300/400/500, italic) | Letter body, captions, quotes |
| Labels / buttons | **Manrope** (500/600) in 8 screens; **Plus Jakarta Sans** in the Lightbox screen | Often uppercase with wide tracking |
| Icons | **Material Symbols Outlined** (icon font) | Plus a few text glyphs: ✦ ♡ ♥ ❦ 🌸 |

Type scale (Tailwind config in the dark screens, mobile):

| Token | Size / line-height | Weight | Used for |
|---|---|---|---|
| display-lg | 48 / 56 | 600 | (Lightbox caption title, italic, overridden to 15px) |
| headline-lg | 32 / 40 | 500 | "Girlfriend?" (italic) |
| headline-lg-mobile | 26 / 34 | 500 (often set to 400) | Section titles, "A letter for you", celebration headline |
| headline-md | 24 / 32 | 500 | "Dear Dinar," greeting, drop cap |
| headline-sm | 20 / 28 | 400 | Hero dedication line, track title, reason titles, numbers, signature |
| body-lg | 18 / 30 | 400 | — |
| body-md | 16 / 26 | 400 | Letter body, quotes |
| body-sm | 14 / 22 | 400 | Reason descriptions, subtitles |
| label-lg | 14 / 20, 0.06em | 600 | Buttons |
| label-md | 12 / 16, 0.08em | 600 | Secondary buttons, badges |
| label-sm | 11 / 14, 0.04em | 500 | Micro labels, timestamps |

One-off sizes: hero name "Dinar" 52px italic; polaroid captions 12px; polaroid date labels 9px; Lightbox uses the project scale (headline-lg-mobile 28/36, label-sm 10px).

### 2.3 Spacing

| Token | Value |
|---|---|
| space-xs | 4px |
| space-sm | 8px |
| space-md | 16px |
| space-lg | 24px |
| space-xl | 40px |
| space-2xl | 64px (only used as bottom padding of a screen) |
| margin (mobile) | 20px (`px-margin` = 1.25rem; Hero uses `px-5`); Opening Closed uses 24px (`px-6`) |
| gutter | 16px (mobile) |

Usual values: card padding 16px (reasons, player, inner letter) or 24px (letter card, question card); gaps between stacked cards 24px; masonry grid gap 14px (column gap 16px); content max-width 316–340px for centered cards, `max-w-md` (448px) for the Hero column.

### 2.4 Radius

The Tailwind config in 7 of the 9 screens **overrides** the defaults: `DEFAULT 2px`, `lg 4px`, `xl 8px`, **`full 12px`**. So any `rounded-full` element there (buttons, circles) actually renders with a 12px radius, not a pill. The Lightbox uses `lg 8px`, `xl 12px`, `full 9999px`, and the Final Question uses `full 9999px`.

What is actually rendered:

| Element | Radius |
|---|---|
| Envelope frame / album art | 16px (`rounded-2xl`) |
| Music player card | 24px (`rounded-3xl`) |
| Reason cards | 20px (`rounded-[20px]`) |
| Letter card, question card, lightbox info bar | 8px (`rounded-xl` overridden) |
| Polaroid frames (masonry, celebration) | 4px; lightbox polaroid 8px |
| Photos inside polaroids | 2–4px |
| Primary/secondary buttons | 12px (screens 1–4, 7, 9), 8px (screen 6 `rounded-xl`, screen 5 `rounded-lg`), true pill 9999px (screen 8) |
| Number badges / icon buttons | `rounded-full` (12px in most screens, true circle in 5 and 8) |

---

## 3. Layout per Screen

**1. Opening Splash (Closed).** Full-height column, 24px side padding. Pink botanical sprig line-art in all four corners at 20–25% opacity, radial pink glow in the middle. Top: small sprig divider, "A letter for you" (Playfair italic 26px) with a pulsing ✦, subtitle "A tender keepsake waiting in ink" (Literata italic, muted). Center: a 300×247 dark envelope tilted −2.5°, gently bouncing, flap outlined in pink at 20%, glossy pink wax seal with a dark-plum heart. Below: "TAP TO OPEN" pill (surface bg, pink/30 border, pink glow) with a bouncing filled heart, then "made by Bagus" micro label.

**2. Opening Splash (Unfolding).** Title "The Seal is Broken" with a small leaf divider. Center: open-envelope illustration (image) with a letter coming out, floating flower pin and a small badge. Below: a preview card ("ADDRESSED TO YOU" / "Autumn Equinox", 2-line italic quote), then a full-width pink "Read Full Letter" button and an outlined "Save to Keepsakes" button.

**3. Hero Dedication to Dinar.** Single column, 20px padding, 24px vertical rhythm, dotted paper texture. Header: laurel + spa icon ornament, "For The Prettiest Girl / *In The Entire World*" (20px), "Dinar" in 52px pink Playfair italic tilted −1° with a brush underline. "PLAY MUSIC" label row (music note left, "Listen while you read..." right). Player card (24px radius): 96px album art left (16px radius, pink paperclip), right side title "Golden Hour Whispers", subtitle, 6px progress bar (pink/20 track, pink fill, light playhead), times, controls row: heart, previous, 40px pink play button with glow, next, repeat. "Nº 1012" postage tab on the card's top edge. Below: a quote card with a quill icon, date label and "Yours, always". Leaf divider, then "SCROLL DOWN TO UNFOLD" with a bouncing chevron in a small circle.

**4. Love Letters For Dinar.** Title "Love Letters For You" with heart divider. One large letter card (surface, pink/20 border, 8px radius, 24px padding) with two rotated paper sheets behind it and a pressed sprig in the top-right corner. Inside: "Dear Dinar," (Playfair italic 24px), three justified paragraphs with a pink drop cap, sign-off "ALWAYS & TRULY" / "Bagus" aligned right next to a pink wax-seal heart button. Below the card: full-width pink "Fold & Keep" button. Footer: small ❦ divider.

**5. Our Memories (Photo Lightbox).** Blurred 2-column gallery behind a `#181416`/95 backdrop. Top bar: favorite (heart) circle button left, "03 / 08 • *Golden Hour by the Coast*" center, close circle button right. Center: polaroid card (316px, tilted −1°, tape strip on top) with a square photo, "KODAK 400" badge, italic caption, then location and date row. Previous/next round buttons overlap the left and right edges. Bottom: "Soundtrack of the day" info bar and a row with a small "Story" button + wide pink "Save to Keepsake Box" button.

**6. Reasons Why You Are Special.** Title "Reason Why You So Special For Me" with a spa-heart-spa divider. Vertical timeline: thin pink/30 line on the left linking five rows. Each row: 48px numbered badge (surface, pink/40 border, number 01–05 in pink Playfair, tiny heart badge) + a card (20px radius, 16px padding, pink/15 border) with title (Playfair 20px, regular), heart icon, one-line description and an extra italic footnote with an icon. Card 5 has a soft pink circle in the corner. Below: pink "Add a Memory Note" button and outlined "Save to Keepsakes Folio" button.

**7. Our Memories (Masonry Grid).** Title "About You" (Playfair italic) + camera icon, subtitle "Quiet fragments of warmth caught in time." with heart, short tonal divider. 2-column masonry (right column offset 12px down), 8 polaroids: surface frame, `#524347` border, 4px radius, 8px padding, photo heights 160–240px, each tilted ±0.5–1.5°, some with pink washi tape, a flower stamp or a paperclip. Caption under each photo: Literata italic 12px + 9px uppercase date/place. Below: pink "Add a Memory Note" button and a small bookplate quote card.

**8. The Final Question.** Page bg is a vertical gradient (`#181416 → #251E21 → #181416`) with soft pink blobs and scattered heart/leaf icons. One translucent card (surface/85, pink/25 border, 8px radius, 24px padding, centered text): spa divider, "And now, do you want to be my" + "Girlfriend?" on its own line (Playfair italic 32px, pink, neon text-shadow), gradient underline, italic subtext. Inside the card, a 224px-tall play area: centered pink pill "Yes, Forever ♥" (dark `#181416` text, glow) and a smaller dark outlined pill No button below it (shown with the taunt text "Destiny says Yes ♡"). The No button jumps to random spots, rotates, shrinks to 0.75 scale and changes its label ("Are you sure?", "Catch me if you can!"...). Footer: heart divider + "Penned with all my love, always." A hidden bottom-sheet "You said yes!" modal is also in the HTML.

**9. Finally Official (Celebration).** Pink petals (circle and leaf shapes in 5 pink tints) falling on loop over the page. Centered polaroid (340px max, tilted 1°, 4px radius) with a plum "FOREVER" washi tape, pink wax stamp on the top-right corner, square photo, caption "Our day one • Sealed forever". Below: "Promise Accepted" chip, headline "Finally We're Official," + "*Thankyou So Much Sayang*" ♡ (26px, pink italic), muted subtext, flower divider, full-width uppercase pink button "Save Our Milestone Date ✦", sign-off "From your man, Bagus".

---

## 4. Differences: STITCH-REFERENCE.md vs original DESIGN.md (historical audit)

> **Resolution note:** `docs/DESIGN.md` and `docs/PRD.md` have since been updated to resolve these differences:
> - **Adopted from Stitch:** typography (`Playfair Display`, `Literata`, `Manrope`), spacing, side padding (`20px`/`24px`), border radii, layout structure, and UI wording (except Hero heading `"For The Prettiest Girl In The World"` and the `"No"` button starting as `"No"` with `"Destiny says Yes"` removed).
> - **Kept from `DESIGN.md`:** 4 base colors + max 8 derived tokens (including `#591733` as `on-accent`), `bg`/`text` opacity overlays (no raw `#000`/`#FFF`, no amber tint), inline SVG icons (no emojis / Material Symbols), `max-width: 480px`, `100dvh`, `prefers-reduced-motion`, and no hover-only interactions.
> - **Dropped from Stitch:** all extra buttons/widgets listed in `docs/PRD.md` §6.3.

### Colors and effects
1. **Extra colors.** Stitch uses many colors that are not in the 4-token palette: `#D7C1C6`, `#591733`, `#3D011E`, `#524347`, `#65394E`, `#1F1A1C`, `#1A1517`, `#732C48`, `#A08C90`, `#9E3A62`, petal tints `#FFBCD0 #FFD9E3 #DFA5BE #FFB0C9`, and 7 envelope shading tones. DESIGN.md allows only the 4 tokens plus derived opacities.
2. **Muted text.** Stitch: solid `#D7C1C6`. DESIGN.md: `text` at 70% opacity.
3. **Text on pink.** Stitch: `#591733` (screens 2–7) and `#3D011E` (screen 9). DESIGN.md: `background` `#181416`. Only screen 8 matches.
4. **Borders.** Stitch: accent at 15–40%, 1.5px on the player, plus `#524347` on polaroids/dividers. DESIGN.md: 1px `border-soft` (accent 20%).
5. **Black/white and other hues.** Stitch uses `black/30–80` gradients, a `bg-black/50` badge, `white/5–20` shine/borders, and `amber-950/20` in the lightbox. DESIGN.md: no pure black/white and no hues outside the palette.
6. **Gradients.** Stitch has a page gradient (screen 8), pink-to-plum glow (screen 1), radial glows and pink blobs. DESIGN.md: no gradients to other hues (pink-to-plum breaks this).
7. **Card shadow.** Stitch: `0 16px 36px -8px rgba(0,0,0,0.6)` + pink glow. DESIGN.md: `0 8px 24px rgba(0,0,0,0.35)`, no pink glow on cards.
8. **Glow.** Stitch: `0 4px 16–24px` at 35–55%, also used on the wax seal, heading text-shadow and envelope. DESIGN.md: `0 0 20px` at 35%, only on the primary button and active player button.
9. **Lightbox backdrop.** Stitch: `#181416` at 95% + blur. DESIGN.md: 85%.
10. **Background texture.** Stitch: dotted pink pattern at 3–6%. DESIGN.md: grain/paper texture at 3–5%. Close, but the top of the range is over the limit.

### Typography
11. **No script font in Stitch.** All script moments (Dinar, Girlfriend?, Dear Dinar, Bagus, Sayang, "A letter for you", captions) use Playfair Display italic. DESIGN.md: Dancing Script (fallback Caveat).
12. **Heading font.** Stitch: Playfair Display. DESIGN.md: Cormorant Garamond (Playfair is only the fallback).
13. **Body font.** Stitch: Literata. DESIGN.md: Lora (fallback Inter).
14. **Third UI font.** Stitch adds Manrope for labels and buttons (Plus Jakarta Sans in the lightbox). DESIGN.md has no separate UI sans.
15. **Hero heading size.** Stitch: 20px. DESIGN.md: 32–36px, weight 600, line-height 1.15.
16. **Section title weight.** Stitch: 26px at 400–500. DESIGN.md: 26–28px at 600 (size matches).
17. **Body line-height.** Stitch: 16px / 26px (≈1.63). DESIGN.md: 16–17px, 1.7.
18. **Captions.** Stitch: 9–12px. DESIGN.md: 13–14px.
19. **Buttons.** Stitch: 14px (label-lg), often uppercase with wide tracking. DESIGN.md: 16px / 600.
20. **Reason titles.** Stitch: regular weight (400). DESIGN.md: "bold title".

### Spacing and shape
21. **Side padding.** Stitch: 20px on most screens (24px only on Opening Closed). DESIGN.md: 24px.
22. **Vertical section padding.** Stitch: screens use 16–40px inside; 64px only as bottom padding. DESIGN.md: 64px vertical.
23. **Max width.** Stitch: 316–340px centered cards, Hero column 448px. DESIGN.md: 480px content width.
24. **Card radius.** Stitch: 8px (letter, question, lightbox bar), 24px (player), 4–8px (polaroids). Only the reason cards use 20px. DESIGN.md: 20px.
25. **Button radius.** Stitch's config sets `rounded-full` to 12px, so most "pill" buttons render as 12px rounded rectangles; screen 6 buttons are 8px. Only screens 5 (icon buttons) and 8 have true pills. DESIGN.md: 999px pill.
26. **Photo radius.** Stitch: 2–4px inside polaroids, 16px album art. DESIGN.md: 12px.

### Components and content
27. **Icons.** Stitch: Material Symbols icon font plus emoji/text glyphs (✦ ♡ ♥ ❦ 🌸, 🌸 confetti). DESIGN.md: inline SVG icons, no emojis as UI icons.
28. **Dividers.** Stitch mostly uses leaf/spa/eco/flower icons. DESIGN.md: thin `border-soft` line with a small centered **heart**. Only screens 4, 8 and the reasons divider include a heart.
29. **Opening flow.** Stitch: two screens (Closed + a separate "The Seal is Broken" screen with a preview card, "Read Full Letter" and "Save to Keepsakes" buttons). DESIGN.md: one overlay where the flap opens, the letter slides up and the overlay fades into the Hero in about 1.5–2s.
30. **Envelope.** Stitch: only the flap has a faint pink stroke (20%), and there is a "made by Bagus" label and a subtitle. DESIGN.md: envelope in `surface` with an `accent` outline; just "A letter for you" + pulsing "Tap to open" with a tiny heart.
31. **Hero text.** Stitch: "For The Prettiest Girl / In The **Entire** World". DESIGN.md: "For The Prettiest Girl In The World".
32. **Hero extras.** Stitch puts the player, a quote card and a "Scroll down to unfold" label in the same screen. DESIGN.md: Hero = ornament, heading, name, chevron; the quote card is not in DESIGN.md.
33. **Music player.** Stitch adds heart, previous, next and repeat buttons, time labels, a "Nº 1012" stamp, a paperclip and a "Listen while you read..." line; album art is 96px at 16px radius; the play button is 40px with a `#591733` icon. DESIGN.md: album (12px radius) + title/artist + progress bar + round play/pause button with `background`-colored icon and glow; "Play Music" label above.
34. **Letter card.** Stitch has stacked paper sheets behind it, justified text, a pink drop cap, a wax-seal button and a "Fold & Keep" CTA under the card. DESIGN.md: simple `surface` card, greeting and signature in script, body in Lora, no CTA.
35. **Section titles.** Stitch: "Love Letters For You", "Reason Why You So Special For Me", "About You". DESIGN.md names the sections "Love Letters For You", Reasons and Gallery; screen titles in Stitch say "For Dinar", "Reasons Why You Are Special" and "Our Memories". The final wording should come from `content.js` / PRD.
36. **Reason cards.** Stitch adds an extra italic footnote line with an icon on every card and a heart icon per card; the numbered badge is 12px-radius in the Stitch config (not a true circle). DESIGN.md: numbered **circle**, bold title, one-line description.
37. **Extra buttons not in DESIGN.md.** "Read Full Letter", "Save to Keepsakes", "Fold & Keep", "Add a Memory Note" (x2), "Save to Keepsakes Folio", "Save to Keepsake Box", "Story", "Save Our Milestone Date", and a favorite/heart button in the lightbox and player.
38. **Gallery captions.** Stitch: Literata italic 12px + uppercase date/place labels; also washi tape, paperclips and stamps on frames. DESIGN.md: optional tiny **script** captions.
39. **Lightbox.** Stitch adds a favorite button, "03 / 08" counter and title, a tilted polaroid with location/date/"KODAK 400" badge, and a bottom bar with soundtrack info and keepsake buttons. Swipe and zoom are not shown. DESIGN.md: enlarged photo centered, close top right, previous/next arrows, swipe, pinch/double-tap zoom.
40. **Screen order.** Stitch: Letters → Lightbox → Reasons → Masonry Grid. DESIGN.md / AGENTS.md: Letters → Reasons → Gallery → Lightbox.
41. **Proposal card.** Stitch puts the question, buttons and play area inside a translucent card. DESIGN.md: section with question text and buttons, no card mentioned.
42. **Yes button.** Stitch label: "Yes, Forever ♥" with a heart icon, and it does **not** grow. DESIGN.md: "Yes" grows each time No is touched, up to scale 1.6.
43. **No button.** Stitch: dark filled (`#181416`/85) with pink/35 border, **shrinks** to 0.75, rotates, changes its label to taunts, and reacts to `mouseenter` (hover) and `click`. DESIGN.md: smaller outlined pill (`accent` outline, `text` label), runs away on touch, no hover-only interactions; AGENTS.md: never let a click complete.
44. **After Yes.** Stitch shows a bottom-sheet "You said yes!" modal with a "Keep this letter close" button. DESIGN.md: go to the Celebration section.
45. **Celebration.** Stitch: petals only (no hearts) in 5 pink tints, looping forever; headline at 26px Playfair with only "Thankyou So Much Sayang" in pink italic; adds "Promise Accepted" chip, "Forever" tape, wax stamp, caption, subtext, a milestone button and "From your man, Bagus". DESIGN.md: falling tiny **hearts and petals** in `accent`; the whole line "Finally We're Official, Thankyou So Much Sayang" in **script**.
46. **Motion.** Stitch uses many infinite animations (bouncing envelope, `animate-ping` sparkles, pulsing hearts, bouncing icons, looping petals), hover effects (`hover:rotate-0`, `hover:scale`) and no `prefers-reduced-motion` handling. DESIGN.md: ease-out 300–600ms, fade-and-rise on enter (once), reduced motion respected, no flashing, no hover-only interactions.

---

## 5. Wording per screen

Rules (see `docs/PRD.md` section 6.1):
- **Hero heading** is fixed as **"For The Prettiest Girl In The World"** (ignore the word `"Entire"` from Stitch).
- **Every other kept piece of UI text** takes the Stitch dark screens as the source of truth.
- **Placeholder content** (names, letter text, reasons, captions, song metadata, runaway `"No"` taunts) stays in `src/data/content.js`.
- **Dropped Stitch-only extras** (listed in `docs/PRD.md` §6.3) are omitted from the app.

**Status vs `docs/PRD.md`:**
- `MATCH` = kept in `docs/PRD.md` with exact Stitch wording (placeholders live in `content.js`).
- **`DIFF`** = intentionally modified from Stitch in `docs/PRD.md`.
- **`DROPPED`** = present in Stitch, explicitly excluded in `docs/PRD.md` §6.3.

| # | Screen Name (exact) | Heading | Subheading | Button Labels | Other Visible Text | Status vs `docs/PRD.md` |
|---|---|---|---|---|---|---|
| 1 | `Letters of Us - Opening Splash (Closed) [Dark]` | `A letter for you` *(with inline sparkle SVG)* | `A tender keepsake waiting in ink` | `Tap to open` *(uppercase + inline heart SVG)* | `made by Bagus` *(`made by {sender}`)* | `MATCH` (all kept). |
| 2 | `Letters of Us - Opening Splash (Unfolding) [Dark]` | `The Seal is Broken` | — | `Read Full Letter` *(state: `Unfolding Leaf...`)*<br>`Save to Keepsakes` *(state: `Saved in Keepsakes`)* | `Addressed to you` *(uppercase)*, `Autumn Equinox`, `"If quietness had a voice, it would sound like the rustle of this leaf against your palm..."` | **`DROPPED`:** Separate screen & all text excluded (visual used only as animation reference inside Opening). |
| 3 | `Letters of Us - Hero Dedication to Dinar [Dark]` | Stitch: `For The Prettiest Girl` / `In The Entire World`<br>**PRD:** `For The Prettiest Girl In The World` | — | *(Icon-only playback controls: heart, prev, play/pause, next, repeat)* | Name: `Dinar` *(PH)*<br>Music labels: `Play Music` *(uppercase)*, `Listen while you read...`<br>Track: `Golden Hour Whispers`, `Acoustic Melody • With All My Love` *(PH)*, `01:24` / `03:45` *(live)*<br>Stamp: `Nº 1012`<br>Quote card: `“Every sunset feels like a love letter rewritten, but none shine as sweetly as your morning smile.”`, `Oct 12 • Sunset Whispers`, `Yours, always`<br>Scroll hint: `Scroll down to unfold` *(uppercase)* | **`DIFF`:** Heading drops `"Entire"` → `"For The Prettiest Girl In The World"`.<br>`MATCH`: Name, `Play Music`, `Listen while you read...`, track/timestamps, `Scroll down to unfold`.<br>**`DROPPED`:** `Nº 1012` stamp, quote card, prev/next/repeat/heart controls. |
| 4 | `Letters of Us - Love Letters For Dinar [Dark]` | `Love Letters For You` | — | `Fold & Keep` *(state: `Kept in your heart`)* | Greeting: `Dear Dinar,` *(PH)*<br>Body: 3 paragraphs *(PH)*<br>Sign-off: `Always & truly` *(uppercase)*, `Bagus` *(PH)*<br>Footer glyph: `❦` | `MATCH`: Heading, greeting, body, `Always & truly`, signature.<br>**`DROPPED`:** `Fold & Keep` button. |
| 5 | `Letters of Us - Our Memories (Photo Lightbox) [Dark]` | `03 / 08` • `Golden Hour by the Coast` *(`{index} / {total}` + title)* | — | `Story`<br>`Save to Keepsake Box` *(state: `Saved to Memory Chest`)* | `KODAK 400`, `“Golden hour in the meadow — you turned around and smiled.”` *(PH)*, `Sintra Coast, Portugal`, `Oct 12, 2024`, `Soundtrack of the day`, `Golden Hour (Acoustic Guitar)`, `Film 35mm`, `Fuji Pro 400H` | `MATCH`: `{index} / {total}` counter + photo caption.<br>**`DROPPED`:** Favorite button, `KODAK 400`, location/date, `Soundtrack of the day` bar, `Film 35mm` badge, `Story`, `Save to Keepsake Box`. |
| 6 | `Letters of Us - Reasons Why You Are Special [Dark]` | `Reason Why You So Special For Me` | — | `Add a Memory Note ♡` *(state: `Note Tucked in Envelope`)*<br>`Save to Keepsakes Folio` *(state: `Archived to Folio Nº 08`)* | Numbers `01`–`05`; 5 card titles & 1-line descriptions *(PH)*; 5 card italic footnotes (`A gentle warmth at daybreak`, `A tender cadence`, `Every petal saved with care`, `Quiet strength in calm waters`, `Our sanctuary forever`) | `MATCH`: Heading, `01`–`05`, 5 card titles & descriptions.<br>**`DROPPED`:** `Add a Memory Note ♡`, `Save to Keepsakes Folio`, extra card footnotes. |
| 7 | `Letters of Us - Our Memories (Masonry Grid) [Dark]` | `About You` *(with inline camera SVG)* | `Quiet fragments of warmth caught in time.` *(with inline heart SVG)* | `Add a Memory Note` | 8 polaroid captions + uppercase date/place labels *(PH)*<br>Bookplate quote: `“We didn't realize we were making memories, we just knew we were in love.”`, `— Letters of Us • Keepsake` | `MATCH`: Heading `About You`, subheading, 8 polaroid captions.<br>**`DROPPED`:** `Add a Memory Note`, bookplate quote card & credit. |
| 8 | `Letters of Us - The Final Question [Dark]` | `And now, do you want to be my` / `Girlfriend?` | `Every letter, every memory, has quietly led to this one question.` | Yes: `Yes, Forever ♥`<br>No (Stitch rendered): `Destiny says Yes ♡`<br>No taunts: `Are you sure?` → `Catch me if you can!` → `Almost had it!` → `Still no?` → `Destiny says Yes ♡`<br>Hidden sheet button: `Keep this letter close ♥` | Footer: `Penned with all my love, always.`<br>Hidden sheet: `Our Story Begins`, `You said yes!`, `"I will keep every promise whispered between these leaves, today and for all days."` | `MATCH`: Heading, subheading, `Yes, Forever` (+ inline heart SVG), 4 taunts (`Are you sure?`, `Catch me if you can!`, `Almost had it!`, `Still no?`), footer.<br>**`DIFF`:** No button starts labeled `"No"` and removes `"Destiny says Yes"` from the taunt cycle.<br>**`DROPPED`:** Hidden `"You said yes!"` bottom sheet. |
| 9 | `Letters of Us - Finally Official (Celebration) [Dark]` | `Finally We’re Official,` / `Thankyou So Much Sayang ♡` | `From this quiet moment forward, every tomorrow is ours.` | `Save Our Milestone Date ✦` *(uppercase; state: `Milestone Preserved ♡`)* | Washi tape: `Forever` *(uppercase)*<br>Caption: `Our day one • Sealed forever` *(PH)*<br>Chip: `Promise Accepted`<br>Sign-off: `From your man, Bagus` *(`From your man, {sender}`)* | `MATCH`: `Forever` tape, caption, `Promise Accepted` chip, heading (+ inline heart SVG), subheading, `From your man, {sender}`.<br>**`DROPPED`:** `Save Our Milestone Date ✦` button. |

### Where `"About You"` appears
- **Exact screen:** Screen 7 — `Letters of Us - Our Memories (Masonry Grid) [Dark]` (`projects/1710426185652932877/screens/59433835380b4c3bb7440c20a942827b`).
- **What it is used for:** It is the **main section heading (`<h2>`) of the 2-column polaroid photo gallery**, rendered in italic serif beside a camera icon, directly above the subheading `"Quiet fragments of warmth caught in time."`. It replaces the old PRD gallery title `"Our Memories"` (which now exists only in the Stitch screen filenames for screens 5 and 7, not in visible UI text).
