# Step 4b — 3D scroll-driven UI upgrade

Team feedback: make it realistic 3D, moving while scrolling. Visual-only upgrade on top of Step 4; all functionality preserved.

## What changed (index.html only)
- Scroll progress bar (gold) + nav shrinks/shadows on scroll.
- Parallax depth: hero photo, floating glass agent cards and hero text move at different speeds; ambient gold/emerald orbs drift behind sections.
- Scroll reveals: sections/cards rise with a 3D rotateX as they enter view (IntersectionObserver, staggered; safety timeout so content never stays hidden; no-JS stays visible).
- 3D tilt cards: business, step, file cards and hero visual tilt toward the mouse with a moving glare highlight and layered translateZ depth (image/body/button at different depths). Fine-pointer only — touch devices unaffected.
- Demo depth: chat panel sits at a slight 3D angle and straightens on hover/focus; sticky on desktop while controls scroll; deeper realistic shadows on panels, bubbles, confirmation card and consent modal.
- Planner section styled as a glass panel (was plain unstyled HTML) with proper inputs/buttons.
- Gold strip slightly rotated; tech panel tilted in 3D.
- Performance: transform/opacity/translate only, rAF-throttled scroll handler, no external libraries. `prefers-reduced-motion` disables parallax/reveals/tilt. Overflow-x clipped; mobile layouts retained.

## Unchanged
Saturday-plan demo, single bookings, consent modal, Ask-the-planner BYOK chat (`data-agent-check` marks), agent-manifest link, runtime.js, site-actions.js, all JSON. Team footer and sample labelling preserved. No third-party branding.

## Tests
- JSON valid (manifest, network, links, businesses); `node --check` runtime, actions, both inline scripts.
- jsdom drive: plan preset → clash/budget text → "Allow all 3 bookings?" consent → Allow → "Saturday plan confirmed" with ARL-SALON/CAFE/GYM IDs; single café booking → consent → confirmed ID; planner marks key/key-save/input/send present; manifest link present; all 24 reveal targets revealed.
- Branding grep clean.
- Caveat: no headless browser in this environment, so phone visual/overflow not screenshot-verified — eyeball live page on phone after upload.
