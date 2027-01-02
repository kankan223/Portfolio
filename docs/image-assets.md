# Image assets: opening prelude and chapter backdrops

Date: 2 January 2027

This pass added one illustrated opening image and nine chapter backdrop images under `public/images/scenes/`. Every image is decorative atmosphere. None is evidence of Kankan's campus, lab, bench, observatory or work, and none is a photograph taken by Kankan.

## 1. Opening prelude

| Field | Value |
|-------|-------|
| File | `public/images/scenes/opening-ribbon.webp` |
| Shown in | `src/components/LoadingExperience.tsx` (loading prelude, then fades into the hero) |
| Size | 1600 x 900 WebP, 16:9 crop, 136 KB |
| Made | 2 January 2027 with the Freebuff built-in image generator |
| Source | Generated from a text prompt only. No reference image, reel frame, existing character or third-party artwork was supplied. |

**Prompt summary:** original anime film still, wide 16:9. A teenage girl with long dark hair, seen from behind on a grassy hill at deep blue twilight, raises both hands to tie a long crimson ribbon into her hair. Above her is a luminous indigo and turquoise starry sky with a brilliant comet and glowing tail. Below is a mountain valley with a lake and a small town with warm window lights. No text, logo or watermark.

The output was 1392 x 752 PNG. It was upscaled and cropped to 1600 x 900 with ffmpeg and encoded as WebP at quality 82. The prelude still contains no text or logo from the generator. The earlier Pollinations.ai test image is no longer used and was replaced.

This is an original illustration, not a frame from *Your Name* and not a drawing of Mitsuha or any other existing character. The red ribbon, comet sky and girl are kept as motifs because the user asked for them; the character, composition and artwork are new.

## 2. Campus illustration

| Field | Value |
|-------|-------|
| File | `public/images/scenes/education.webp` |
| Shown in | `src/scenes/EducationScene.tsx` (chapter 04, The Campus) |
| Size | 1600 x 900 WebP, 16:9 crop, 155 KB |
| Made | 2 January 2027 with the Freebuff built-in image generator |
| Source | Generated from a text prompt only. No reference image or real campus photo was supplied. |

**Prompt summary:** original photographic-style scene, wide 16:9. An elegant Indian university campus at golden hour: cream and terracotta buildings with arched verandas, a tall central clock tower on a green hill, wide stone steps, blossoming pink trees, distant hills and a warm sunset sky. No people, flags, text, signage or logo.

The output was 1392 x 752 PNG. It was upscaled and cropped to 1600 x 900 with ffmpeg and encoded as WebP at quality 80. It is an illustrative background and not a photograph or accurate drawing of NIT Silchar. It replaced an earlier candidate stock photo of a real foreign university so that no other institution is shown in the campus chapter.

## 3. Pexels photographs

All eight photographs below were downloaded on 2 January 2027 from `images.pexels.com` (resized copies, `auto=compress&cs=tinysrgb`, `w=2400`; the cloud photo was fetched at `w=1600`). Each was converted with ffmpeg to WebP and resized to the width shown. No people or brands are visible in the chosen photos.

**License check (2 January 2027):** every photo page listed its license as "Free" and linked to the Pexels License at <https://www.pexels.com/license/>. That page allows free use and modification, including commercial use, and does not require attribution; it forbids offensive use of identifiable people, selling unaltered copies, implying endorsement, redistributing on stock platforms, and using the images as a trade mark. Credit is given here as a courtesy.

| File | Chapter | Pexels ID | Title | Creator | Photo page | Output |
|------|---------|-----------|-------|---------|------------|--------|
| `celestial.webp` | 02 Celestial Journey | 12943970 | Scenic View of the Stars in the Sky | Sadullah Akkoyun | <https://www.pexels.com/photo/scenic-view-of-the-stars-in-the-sky-12943970/> | 1600 px wide, 186 KB |
| `city.webp` | 03 Golden Hour City | 5392350 | Railway Near Buildings | Gije Cho | <https://www.pexels.com/photo/railway-near-buildings-5392350/> | 1600 px wide, 197 KB |
| `journey.webp` | 05 Learning Journey | 5823210 | Green Farmland at Sunset | Marcos Luis Leonardo | <https://www.pexels.com/photo/green-farmland-at-sunset-5823210/> | 1600 px wide, 98 KB |
| `skills.webp` | 06 Constellations | 29357367 | Stunning Milky Way Over Tranquil Landscape | Alparslan Uzun | <https://www.pexels.com/photo/stunning-milky-way-over-tranquil-landscape-29357367/> | 1400 px wide, 369 KB |
| `projects.webp` | 07 Memory Gallery | 17554861 | View of the Sunset from above the Clouds | Kelly | <https://www.pexels.com/photo/view-of-the-sunset-from-above-the-clouds-17554861/> | 1600 px wide, 54 KB |
| `research.webp` | 08 The Research Observatory | 26987730 | Stars in Night Sky over Observatory Buildings | Juan Soler Campello | <https://www.pexels.com/photo/stars-in-night-sky-over-observatory-buildings-26987730/> | 1100 px wide, 161 KB |
| `lab.webp` | 09 The Workshop | 35652454 | Arduino Circuit Board with Tools on Workbench | Tanha Tamanna Syed | <https://www.pexels.com/photo/arduino-circuit-board-with-tools-on-workbench-35652454/> | 1600 px wide, 91 KB |
| `contact.webp` | 10 Final Destination | 4846966 | Railway Tracks at Night | Ludvig Hedenborg | <https://www.pexels.com/photo/railway-tracks-at-night-4846966/> | 1600 px wide, 41 KB |

Notes on specific photos:

- **Campus:** an earlier candidate (Pexels 16622394, a real university courtyard) was downloaded during research but is not used in the site or repository. The campus backdrop is the generated illustration in section 2.
- **Projects:** an earlier candidate (Pexels 355508, a Pixabay-sourced cloud photo whose license link pointed to Pexels' Creative Commons page rather than the standard Pexels License) was replaced with Pexels 17554861 by Kelly, which lists the standard Pexels License. No file from Pexels 355508 remains.
- **Research:** the observatory in the photo is not Kankan's research site. The real research record, the Zenodo DOIs and the conceptual-diagram disclaimer in the chapter are unchanged.
- **Lab:** the workbench is stock atmosphere, not Kankan's bench. The real exploration list, Purvo Labs entry and disclaimer are unchanged.
- **City:** the photo shows a railway and buildings in Japan. It is a backdrop for the "Golden Hour City" chapter and is not a photo of Assam or Silchar.
- **Journey:** the train and rail drawn by the scene are site artwork layered on top of the farmland photo. The six station names come from Kankan's real learning areas.

## 4. How the images are used

- The opening image is preloaded in `index.html` and shown in the loading prelude for at least 2.6 s (0.5 s for reduced motion) plus a 0.9 s fade (0.1 s for reduced motion). It has a skip button.
- Chapter images render through `src/components/ScenePhoto.tsx` as decorative `<img alt="">` elements with `loading="lazy"` and `decoding="async"`.
- `src/styles/scenes-photo.css` makes each image full-bleed and viewport-height (`height: 100svh`), sticky inside its chapter, with a slow 1.06 scale drift and a GSAP parallax hook (`data-parallax`, `data-speed="0.05"`). Scene containers use `overflow: clip` so sticky positioning works. Dark or soft gradient overlays keep the existing text readable.
- The older drawn sky, cloud and landscape layers stay in the markup but are hidden by CSS under the photo layer, so the existing scroll hooks, blend bands and reduced-motion rules keep working. If a photo fails to load, the scene's own background colour or gradient remains underneath.
- All photos are lazy-loaded; the prelude is the only image fetched up front apart from the existing hero poster.

## 5. Files to remove if you change an image

If you replace a backdrop, update the matching entry here and in `public/images/scenes/ASSET-CREDITS.md` in the same change. The source review downloads in `review/` are temporary and are not committed.
