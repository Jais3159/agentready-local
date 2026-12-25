# UI v3 smooth — performance pass

Same dark immersive design; scroll lag reduced.

## Audit findings
- Two scroll engines (v1 + v2) both ran per frame; v2 called
  getBoundingClientRect() on every animated element every frame.
- backdrop-filter blur (10–20px) on nav, cards, demo, chat, planner, modal.
- Fixed orbs with blur(70px), fixed grid/noise layers with mix-blend-mode.
- Very large layered box-shadows (--shadow 90px blur) on many panels.
- will-change:transform on many always-present elements.
- Inlined images without lazy/async decoding hints.

## Optimisations
- One scroll engine: passive listener + single rAF; element geometry cached
  on load/resize (debounced), zero layout reads during scroll.
- IntersectionObserver gates work: only near-viewport elements transform;
  off-screen sections get animation-play-state:paused; will-change only on
  active elements.
- Mobile (<=860px): backdrop-filter removed, panels use near-opaque
  gradients (same look), orbs smaller with blur 22px, shadows reduced,
  image filters off.
- Desktop: orb blur 70px -> 34px, smaller orbs, noise blend removed,
  --shadow reduced, fixed layers GPU-composited + contain:strict.
- content-visibility:auto on tech/planner/footer.
- Images: decoding=async, below-hero loading=lazy.
- Tilt: rect cached on pointerenter, no layout reads on pointermove.
- Preserved: Saturday demo, consent, planner BYOK marks, manifest link,
  reduced-motion, no branding.

Upload index.html + CHANGES.md, open ?v=4 to bypass cache.
