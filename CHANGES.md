# Step 4i — Exact user-chosen emojis

User asked to use these exact emojis: ☕️ ✂️ 🏋️‍♂️ 🕰️ 🕸️ 🧠 ⚡️ 🪪
(emoji presentation selectors preserved as given, e.g. ☕️ = U+2615 U+FE0F,
🏋️‍♂️ = U+1F3CB U+FE0F U+200D U+2642 U+FE0F).

## Mapping
- ☕️ café — demo business selector, chat shop avatar, Saturday-plan confirmation row
- ✂️ salon — demo business selector, chat shop avatar, plan confirmation row
- 🏋️‍♂️ gym — demo business selector, chat shop avatar, plan confirmation row
- 🕰️ time/hours — opening-hours meta on all 3 business cards
- 🕸️ network/web — `agent-network.json` file card
- 🧠 planner/AI — planner chat avatar during Saturday plan + "Ask the planner" eyebrow
- ⚡️ runtime/actions — `actions.json` and `runtime.js` file cards
- 🪪 manifest/identity — `agent-manifest.json` file card

Emojis sit in soft tinted minimal tiles (`.emo`, consistent 20/28/38/46px sizes,
Apple Color Emoji first in font stack so iOS renders its native style).
Other small icons (pin, star, person, chat, check, gear, shield, swap, reset, logo)
remain clean SVG. Minimal design, smooth scrolling, demo/planner/consent unchanged.

## Tests
- JSON valid: manifest, network, links, businesses.
- `node --check`: runtime.js, site-actions.js, both inline scripts.
- jsdom drive: selector emojis ☕️/✂️/🏋️‍♂️, hours 🕰️×3, file cards 🪪/🕸️/⚡️/⚡️,
  salon/gym avatar switching ✂️/🏋️‍♂️, planner avatar 🧠 during plan,
  plan preset → clash ("5:00 PM is full") + ₹1,800 budget → "Allow all 3 bookings?"
  consent → Allow → "Saturday plan confirmed" with ARL-SALON/CAFE/GYM IDs and
  ✂️/☕️/🏋️‍♂️ plan rows. Planner marks key/key-save/input/send + manifest link present.
- Branding grep clean (data URIs stripped).
- Caveat: no headless browser here; phone visual not screenshot-verified.

Upload `index.html` + `CHANGES.md` to `Jais3159/agentready-local`, then open
https://jais3159.github.io/agentready-local/?v=8 to bypass cache.
