# UI v7 — iOS-style icons (minimal UI approved, emoji fix)

Teammate feedback: minimal UI approved ("haan ab theek hai"); only fix
was emojis — "jo emojis hai na voh theek kr, ios vale use krle"
(fix the emojis, use iOS ones).

Parent: upload `index.html` + `CHANGES.md` to
`Jais3159/agentready-local`, then open
`https://jais3159.github.io/agentready-local/?v=7` to bypass cache
and send that link to the team.

## What changed (index.html only)
- Every emoji replaced with a clean inline-SVG icon in a rounded
  squircle tile with an iOS-app-icon-style gradient and white glyph
  (SF-Symbols-like line icons drawn by hand — no Apple emoji assets
  hotlinked or copied, so it looks identical on Android/Windows too).
- Café = orange coffee cup, Salon = pink scissors, Gym = green
  dumbbell, Planner = indigo sparkles, You = blue person.
- Business meta: indigo clock, red location pin, amber star tiles.
- Demo: segmented Café/Salon/Gym buttons, chat avatars, swap icon,
  reset icon, plan/consent rows, and confirmation cards all use the
  same tile system (consistent 20/28/38/46px sizes, aligned).
- Planner settings gets a grey gear tile; tech file cards get
  ID-card / network / bolt / chip tiles; consent shield and hero
  chat/check marks are squircle tiles too.
- Remaining non-ASCII is only typography: — · é ₹ → ↔ … “ ” –
  (zero emoji characters left in the file).

## Preserved
Minimal design, Saturday-plan demo (5 PM clash → 5:45 PM,
₹1,800/₹2,000 budget, "Allow all 3 bookings?" consent, 3 booking
IDs), single bookings, cancel path, Ask-the-planner BYOK chat with
`data-agent-check` key/key-save/input/send, agent-manifest link,
runtime.js / site-actions.js / all JSON unchanged (diff vs step4g:
only `index.html` + this file), team footer, sample labelling,
no Muse/Jolly/Meta branding, smooth scrolling untouched.

## Tests
- JSON valid: manifest, network, links, businesses.
- `node --check`: runtime.js, site-actions.js, both inline scripts.
- jsdom drive (16/16 PASS): planner marks + manifest present, 22
  icon tiles, café→planner→salon avatar tiles switch correctly,
  plan preset → clash + budget → consent (tiles in rows) → Allow →
  "Saturday plan confirmed" with ARL-SALON/CAFE/GYM IDs + check
  tile; single salon preset → consent → Cancel → nothing booked.
- Emoji scan: zero emoji-range characters; branding grep clean.
- Caveat: no headless browser here, so phone visual not
  screenshot-verified — eyeball after upload with `?v=7`.
