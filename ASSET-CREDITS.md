# Video & Visual Asset Manifest (Version 2)

Version 2 replaces heavy real-time Three.js/GLB scenes with an adaptive HTML5 video + poster fallback + Canvas atmospheric overlay pipeline stored locally under `public/assets/videos/` and `public/assets/posters/`.

## Verified Video Assets (`public/assets/videos/`)

| File (`-720.mp4` & `-360.mp4`) | World | License | Source |
| --- | --- | --- | --- |
| `battle-snow-forest-*.mp4` | HOME — Snowy Battle Royale | Mixkit Stock Video Free License (`videoFree`) | https://mixkit.co/free-stock-video/snow-falling-in-a-pine-forest-3352/ |
| `battle-alpine-peaks-*.mp4` | HOME / Transition Archive | Mixkit Stock Video Free License (`videoFree`) | https://mixkit.co/free-stock-video/swiss-alps-snow-background-time-lapse-4283/ |
| `about-mist-forest-*.mp4` | ABOUT — Personal Identity | Mixkit Stock Video Free License (`videoFree`) | https://mixkit.co/free-stock-video/a-tranquil-forest-amids-the-morning-mist-50867/ |
| `forest-sunbeams-*.mp4` | WORLDS ATLAS | Mixkit Stock Video Free License (`videoFree`) | https://mixkit.co/free-stock-video/rays-of-the-sun-passing-through-the-branches-of-a-51106/ |
| `forest-sunlit-meadow-*.mp4` | PHENOPREDICT — Peaceful Forest | Mixkit Stock Video Free License (`videoFree`) | https://mixkit.co/free-stock-video/the-camera-slowly-slides-into-the-tranquil-forest-on-a-50847/ |
| `garuda-eagle-gliding-*.mp4` | GARUDA — Mechanical Eagle | Mixkit Stock Video Free License (`videoFree`) | https://mixkit.co/free-stock-video/eagle-gliding-in-a-clear-sky-bottom-view-1706/ |
| `signalrelay-city-*.mp4` | SIGNALRELAY — Futuristic City | Mixkit Stock Video Free License (`videoFree`) | https://mixkit.co/free-stock-video/aerial-view-of-the-glass-corporate-buildings-of-a-big-49845/ |
| `signalrelay-transit-*.mp4` | SIGNALRELAY — Transit Loop | Mixkit Stock Video Free License (`videoFree`) | https://mixkit.co/free-stock-video/city-train-driving-under-a-bridge-1606/ |
| `skills-liquid-metal-*.mp4` | SKILLS — Liquid-Metal Atom | Mixkit Stock Video Free License (`videoFree`) | https://mixkit.co/free-stock-video/abstract-video-of-a-liquid-with-dark-ink-flowing-44818/ |
| `contact-ocean-sunrise-*.mp4` | CONTACT — Sunrise Finale | Coverr Free Stock Video License | https://coverr.co/videos/sun-shining-over-the-ocean-2178 |

## Widescreen 16:9 Keyframe Posters (`public/assets/posters/`)

- `battle-hero.jpg`, `forest-hero.jpg`, `garuda-hero.jpg`, `sherlock-hero.jpg`, `city-hero.jpg`, `skills-hero.jpg`, `contact-hero.jpg` (bespoke 16:9 keyframe artwork fallbacks aligned to each world composition and negative space).
- Corresponding `-thumb.jpg` Mixkit & Coverr video preview posters for fallback states, reduced-motion mode, and `LOW` / data-saver devices.
