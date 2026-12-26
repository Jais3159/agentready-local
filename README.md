# AgentReady Local

**Local shops, ready for AI agents.** Every café, salon and gym gets a website
with a small AI agent living inside it. Humans browse it like any normal page —
and a customer's AI agent can talk to the shop's agent directly to check slots
and make bookings, after human consent. No forms, no phone calls, no waiting.

- **Live site:** https://jais3159.github.io/agentready-local/
- **Repo:** https://github.com/Jais3159/agentready-local
- **Built for:** Open Agentic Web Challenge (Devpost) — submission deadline 11 Jan 2027, 9:30 PM IST
- **Team:** Jashan Kumar, Mannat Verma, Mannatpreet Kaur, Divyansh Jindal — Chitkara University
- **Licence:** MIT (see `LICENSE`)

> All businesses, prices, slots and booking IDs are sample demo data. Nothing
> here makes a real booking or payment.

## Hero demo (the one request a normal website can't handle)

> "Plan my Saturday — haircut around 5, veg dinner for 4 at 8 within ₹2,000,
> gym trial Sunday morning; if anything is full, adjust the other timings."

The planner agent talks to the salon, café and gym agents. The 5:00 PM haircut
slot is full, so they move it to 5:45–6:30 PM (₹399), keep veg dinner for 4 at
8:00 PM (Table 6, est. ₹1,800 — ₹200 under budget), book the free gym trial
Sunday 8:00 AM, ask for **one consent for all three**, and return three booking
IDs (`ARL-SALON-…`, `ARL-CAFE-…`, `ARL-GYM-…`). Single-booking presets and
typed requests also work; cancelling the consent books nothing.

## Try the real planner (bring your own key)

The "Ask the planner" section runs the published agent network in your browser:

1. Open **AI model settings** on the live site.
2. Provider URL defaults to Otari (`https://api.otari.ai/api/v1`); any
   OpenAI-compatible endpoint works. Model defaults to `alibaba/qwen3.8-flash`.
3. Paste **your own** LLM API key and press **Save and start**. The key stays
   in this tab's session storage and is sent only to the provider you chose —
   never to this site, never stored in this repo.
4. Message the planner. Irreversible actions (create/cancel booking) always ask
   you first.

Judges: use your own key exactly as above. No key is needed for the scripted
Saturday-plan demo.

## Architecture

| File | What it is |
|---|---|
| `index.html` | Human-facing site: sample businesses, Saturday-plan demo, BYOK planner chat. Minimal design, mobile-first. |
| `agent-manifest.json` | Public index other agents discover: network name, front agent (`local_planner`), network file, grounded actions, BYOK router. Linked via `<link rel="agent-manifest">`. |
| `agentready_local.network.json` | The agent network as data: planner + salon/café/gym agents, instructions, tools. |
| `site-actions.js` | Grounded actions agents may call: `website_check_availability`, `website_create_booking`, `website_cancel_booking`. Create/cancel require `consent: true`; unknown services and double-booked slots are refused. |
| `runtime.js` | Team-written browser runtime: loads manifest + network, runs the front agent with the visitor's key, hands off to shop agents, executes tools, confirms before irreversible actions. |
| `links.json` | Peer-network link map (closed peer policy; no peer sites yet). |
| `data/businesses.json` | Sample businesses, services, prices, hours, ratings, slots — kept consistent with the page and `site-actions.js`. |
| `404.html`, `robots.txt` | Friendly not-found page; crawler basics. |

## Run locally

Any static server works (ES modules + fetch need http, not `file://`):

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

## Validation

See `VALIDATION.md`. Manual audit against the organisers' conformance criteria
is done; the official checker still needs one run against the live URL with a
real key before submitting:

```bash
node conformance/check_site.mjs https://jais3159.github.io/agentready-local/
```

Site must stay live until 18 Jan 2027 (judging).
