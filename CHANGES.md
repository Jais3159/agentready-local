# Step 4j — Keep business-card meta icons

User screenshot of the business cards with "dont change these": the meta-row
icons stay exactly as the step4h SVG tiles.

## Change (vs step4i)
- Business-card meta rows (all 3 cards) reverted to step4h SVG tiles:
  indigo clock (`ic-clock`, #i-clock) for hours, red pin (`ic-pin`, #i-pin)
  for location, amber star (`ic-star`, #i-star) for rating.
  (Pin/star were already SVG in step4i; only the 🕰️ hours emoji was reverted.)
- 🕰️ removed entirely (was only used in the meta row + EMOJI map).
- User's exact emojis kept everywhere else: ☕️ café, ✂️ salon, 🏋️‍♂️ gym
  (demo selector, chat avatars, Saturday-plan rows), 🧠 planner,
  🕸️ network file card, ⚡️ actions/runtime file cards, 🪪 manifest file card.
- Minimal design, demo/planner/consent, manifest link unchanged.
  Diff vs step4i: only `index.html` + `CHANGES.md`.

## Tests
- JSON valid: manifest, network, links, businesses.
- `node --check`: runtime.js, site-actions.js, both inline scripts.
- jsdom 21/21 PASS: 3 biz-meta rows with clock/pin/star SVG tiles ×3 each,
  no 🕰️ anywhere, selector/file/planner emojis present, planner marks
  key/key-save/input/send + manifest link, plan preset → clash
  ("5:00 PM is full") + ₹1,800 budget → "Allow all 3 bookings?" consent →
  Allow → "Saturday plan confirmed" with ARL-SALON/CAFE/GYM IDs.
- Branding grep clean (data URIs stripped).
- Caveat: no headless browser here; phone visual not screenshot-verified.

Upload `index.html` + `CHANGES.md` to `Jais3159/agentready-local`, then open
https://jais3159.github.io/agentready-local/?v=9 to bypass cache.
