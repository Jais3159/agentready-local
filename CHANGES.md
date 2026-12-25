# UI v3 — Unreal dark immersive redesign (Step 4d)

Team feedback: previous UI looked almost the same; wanted eye-catching, unreal.
Full visual redesign, not an animation tweak. Functionality unchanged.

## What changed (index.html visual layer only)
- Dark immersive scene: near-black emerald, glowing gold/emerald orbs,
  fixed grid + noise, glass panels, neon accents. Dark is the design.
- Hero full-screen scene: huge type (up to 7.6rem, outline + gradient
  italic lines), giant outlined AGENTREADY backdrop drifting on scroll,
  layered 3D photo rotating on scroll, floating glass cards flying apart.
- Tilted gold marquee tied to scroll; giant outlined scene numbers
  01/02/03; huge left-aligned headlines; staggered card offsets.
- Business cards large image-led, dark glass, glow borders, neon badges.
- Demo dark glass command centre, neon bubbles, ticket-style booking
  confirmation, dark consent modal. Planner dark glass to match.
- Cache-bust: meta unreal-v3-2026-12-25; open live site with ?v=3.

## Preserved
Saturday demo, single bookings, consent, BYOK planner
(data-agent-check key/key-save/input/send), manifest link,
runtime/actions/JSON unchanged, team footer, sample labels, no branding.
Reduced-motion respected; transform/opacity only; overflow-x clipped.

## Tests
JSON valid; node --check runtime/actions/all inline scripts;
jsdom: plan -> clash + ₹1,800 budget -> Allow all 3 -> Saturday plan
confirmed with 3 ARL IDs; single café -> consent -> confirmed;
planner marks + manifest present; branding grep clean.
Caveat: no headless browser here; eyeball phone after upload (?v=3).
