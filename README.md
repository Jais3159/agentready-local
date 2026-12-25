# AgentReady Local

Local shops, ready for AI assistants — websites whose built-in agents other AI agents can ask, book, and plan with directly.

Built for the Open Agentic Web Challenge (Devpost). Deadline: 11 Jan 2027.
Team: Jashan Kumar, Mannat Verma, Mannatpreet Kaur — Chitkara University.

## Hero demo
One request a normal website cannot handle:

> "Plan my Saturday — haircut around 5, veg dinner for 4 at 8 within Rs 2,000, gym trial Sunday morning; if anything is full, adjust the other timings."

The planner agent talks to the salon, restaurant and gym agents, they solve the timing clash together (the 5 PM haircut slot is full, so it moves to 5:45 PM), ask for consent, and return all three booking IDs.

## Files
- `index.html` — the human-facing sample website (approved design)
- `agent-manifest.json` — public index of the agent network (name, front agent, network file)
- `agentready_local.network.json` — the agent network as data: planner + salon, restaurant, gym agents
- `links.json` — peer-network link map (empty: no peer sites yet)
- `site-actions.js` — grounded actions the agents can call: check availability, create booking (consent required), cancel booking
- `data/businesses.json` — sample demo businesses, services, prices and slots
- `runtime.js` — browser runtime: loads the manifest/network, runs the planner agent with the visitor's own LLM key, executes site actions after consent

## Notes
- All businesses, prices and slots are sample demo data.
- Visitors bring their own LLM key (BYOK); no key is stored in this repo.
- Step 3 (done in this copy): Saturday-plan hero demo live in index.html — planner + salon/café/gym agents, 5 PM clash solved to 5:45 PM, dinner Rs 1,800 within Rs 2,000 budget, consent modal, 3 booking IDs. Single-booking presets still work.
- Step 4: browser runtime (runtime.js) with bring-your-own-key chat added; manifest/network aligned to the official conformance criteria. See VALIDATION.md.
- Next steps: upload this copy to GitHub Pages, run the organisers' conformance checker (conformance/check_site.mjs), record the demo video.

## Step 4b
3D scroll-driven UI upgrade (parallax hero, tilt cards, scroll reveals, styled planner panel). See CHANGES.md.

## UI v6 minimal
Clean minimal redesign per team feedback: warm off-white, deep emerald accent, simple cards, subtle fade-up only. See CHANGES.md.
