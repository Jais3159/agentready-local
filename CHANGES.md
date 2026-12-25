# UI v3 smooth-biz — business-section scroll performance

Same dark unreal design; targeted fix for lag reported in the Businesses
section after the v4 smooth pass. Upload `index.html` + `CHANGES.md`,
open `?v=5` to bypass cache.

## Why the business section still lagged
- Café card reused the hero portrait at full size: 1432×2545, 484 KB,
  painted into a ~330px card. Gym image was 1920×1280, 298 KB.
  Total inlined images were ~1.34 MB; index.html was 1.85 MB.
- Scroll engine applied a continuous centre-tilt transform (rotateX from
  viewport position) plus opacity to all three large image cards on
  every scroll frame, forever — not just on entry.
- Cards used backdrop-filter blur, preserve-3d with translateZ layers,
  large glow shadows, hover image zoom + glare overlay, image filters.

## Fixes
- Images resized/cropped to card size and re-encoded WebP:
  café 1432×2545/484 KB -> 800×680/62 KB; salon 780×438/70 KB ->
  800×680/15 KB; gym 1920×1280/298 KB -> 800×680/37 KB.
  Hero (same café photo) capped 1432×2545/484 KB -> 900×1599/138 KB.
  Inlined image total ~1.34 MB -> ~252 KB; index.html 1.85 MB -> ~0.41 MB.
  Business imgs get width/height attrs (no layout shift), lazy + async.
- Business cards now enter once, then go fully static: scroll engine
  marks them done, clears transform/opacity, and never touches them
  again. No continuous centre-tilt on any device.
- Mobile/coarse pointers: gentler enter (54px rise, 8° rotateX, no
  rotateY, no opacity blending of the whole card), no grid perspective,
  flat transform-style, no translateZ layers, image height 300->260px,
  no hover zoom/glare, badge pulse off, smaller "01" backdrop.
- Cards: backdrop-filter removed everywhere, image filter removed,
  shadows/glow reduced, `contain:layout paint style`; mobile also
  `content-visibility:auto` with intrinsic size so off-screen cards
  skip rendering.
- Desktop keeps 3D enter + pointer tilt/glare (fine pointers only).

## Preserved
Saturday-plan demo, single bookings, consent modal, Ask-the-planner
BYOK chat (`data-agent-check` key/key-save/input/send), agent-manifest
link, runtime/actions/JSON unchanged, team footer, sample labelling,
no Muse/Jolly/Meta branding, reduced-motion respected.
