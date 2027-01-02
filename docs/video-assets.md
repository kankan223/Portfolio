# Hero video assets

## Route used

Route B from the brief: licensed footage downloaded from Pexels.

Route A (AI video generation) was not used. No Kling, Runway or other video-generation account, API key or connected creative app was available in this environment, and no credits were purchased.

The reference reel supplied by the user was used as visual direction only. No frame or audio from the reel is in these files.

## Source clip

| Field | Value |
|-------|-------|
| Title | Dramatic Sunrise Over Cloudy Mountains |
| Creator | Major & Wang (Pexels profile <https://www.pexels.com/@major/>) |
| Source page | <https://www.pexels.com/video/dramatic-sunrise-over-cloudy-mountains-38415217> |
| Pexels ID | 38415217 |
| Description on page | "A breathtaking aerial view of a sunrise breaking through the clouds over a mountain range." |
| Published on Pexels | 4 July 2026 |
| Source file | `https://videos.pexels.com/video-files/38415217/16312821_2560_1440_30fps.mp4` |
| Source format | H.264, 2560 x 1440, 30 fps, 10.0 s, about 7.4 MB, no audio track used |
| Download date | 2 January 2027 |
| License | Pexels License, <https://www.pexels.com/license/> (checked on 2 January 2027) |

The source page and the Pexels License page were opened and read on 2 January 2027. The license allows free use, including modification and commercial use, and does not require attribution. It does not allow resale of unaltered copies, redistribution on other stock or wallpaper sites, or claims of endorsement. The clip shows only sky, clouds, sunlight and hills. It has no people, logos, brands, watermarks, text or recognisable artwork.

## Delivered files

| File | Purpose | Format |
|------|---------|--------|
| `public/videos/hero-desktop.mp4` | Hero background, viewports wider than 760 px | H.264 High, 1920 x 1080, 30 fps, yuv420p, 8.8 s, about 3.0 MB, CRF 22, faststart, no audio |
| `public/videos/hero-mobile.mp4` | Hero background, viewports 760 px and narrower (separate portrait crop around the sun) | H.264 Main, 720 x 1280, 30 fps, yuv420p, 8.8 s, about 1.0 MB, CRF 24, faststart, no audio |
| `public/images/hero-poster.webp` | Poster frame, reduced-motion and Save-Data still, social card | WebP, 1920 x 1080, about 40 KB, taken from the source clip at 4.5 s |

## Processing

Done with ffmpeg 6.1.1 on 2 January 2027.

- **Trim:** source 0 s to 8.8 s is the main body. The source's last 1.2 s is cross-faded over the first 1.2 s so the loop point matches: the last frame and the first frame are the same frame, and the loop has no visible jump.
- **Crop:** the desktop version is scaled to 1920 x 1080 with Lanczos. The mobile version crops 810 x 1440 from the source around the sun (x offset 952) and scales to 720 x 1280. It is a real portrait composition, not a squeezed landscape.
- **Grade:** no colour grading was added beyond a slight saturation and contrast lift in CSS (`saturate(1.06) contrast(1.02)` on `.hero__video`). The source already has a warm sunrise grade that matches the site palette.
- **Audio:** removed (`-an`). The source was downloaded and delivered without sound. The website's ambient sound is separate.

## How the site uses the film

- A real `<video>` element in `src/scenes/HeroScene.tsx` with `muted`, `playsInline`, `loop`, `autoPlay`, `preload="auto"`, a `poster`, and a `src` chosen at mount: the portrait file when `matchMedia('(max-width: 760px)')` matches, the landscape file otherwise.
- The film sits under the hero type. A CSS scrim (`.hero__scrim`) gives the dark headline a light, readable background, and the bottom rail keeps its dark gradient.
- The drawn sky (gradient, sun, clouds, hills) remains underneath. It is shown when the film is not used.
- **Fallbacks:**
  - `prefers-reduced-motion: reduce` → static poster image, no playback.
  - `navigator.connection.saveData === true` → static poster image, no playback.
  - Video error or blocked autoplay before playback → the film is removed and the drawn sky is shown.
- While the film is playing, the drawn sun, rays, cloud layers, ridge and old veil fade out. Motes, birds, the comet and the comet hint stay as quiet foreground layers.
- All hero copy is live HTML text. It is never inside the video.
