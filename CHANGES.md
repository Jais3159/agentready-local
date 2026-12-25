# Step 4k — Fix duplicate emoji

User spotted the last two tech file cards had the same emoji (⚡️ on both
`actions.json` and `runtime.js`).

Fix (index.html only):
- `actions.json` keeps ⚡️ (callable actions)
- `runtime.js` now ▶️ (play/run) with a soft green tint tile (`ic-run`)
- EMOJI map gains `run:"▶️"` for consistency

File-card emojis now all distinct:
🪪 agent-manifest.json · 🕸️ agent-network.json · ⚡️ actions.json · ▶️ runtime.js

Checked other groups: demo selector ☕️/✂️/🏋️‍♂️ distinct; business-card meta
clock/pin/star SVG tiles unchanged (repeated across cards by design, as
approved); planner 🧠 unchanged. Minimal design, Saturday demo, consent,
BYOK planner marks and manifest link preserved. No branding.

Tests: JSON valid (4 files); node --check runtime/actions/inline scripts;
jsdom drive — file cards distinct, plan preset → clash + ₹1,800 budget →
consent → Allow → "Saturday plan confirmed" with ARL-SALON/CAFE/GYM IDs;
planner marks + manifest present. Not pushed — parent to upload
index.html + CHANGES.md, suggest ?v=10 cache-bypass link.
