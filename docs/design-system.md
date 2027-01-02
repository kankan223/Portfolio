# Design system

This documents the tokens and rules the site already uses, plus the hero film, opening prelude and photo-backdrop additions. Source of truth: `src/styles/base.css`, `src/styles/scenes-*.css`, `src/styles/chrome.css`, `src/styles/opening.css`, `src/styles/responsive.css`.

## 1. Colour

| Token | Value | Use |
|-------|-------|-----|
| `--sky-blue` | `#65b9ed` | Sky gradients, cool highlights |
| `--deep-blue` | `#183b70` | Deep sky, headings on light scenes |
| `--cloud` / `--soft` | `#f4f8ff` / `#f4f7fc` | Off-white text and surfaces |
| `--pink` | `#f49bc0` | Warm accent, comet trails |
| `--orange` | `#ffb36a` | Warm light, sunset glow |
| `--purple` | `#6e65a5` | Dusk transition, scrollbar |
| `--navy` / `--interface` | `#10162f` / `#101e39` | Panels, navigation glass |
| `--midnight` | `#080d1b` | Page background, darkest surface |
| `--cyan` | `#64dfff` | Focus ring and links on dark |
| `--cream` | `#ffe0b0` | Warm highlight text, active dots |
| `--muted` | `#929cb0` | Secondary text on dark |
| `--ink` | `#0b1530` | Text on light surfaces |

Scene mood shifts along the journey: dawn sky (blue → cream → orange), dusk (violet → rose), city golden hour, then night navy and midnight. The hero film uses the same warm gold and blue values, and its scrim uses `rgba(255, 247, 229, …)` cream so the headline keeps a high-contrast dark-on-light area.

## 2. Typography

| Role | Family | Notes |
|------|--------|-------|
| Display | `Cormorant Variable` (fallback Georgia, serif) | Hero name, scene titles, large numbers, italic for emphasis |
| Text | `Manrope Variable` (fallback system sans) | Paragraphs, buttons, labels |
| Mono | `JetBrains Mono Variable` | Eyebrows, chapter labels, metadata, small caps |
| Accent | `Shippori Mincho` | Japanese-style accent glyphs where used |

- Hero name: `clamp(3.8rem, 16vw, 13.5rem)`, line-height 0.82, uppercase, second line italic.
- Scene titles: `clamp(...)` serif, line-height 1.05–1.1, uppercase with italic emphasis.
- Body copy: 16 px base, line-height 1.6, max width kept near 60–65 characters in panels.
- Labels: 0.6–0.75 rem mono, letter-spacing 0.14–0.32 em, uppercase.

## 3. Spacing and layout

- Gutter: `clamp(1.25rem, 4vw, 3.5rem)`; container max width 1320 px.
- Navigation height: `--nav-h` 74 px desktop, 64 px at 760 px and below. Scenes start below it with padding of `calc(var(--nav-h) + …)`.
- Scenes use an absolute art layer (`.hero__sky`, `.celestial__bg`, etc.) behind a relative content layer with `z-index`. The Learning Journey content layer is explicitly `position: relative` so its `z-index: 3` places the heading and intro above the backdrop.
- Chapter backdrops: `.scene-photo` is a `position: sticky; top: 0; height: 100svh; object-fit: cover` image inside each chapter, with a 1.06 base scale that leaves room for drift and parallax. Scene containers use `overflow: clip` so sticky positioning works without horizontal clipping problems. Per-scene gradient scrims sit between the photo and the content; the older drawn sky and cloud layers stay in the markup but are hidden under the photo layer.
- Opening prelude: a fixed full-viewport `.loader.loader--cinematic` layer shows `opening-ribbon.webp` as cover art, a bottom-up navy scrim, the name and progress meter at bottom-left, and a skip pill at top-right. It is removed from the DOM after its fade.
- A `.scene-blend` band (clamp 96–156 px, 64–96 px on phones) overlaps each seam with a masked `backdrop-filter: blur()` so scenes dissolve instead of cutting.

## 4. Surfaces and materials

- Glass pills: `rgba(244, 248, 255, 0.42–0.46)` with `backdrop-filter: blur(8–10px)` on light scenes, `rgba(244, 247, 252, 0.06–0.08)` on dark scenes.
- Cards: dark glass panels with 1 px light borders, 16–24 px radius, deep drop shadows.
- Footer end card: deep navy with a soft teal-cyan aura, a centred circular `KK` monogram with a cyan rim and glow, serif name, mono role line, glass handle pills, one luminous cyan contact pill (`#9beeff → #64dfff`, dark ink text), and a ghost back-to-top pill.
- Header: transparent at the top, then `rgba(8, 13, 27, 0.74)` with blur after scroll.
- Focus: 2 px `--cyan` outline, 3 px offset, 6 px radius.
- Selection: rose at 45% opacity with warm selection text.

## 5. Motion

| Motion | Value |
|--------|-------|
| Easing | `--ease: cubic-bezier(0.22, 0.61, 0.36, 1)`, `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` |
| Reveals (`data-reveal`) | fade/left/right 1.15–1.2 s, scale 1.35 s, mask 1.35 s, lines 1.45 s; expo/power out; start at `top 90%`, once |
| Parallax (`data-parallax`) | `yPercent ±speed × 34`, scrub 1, tied to the scene |
| Lenis | duration 1.2, wheel multiplier 0.9, touch multiplier 1.4 |
| Scroll to section | eased to distance: `0.85 + sqrt(distance px) / 62`, clamped 1.05–2.6 s, easeInOutCubic |
| Hero entrance | timeline with stagger 0.055 s per letter, power4.out; comet hint appears at 1.8 s |
| Hero film | 1.6 s opacity fade-in; poster fallback; seamless 8.8 s loop |
| Opening prelude | 2.6 s minimum (0.5 s reduced motion), 0.9 s fade out (0.1 s reduced motion), 6.2 s safety cap; eased progress meter; skip button exits at once; slow 9 s image drift |
| Photo backdrops | slow 1.06 drift and GSAP `yPercent` parallax at speed 0.05; pinned by CSS sticky |
| Scene dissolve | blur band with masked edges; 1.2 s opacity fade on drawn layers when the film takes over |
| Chapter transitions | active nav pill via gold → rose gradient, scroll progress bar |
| Footer end card | static luminous monogram; handle and action pills lift 2 px on hover; no looping motion |

Reduced motion: `prefers-reduced-motion: reduce` removes Lenis and all GSAP reveals/parallax, shortens CSS transitions to 0.01 ms, shortens the opening prelude to 0.5 s plus a 0.1 s fade, and the hero shows the still poster instead of the film. Photo backdrops stay static and sticky.

## 6. Breakpoints

| Width | Behaviour |
|-------|-----------|
| ≤ 1340 px | City hotspots leave absolute placement and wrap under the heading |
| ≤ 1180 px | Nav links tighten, small brand text and audio label hide |
| ≤ 1080 px | Nav links fold into the mobile menu, chapter rail hides |
| ≤ 1024 px | Two-column scene layouts stack to one column |
| ≤ 900 px | Project gallery goes to two columns; journey panel moves to the bottom |
| ≤ 760 px | Phone layout: 64 px nav, portrait hero film, stacked cards, full-width project dialog with nav padding |
| ≤ 560 px | Contact socials stack; tighter labels |
| ≤ 400 px | Hero name scale cap |

## 7. Media rules

- The hero film is decorative (`aria-hidden`, no controls) and muted; it never covers the copy.
- Every image has real alt text except decorative art. Project screenshots come from the repositories.
- The opening prelude image (`opening-ribbon.webp`) is preloaded in `index.html` with `fetchPriority="high"`. Chapter backdrops render through `ScenePhoto` as decorative `alt=""` images with `loading="lazy"` and `decoding="async"`.
- The hero poster is preloaded; the film uses `preload="auto"` and starts muted.
- Save-Data and reduced-motion users get the still poster and no `<video>`; they still see the opening prelude and the photo backdrops.
- Backdrops are decorative atmosphere; credits, sources and license checks are in `docs/image-assets.md` and `public/images/scenes/ASSET-CREDITS.md`.
- The page works without JavaScript: `index.html` carries a `<noscript>` block with the name, intro, projects, research records and contact links.
