# Implementation Report — Experience Architecture Portfolio

## 1. Architecture Summary

Rebuilt the portfolio around a pure **Vite + TypeScript + Three.js (WebGL2) + GSAP SplitText (only)** architecture with static multi-page HTML routes (`/`, `/about`, `/work`, `/contact`) ready for Vercel.

- **Zero forbidden tools in the render loop:** No React state loop, no Framer Motion, no Lenis, no ScrollTrigger, no CSS scroll-snap, and no GSAP tweens/timelines (GSAP is strictly imported for `SplitText` only).
- **Single `requestAnimationFrame` loop (`src/core/loop.ts`)** enforcing exact frame order: `resizeCheck -> input.update -> scroll.update -> page/sections -> UI (preloader, header, bgGrid) -> WebGL render -> input.postUpdate`.

---

## 2. Phase-by-Phase Implementation Status

| Phase | Scope Implemented | Key Files |
| --- | --- | --- |
| **Phase 0: Scaffold** | Folder layout (`src/core/`, `src/sections/`, `src/pages/`, `src/gl/`, `src/styles/`), `fit`/`unclampedFit`/`mix`/`saturate`/`clamp`, Penner easings, `sfc32` seeded PRNG, `SecondOrderDynamics`, normalized mouse/wheel input, desktop virtual scroll + native mobile fallback, `ScrollRange`, dev tools (`g` 24-col red grid, `?skipAnimation=1`, `?jumpSection`, `?showFps=1`, `?dpr=`), 4 static HTML routes. | `vite.config.ts`, `src/core/math.ts`, `src/core/config.ts`, `src/core/input.ts`, `src/core/scroll.ts`, `src/core/scrollRange.ts`, `src/core/devTools.ts`, `src/core/loop.ts` |
| **Phase 1: Preloader, Header & Grid** | Weighted `QueueLoader` (4 concurrent items, real `document.fonts.load` for Inter Tight 300/500 + `renderer.compileAsync`), dual-column strip preloader with `quintInOut`/`sineOut` choreography, header docking from `#background-grid-ref__center` (`x` 1.0..1.3, `y` 1.2..1.5), `#background-grid` 2D canvas with 8 vertical + 4 horizontal hairlines and `destination-in` gradient mask. | `src/core/loader.ts`, `src/sections/Preloader.ts`, `src/sections/Header.ts`, `src/sections/BackgroundGrid.ts` |
| **Phase 2: WebGL2 Hero Scene** | WebGL2 renderer (`antialias: false`, `alpha: false`, DPR cap `min(1.5, dpr)` and `2560×1440` pixel cap), 150-frame camera path (`lerp`/`slerp`), mouse look-at easing, brush-masked video plane shader (`#3F1507` tint + `#25b5dc` sky edge), scrolling sky plane (`#537c8a -> #7a8588`), BG/FG terrain ridges, 6 parallax/ascending clouds, low-poly hero 3D object with 4 spinning rotors (`30 rad/s + scrollViewDelta * 12`). | `src/gl/HeroScene.ts`, `src/gl/proceduralAssets.ts`, `src/gl/WebGLManager.ts` |
| **Phase 3: Home DOM Choreography** | All 9 home sections (`#home-hero`, `#home-intro`, `#home-drone`, `#home-motor` / `#process`, `#home-thesis`, `#home-gallery`, `#home-specs`, `#home-build-to-spec`, `#site-footer`) with scroll-reversible pinned choreography, `TitleAnimation` & `ParagraphAnimation` via `SplitText`, and `<dialog>` privacy panel. | `index.html`, `src/pages/HomePage.ts`, `src/core/textAnimation.ts` |
| **Phase 4: Exploded Blueprint Engine** | 9 procedural parts (including 14-instance radial segment array with `instanceId` appear curve), 60-frame 3-segment animation clips (`lerp`/`slerp`), continuous per-part spin, RGBA8 ID/fresnel/highlight render target + fullscreen neighbor-diff blueprint outline edge pass, `viewOffsetY` exit shift. | `src/gl/EngineScene.ts` |
| **Phase 5: Spiral-Blur Gallery** | Desktop WebGL plane synced to `#gallery-stage` DOM rect with 16-sample golden-angle spiral blur, blue-noise rotation jitter, top-to-bottom stagger, and queued index transitions; native/mobile 180ms DOM crossfade fallback. | `src/gl/GalleryPlane.ts`, `src/pages/HomePage.ts` |
| **Phase 6: Specs & Screen Paint** | Rotating SVG mark (`scrollView * 1000 deg`), 3 CAD-outlined cards growing from center (`expoOut`), ping-pong `1/4` RGBA8 cursor trail simulation (`pushStrength: 25`, dissipation `0.985`/`0.75`, curl advection `0.06`/`1.75`) + `1/16` 9-tap Gaussian blur driving the 9-tap velocity smear on the `#specs-robot-slot` WebGL plane. | `src/gl/ScreenPaint.ts`, `src/pages/HomePage.ts` |
| **Phase 7: Router, Terrain & Contact** | History API router with hover prefetch (10s abort, `DOMParser`), `is-preparing` + `inert` + `aria-busy` transitions, SEO meta updates, `/#process` cross-route hash jump, non-home contour terrain shader (`pow(line, vh/200)`, moving band, diagonal sweep), and validated `/contact` form + Vercel `/api/contact` stub. | `src/core/router.ts`, `src/pages/SubPage.ts`, `src/gl/TerrainScene.ts`, `api/contact.ts` |
| **Phase 8: Hardening & QA** | `DeferredSceneGroup` (2 concurrent, 25s timeout, ordered by viewport distance, paused when tab hidden), `atlas:visual-failure` static fallback + 30s startup watchdog, `prefers-reduced-motion` support, keyboard navigation, and headed GPU Playwright QA screenshots in `/qa/`. | `src/main.ts`, `qa/run-qa.mjs`, `qa/*.png` |

---

## 3. Placeholder Assets to Replace

Every procedural placeholder is isolated in `src/gl/proceduralAssets.ts` or static HTML so you can swap in production assets without rewriting the engine:

1. **Hero Video (`#hero-video` in `index.html`)**: Currently uses a procedural animated 640×360 canvas texture (`createProceduralHeroVideoCanvas`). Supply a 1080p H.264 `<source src="/media/hero.mp4">` (< 6 MB) + `poster="/media/hero-poster.webp"` and bind `new THREE.VideoTexture(videoEl)`.
2. **Hero Scenery & Clouds (`src/gl/proceduralAssets.ts`)**: Procedural canvas sky, ridge, brush-mask, and cloud textures. Swap with custom `.webp` (`<= 1600px`, mobile half-size `*_MOBILE.webp`).
3. **Hero 3D Object & Camera Path (`src/gl/HeroScene.ts`)**: Procedural low-poly 4-rotor object and 150-frame code-authored camera path. Swap with a `.glb` model + exported camera keyframe JSON.
4. **Exploded Blueprint Engine (`src/gl/EngineScene.ts`)**: Procedural rings/cylinders/instanced radial segments. Swap with a multi-part `.glb` with normal-angle welded component IDs.
5. **Gallery Screenshots (`src/gl/proceduralAssets.ts` → `GALLERY_ITEMS`)**: 6 procedural schematic preview cards representing your real projects. Replace with 6 real project screenshots (`<= 1600px` WebP).
6. **Specs Robot / Core Silhouette (`createSpecsRobotTextures`)**: Procedural front/back CAD silhouette plates. Swap with your own front/back artwork textures.
7. **CTA Backdrop (`createCtaBackdropDataUrl`)**: Procedural warm dusk hills canvas. Swap with a custom WebP image.
8. **Case Study Results & Contact Endpoint**: Replace `[Result to add]` in `work/index.html`, and set `CONTACT_WEBHOOK_URL` in Vercel environment variables for `api/contact.ts`.

---

## 4. Deviations & Known Notes

- **Font**: Uses Google Fonts `Inter Tight` (weights `300` and `500`) as requested, rather than commercial `SuisseIntl`.
- **Optional Video Reel Overlay (`#video-overlay`)**: Omitted per spec ("Skip if time is short").
- **Optional Gyro Camera Tilt**: Not wired by default to avoid intrusive iOS permission prompts; `HeroScene.lookOffset` is already structured to accept normalized orientation input if desired later.
- **Old React Source Files**: Previous React components under `src/components/` remain untracked/unimported by `src/main.ts` so nothing from prior iterations was destroyed; they are excluded from the Vite bundle (`36 modules` bundled).
