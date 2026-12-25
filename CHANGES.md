# UI v6 minimal — clean redesign per team feedback

Teammate feedback: "ui hi like minimal krde" (make the UI minimal).
Full visual redesign of `index.html` only; all functionality preserved.
Parent: upload `index.html` + `CHANGES.md` (+ `README.md`) to
`Jais3159/agentready-local`, then open
`https://jais3159.github.io/agentready-local/?v=6` to bypass cache.

## Design
- Clean minimal premium (Apple/Linear/Stripe style): warm off-white
  background (#faf9f6), white cards, lots of whitespace, one accent
  (deep emerald #0b6b4a), gold only as a tiny avatar accent.
- Removed: dark theme, glowing orbs, neon, marquee strip, giant outline
  backdrop words, scroll-progress bar, floating hero cards, scroll cue,
  parallax/tilt scroll engine, Playfair display type.
- Typography: Inter/system sans, medium headlines
  (hero clamp 2.4–3.6rem), clear hierarchy, thin #e4e7e1 borders,
  soft subtle shadows, 20px card radius.
- Hero: simple headline, subtext, two buttons, quiet stats row, and one
  clean visual card (café photo + two-line agent exchange) — no floating
  elements.
- Business cards: clean image top, category + "agent online" pills,
  name, hours/location/rating, simple price list, capability chips,
  full-width Talk to Agent button.
- Demo: clean white chat panel, simple bubbles (emerald = customer side,
  white bordered = shop side), centred system notes, simple consent
  modal, plain confirmation card with mono booking IDs.
- Planner: wrapped in a clean card with structured labelled fields
  (provider/model/key), styled log, textarea and buttons.
- Motion: single subtle fade-up per block via IntersectionObserver,
  then fully static. No scroll-driven transforms. Reduced-motion and
  no-JS both show everything. Mobile single-column, no overflow
  (overflow-x clipped, grids collapse ≤900px).

## Preserved
Saturday-plan demo (5 PM clash → 5:45 PM, ₹1,800/₹2,000 budget,
"Allow all 3 bookings?" consent, 3 booking IDs), single bookings,
cancel path, Ask-the-planner BYOK chat with `data-agent-check`
key/key-save/input/send, agent-manifest link, runtime.js /
site-actions.js / all JSON unchanged, team footer, sample labelling,
no Muse/Jolly/Meta branding.

## Tests
- JSON valid: manifest, network, links, businesses.
- `node --check`: runtime.js, site-actions.js, both inline scripts.
- jsdom drive: plan preset → clash ("5:00 PM is full") + budget
  (₹1,800, ₹200 under) → consent → Allow → "Saturday plan confirmed"
  with ARL-SALON/CAFE/GYM IDs; single café preset → consent →
  "Booking confirmed"; typed salon request → Cancel → nothing booked;
  planner marks + manifest link present.
- Branding grep clean (data URIs stripped).
- Caveat: no headless browser in this VM, so phone visual not
  screenshot-verified — eyeball after upload with `?v=6`.
