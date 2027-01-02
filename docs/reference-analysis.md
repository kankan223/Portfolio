# Reference analysis and art direction

Date: 2 January 2027

## 1. Reference reel

Reference: <https://www.instagram.com/reel/DgDRuxwoLAU/?avpt=N3VmaDB0aTdzYjM1>

**The reel could not be inspected.** The following was tried from the project terminal on 2 January 2027:

- A signed-out request for the reel page with a desktop browser user agent returned HTTP 200, but the body is only the Instagram app shell. It has no caption, no author, no thumbnail or video metadata, and no media URL.
- Instagram's public oEmbed endpoint (`https://www.instagram.com/api/v1/oembed/`) returned `{"message":"Private media","status":"fail"}`.
- The page title resolves to just `Instagram`.
- A web search for the shortcode found no mirror, caption, or description of the reel.

No browser session with an Instagram login was available. No part of the reel was downloaded, reused, or copied. This site does not claim any visual detail from the reel.

## 2. Art direction used instead

Because the reel was unavailable, the brief's fallback direction was used and adapted to the content that already exists in the repository.

The existing portfolio is already built around a cinematic journey: the page moves from a dawn sky, through a dusk celestial sky, a golden-hour city, a night railway and constellation maps, to a quiet dark closing scene. That arc is the site's strongest original idea, so the redesign keeps it and pushes it toward the brief's "premium cinematic technology editorial" direction:

- **One real film in the hero.** A photorealistic sunrise above a sea of clouds replaces the drawn sun, clouds and ridge while the film is playing. This gives the first screen the live-action quality the brief asks for, without a generic space or tech-stock subject.
- **Real light, then drawn light.** The film fades into the illustrated dusk scene through the existing blur blend band (`.scene-blend`). The contrast between the photographed dawn and the drawn night is the page's main transition.
- **Restrained palette.** Deep navy and graphite surfaces, warm practical light (cream, gold, rose) and cool sky highlights. The tokens already in `src/styles/base.css` match this palette, so no new colour system was invented.
- **Type as the main graphic element.** Large Cormorant serif display type, Manrope for reading, JetBrains Mono for labels and metadata.
- **Calm, deliberate motion.** Slow camera movement in the film, eased scroll with Lenis, expo-out reveals, a gentle dissolve between scenes, and full `prefers-reduced-motion` support.

### Visual details to reproduce

1. A real sunrise above clouds as the hero centrepiece, with clear negative space behind the headline.
2. A soft cream pool of light behind the hero type and darker edges for the bottom rail.
3. Slow, steady camera motion; no cuts and a seamless loop.
4. Warm gold and rose light against deep navy and graphite.
5. Large serif display type with a readable sans text face and mono labels.
6. Soft dissolves between sections instead of hard cuts.
7. Motion that never hides content and stops for reduced-motion users.

## 3. Audit of the existing site and repository

### Stack (verified)

React 19, TypeScript, Vite 8, GSAP 3 with ScrollTrigger, Lenis 1, Lucide React. Fonts are bundled with `@fontsource` (Cormorant, Manrope, JetBrains Mono, Shippori Mincho). No router; the page is one scroll journey with a project detail dialog.

### Scenes and content

| # | Scene | File | Content |
|---|-------|------|---------|
| 01 | Opening Sky (hero) | `src/scenes/HeroScene.tsx` | Name, headline, role, two actions, comet and meteor shower |
| 02 | Celestial Journey / About | `src/scenes/CelestialScene.tsx` | Intro, orbit map, academic facts |
| 03 | Golden Hour City | `src/scenes/CityScene.tsx` | Four hotspots (study, interests, learning, connection note) |
| 04 | The Campus | `src/scenes/EducationScene.tsx` | B.Tech at NIT Silchar, expected 2029 |
| 05 | Learning Journey | `src/scenes/LearningJourneyScene.tsx` | Six stations, train on a rail |
| 06 | Constellations | `src/scenes/SkillsScene.tsx` | Five skill groups drawn as star maps |
| 07 | Memory Gallery | `src/scenes/ProjectsScene.tsx` + `ProjectDetailView.tsx` | Five real projects with real screenshots and links |
| 08 | Observatory | `src/scenes/ResearchScene.tsx` | Two Zenodo records with DOIs and context |
| 09 | Workshop | `src/scenes/LabScene.tsx` | Exploration areas and Purvo Labs, with an explicit disclaimer |
| 10 | Final Destination | `src/scenes/ContactScene.tsx` | Email, GitHub, LinkedIn, Codeforces |
| — | Footer | `src/components/SiteFooter.tsx` | Navigation and social links |

All content comes from `src/data/portfolio.ts` and matches the repository. No invented metrics, employers or achievements were found or added.

### Baseline run

- `npm run build` (`tsc -b && vite build`) passed before the video work. The only warning is Vite's chunk-size warning for the main bundle.
- Dev server: `http://127.0.0.1:5173/`.
- Baseline screenshots were captured at 1440, 1280, 768 and 390 widths for the journey scene and the project dialog. They are kept locally in `review/shots/` and are gitignored on purpose.

### Keep, replace, improve

**Keep**

- All content, links, project screenshots, research records and disclaimers.
- The React + TypeScript + Vite setup, GSAP, Lenis and Lucide React.
- The 10-chapter journey structure and the scene names.
- The token palette, type pairing and `data-reveal` motion system.
- The focus return in the project dialog and the scroll lock.
- The local review screenshots stay out of git (`.gitignore`).

**Replace**

- The drawn hero sun, rays, clouds and mountain ridge are now hidden while the real hero film is playing. The drawn sky stays underneath as the fallback.

**Improve**

- Hero: real 1080p sunrise film with a seamless loop, a portrait crop for phones, a WebP poster, and still-poster fallbacks for reduced motion, Save-Data and load failure.
- Metadata: canonical URL, `og:url`, `og:site_name`, absolute `og:image` and `twitter:image` (the new hero poster), image dimensions and alt text, and a poster preload.
- Existing motion from earlier work is unchanged: eased Lenis scrolling, distance-aware scroll-to, blur dissolve strips between scenes, expo-out reveals with blur, parallax on scene layers, and a dialog rendered in a portal.

## 4. Limits of this pass

- The reel was not viewed, so the reference translation is the brief's fallback direction plus the site's existing original arc.
- The hero film is licensed footage, not an AI-generated clip. No video-generation service with usable access was available in this environment. See `docs/video-assets.md`.
