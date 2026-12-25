# Step 4l — Business meta emojis

User asked for the old emoji style on the business cards instead of the
SVG icon tiles ("i want the old emoji here not these one").

Change (index.html only):
- Business-card meta rows on all 3 cards now use plain emojis in soft
  tinted tiles: 🕰️ opening hours, 📍 location, ⭐ rating
  (replacing the indigo clock / red pin / amber star SVG tiles)
- Added soft tint classes `ic-hours`, `ic-location`, `ic-rating`;
  existing `.emo.xs` sizing keeps alignment consistent

Kept unchanged: ☕️ café · ✂️ salon · 🏋️‍♂️ gym · 🧠 planner ·
🕸️ network · ⚡️ actions · 🪪 manifest · ▶️ runtime (all distinct),
minimal design, Saturday-plan demo, consent flow, BYOK planner
`data-agent-check` marks, agent-manifest link. No branding.

Tests: see parent report. Not pushed — parent to upload
index.html + CHANGES.md, suggest a fresh ?v= cache-bypass link.
