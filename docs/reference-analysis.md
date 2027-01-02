# Reference analysis and art direction

Date: 2 January 2027

## 1. Reference reel

Reference: <https://www.instagram.com/reel/DgDRuxwoLAU/?avpt=N3VmaDB0aTdzYjM1>

**How it was inspected.** The Instagram page itself blocked anonymous access: the signed-out page returned only the app shell, and Instagram's public oEmbed endpoint returned `{"message":"Private media","status":"fail"}`. No login session was used. The user then supplied the reel as a local video file. That file was inspected directly on 2 January 2027:

| Field | Value |
|-------|-------|
| File | User-provided copy of reel `DgDRuxwoLAU` |
| Length | 38.2 s |
| Format | 720 x 1280 vertical, 30 fps, H.264, with music (High-Efficiency AAC) |
| File title | "Nobody tells you a portfolio can make you cry. I built an interactive portfolio inspired by You." |
| Method | Frames sampled every 2 s across the full length, plus the opening and closing frames |

The reel's own footage, artwork, audio and branding were not copied into this site. The reel was used only as a visual direction.

### What the reel shows

**Opening (0–2 s).** A laptop sits on grass at night, lit by a warm red and magenta practical light behind it. Its screen shows the first view of a portfolio: a deep navy night sky, a tiny centred serif name and a short line of copy. Across the top of the vertical video is a bold white caption, "Nobody tells you a portfolio can make you cry. I built one from Your Name." The words "portfolio" and "Your Name." are in rose italic. The laptop on the grass is the reel's presentation frame, not part of the website.

**Body (2–36 s).** The laptop screen runs a fast montage, about one view every 1–2 s, through full-bleed illustrated scenes in this order:

1. Bright cyan and blue cloudscapes, with a script accent over the sky.
2. A deep blue starfield with light trails and rings.
3. Pastel pink blossom and a figure with a red ribbon.
4. A pale cream interlude with one cursive line.
5. Red ribbon and a dark silhouette against a dramatic sky.
6. A dusk city with the line "A city of dreams, each one a story".
7. A warm sunset cityscape.
8. A cherry-blossom street with a dark information panel on the right.
9. A galaxy star map with small floating fact labels.
10. Dark project cards over a sky, then a cloud sea with a row of project cards.
11. A cloud sea at sunset, then a dark navy mountain night scene.

**Outro (36–38 s).** A dark teal end card with a glowing three-dimensional monogram "K", the creator line "Komal Creates" with "Code · Create · Edit", the role "Full Stack Developer & Video Editor", a handle, and a bright teal "Follow" pill. It also has a small REC-style corner frame and soft scanline texture.

### Art direction and motion observed

- **Palette:** deep navy and midnight blue, saturated cyan, rose and coral, warm sunset gold, and a dark teal outro. Contrast is high, with a few bright, luminous accents.
- **Light and atmosphere:** large glowing skies, soft cloud volumes, strong backlight, haze, and starfields. Every scene is a single strong image, not a collection of icons.
- **Typography:** a script or italic serif for the emotional accent, large rounded sans for bold video captions, and small uppercase labels for metadata and facts. White text with rose italic emphasis.
- **Composition:** full-bleed scenes with the copy placed in the calm part of the image. Cards and panels appear late in the sequence. The last frame is a focused brand sign-off.
- **Motion:** quick 1–2 s cuts in the reel, driven by the music. Within the website views, the page moves from scene to scene with soft fades; cloud, star and ribbon layers drift slowly. There is no visible scroll-hijack effect, cursor effect or complex transition rig.
- **Pacing:** sky and wonder first, then city and human scenes, then proof (constellations, project cards), then a quiet monogram sign-off.

## 2. Art direction used for this portfolio

The site keeps its own identity and content and uses the reel's design principles:

- **An anime-style prelude, then a real sky.** The page now opens on an original illustrated prelude: a girl seen from behind, tying a red ribbon beneath two comets over a lake valley and a small town at twilight. The image is new artwork made for this site with an image generator; it is not a frame or character from *Your Name*. The prelude shows the name, a short line and a progress meter, then fades into the hero sunrise film above a sea of clouds (the film the user asked to keep). The hero film still replaces the drawn sun, clouds and ridge while it plays, with the drawn sky underneath as fallback.
- **A full-bleed chapter journey with cinematic backdrops.** The existing ten-chapter arc already follows the same emotional order as the reel: opening sky, celestial sky, golden-hour city, learning railway, constellations, projects, research, and a quiet dark ending. Each chapter now has a full-bleed, viewport-height backdrop pinned behind its content: eight licensed Pexels photographs and one original campus illustration. Chapter copy, cards, diagrams, links and disclaimers are unchanged.
- **The reel's contrast of warm and cool light.** Navy and graphite surfaces, warm cream and rose light, and cyan highlights. These are the existing colour tokens in `src/styles/base.css`.
- **Italic rose emphasis.** The hero line "Curiosity Builds. *Code Connects.* Innovation Begins." and the serif italic display face give the same white-plus-rose-italic rhythm as the reel's caption.
- **One luminous end card.** The footer is now a focused sign-off: a glowing "KK" monogram, the full name, the real role, social handle pills, a bright cyan "Start a conversation" action, and "Back to the opening sky". It follows the structure of the reel's outro in the site's own navy and cyan palette, with no copied logo or wording.
- **Image-led proof.** Project cards late in the journey use real screenshots and links, matching the reel's move from atmosphere to evidence.
- **Calm motion instead of fast cuts.** The reel cuts quickly to music; the brief asks for a site that is calm, readable and never hides content. The site keeps slow dissolves, expo-out reveals, gentle parallax and full reduced-motion support.

### Visual details translated

1. A full-bleed photograph or generated illustration as the stage for every chapter, pinned to the viewport while the copy scrolls over it.
2. An anime-style ribbon-and-comet prelude that fades into a real photographic sunrise film in the hero.
3. White serif display type with rose italic emphasis.
4. Large calm negative space around the headline, with a readable scrim over the film.
5. Deep navy and graphite surfaces with warm gold and cool cyan highlights.
6. Small uppercase mono labels and floating information pills.
7. Real project screenshots in dark glass cards, shown late in the journey.
8. A dark, luminous monogram sign-off at the end.
9. Smooth fades between scenes, with motion that stops for reduced-motion users.
10. Per-scene gradient scrims over each backdrop so the existing text stays readable.

### Deliberately not copied

- The creator name "Komal", the "Komal Creates" brand, the handle, the 3D "K" logo and the "Follow" copy.
- The reel's specific anime artwork, characters or footage. The red-ribbon prelude and the blossom campus scene are original illustrations generated for this site, not frames from the reel or depictions of an existing anime character.
- The laptop-on-grass framing, red browser chrome, REC overlay, music and the exact captions "Nobody tells you a portfolio can make you cry" and "I built one from Your Name".
- The reel's fast 1–2 s cut rhythm.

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
| 10 | Final Destination | `src/scenes/ContactScene.tsx` | Email, GitHub, LinkedIn, Codeforces, contact form |
| — | Footer end card | `src/components/SiteFooter.tsx` | Monogram sign-off, role, social handles, contact action, nav |

All content comes from `src/data/portfolio.ts` and matches the repository. No invented metrics, employers or achievements were found or added.

### Baseline and current checks

- `npm run build` (`tsc -b && vite build`) passes. The only warning is Vite's chunk-size warning for the main bundle.
- Dev server: `http://127.0.0.1:5173/`.
- Screenshots at 1440, 1280, 768 and 390 widths for the journey, project dialog, hero film and footer are kept locally in `review/shots/` and are gitignored on purpose.

### Keep, replace, improve

**Keep**

- All content, links, project screenshots, research records and disclaimers.
- The React + TypeScript + Vite setup, GSAP, Lenis and Lucide React.
- The 10-chapter journey structure, scene names, token palette and type pairing.
- The focus return in the project dialog and the scroll lock.
- Local review screenshots stay out of git (`.gitignore`).

**Replaced or updated in this pass**

- Hero actions now follow the brief: primary "View Projects" (to `#projects`) and secondary "Contact Me" (to `#contact`).
- The footer changed from a compact row to a cinematic end card with a glowing KK monogram, role, social handle pills, a cyan contact action and a back-to-top action.
- `docs/reference-analysis.md` now records the real reel observations instead of the earlier fallback note.

**Added in the prelude and photo-backdrop pass (this pass)**

- Opening: `src/components/LoadingExperience.tsx` is now a cinematic prelude with the original `opening-ribbon.webp` illustration, a progress meter, a skip button, a 2.6 s minimum (0.5 s reduced motion), a 0.9 s fade and a 6.2 s safety cap. The image is preloaded in `index.html`. Its layout lives in `src/styles/opening.css`.
- Chapters: nine new backdrops under `public/images/scenes/` (`celestial`, `city`, `education`, `journey`, `skills`, `projects`, `research`, `lab`, `contact`) render through the new `src/components/ScenePhoto.tsx`. `src/styles/scenes-photo.css` makes them sticky, full-bleed and viewport-height, adds per-scene scrims, sets mobile focal points and hides the old drawn sky and cloud layers. Scene containers use `overflow: clip`.
- Fix: `.journey__content` now has `position: relative`, so the Learning Journey heading and intro paint above the photo layer. Before this fix they were hidden behind it and only the instruction pill showed.
- Credits: `docs/image-assets.md` and `public/images/scenes/ASSET-CREDITS.md` list every photo, creator, source URL and license check, and state that the opening and campus illustrations are generated and illustrative, not photographs of real places.

**Kept from the hero-video pass**

- Hero: real 1080p sunrise film with a seamless loop, a portrait crop for phones, a WebP poster, and still-poster fallbacks for reduced motion, Save-Data and load failure.
- Metadata: canonical URL, `og:url`, `og:site_name`, absolute `og:image` and `twitter:image` (the hero poster), image dimensions and alt text, and a poster preload.
- Motion: eased Lenis scrolling, distance-aware scroll-to, blur dissolve strips between scenes, expo-out reveals with blur, parallax on scene layers, and a dialog rendered in a portal.

## 4. Limits of this pass

- The Instagram page was not accessed directly; the reel was inspected from the video file supplied by the user.
- The opening prelude is a still illustration with CSS fades, a progress meter and a skip button, not an animated film. It uses one landscape image (1600 x 900); phones show a centred crop of that same image. A separate portrait illustration was requested from the generator, but the service was busy, so none was made.
- The hero film is licensed footage, not an AI-generated clip and not footage from the reel. See `docs/video-assets.md`.
- The eight photographic backdrops are licensed Pexels stock images. The opening and campus illustrations are AI-generated and illustrative. None of these images is a photograph of Kankan's campus, bench, observatory or work, and the campus illustration is not NIT Silchar. See `docs/image-assets.md`.
- The reel's quick cut timing was not reproduced; the site follows the brief's calm motion direction instead.
- Checked in headless Chrome on 2 January 2027 at 1440 x 900 and 390 x 844: the prelude image loaded and the prelude lifted, the hero film played, all nine chapter backdrops loaded and stayed sticky, no scene or footer had horizontal overflow, and the console had no errors. In reduced-motion and Save-Data runs the hero showed `hero-poster.webp` with no `<video>` element; the reduced-motion run still completed the prelude and showed the photo backdrops. Not checked on real phones, tablets, Safari or Firefox.
