# Step 4c — UI v2: obvious mobile scroll-driven 3D

User feedback on v1 (Step 4b): "nothing changed it is still same." Correct on
a phone: v1 tilt was mouse-only and parallax was a few pixels. v2 makes
scroll position itself drive large transforms, so every swipe visibly moves
the scene. Visual-only; all functionality preserved.

## What changed (index.html only)
- Hero scene transforms over the first viewport of scrolling (`--hp`
  progress): photo scales/rotates in 3D, headline slides opposite and fades,
  floating agent cards fly apart in opposite directions with rotation/scale.
- Animated "Scroll — watch it move" cue in the hero.
- Business/step/file cards: rotateY +/-36deg + rotateX 17deg + rise 110px +
  scale .8 to 1 as they enter, staggered, then keep a slight continuous 3D
  tilt based on position in the viewport while scrolling. Works on touch.
- Section headings slide/rotate/scale in from alternating sides.
- Demo: panel and chat scale/rotate in; chat is sticky on mobile too (with
  scroll room so it visibly pins), bubbles pop in with 3D depth.
- Gold strip is now a scroll-tied marquee (moves as you scroll, duplicated
  content for a seamless wrap), tilted -1.1deg.
- Cache-bust markers: meta agentready-ui-version=3d-v2-2026-12-25 + HTML
  comment. If the live page still looks old after upload, hard-refresh /
  reopen — GitHub Pages + phone cache.
- Performance: transform/opacity only, rAF-throttled, off-screen elements
  skipped, no external libraries, overflow-x clipped.
  prefers-reduced-motion disables the v2 engine and transforms.
  No-JS stays fully visible (transforms only under html.js-3d-v2).

## Unchanged
Saturday-plan demo, single bookings, consent modal, Ask-the-planner BYOK
chat (data-agent-check key/key-save/input/send), agent-manifest link,
runtime.js, site-actions.js, all JSON. Team footer and sample labelling
preserved. No third-party branding.

## Tests
- JSON valid (manifest, network, links, businesses); node --check
  runtime.js, site-actions.js, all 3 inline scripts.
- jsdom drive: js-3d-v2 active, scroll cue present, strip duplicated
  (33 items), simulated scroll set --hp/--strip-x and card transforms;
  plan preset, clash ("5:00 PM is full") + budget (Rs 1,800 / Rs 200 under),
  "Allow all 3 bookings?" consent, Allow, "Saturday plan confirmed" with
  ARL-SALON/CAFE/GYM booking IDs; planner marks + manifest link present.
- Branding grep clean.
- Caveat: no headless browser here, so phone visual/overflow not
  screenshot-verified — eyeball live page on phone after upload, scrolling
  slowly through hero, cards, demo.
