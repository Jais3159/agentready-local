# Step 4 — Spec validation (AgentReady Local)

Date: 25 Dec 2026. Live site audited: https://jais3159.github.io/agentready-local/
Repo: https://github.com/Jais3159/agentready-local

## Spec sources
- Official repo: https://github.com/cognizant-ai-labs/agentic-web
- Conformance guide: https://github.com/cognizant-ai-labs/agentic-web/blob/main/conformance/README.md
  (`conformance/check_site.mjs` — judges run the same script; Stage 1 pass/fail)
- Quickstart: https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/quickstart.md
- Spec: https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md
- Devpost: https://cognizant-agenticweb.devpost.com/

## Checker run
NOT run in this environment: the cloned official repo failed an execution-risk
check here, so its code (including `check_site.mjs`) was read as text only, not
executed. Manual audit below follows the checker's published criteria table
(S1–P6). Run before submitting, from a clone of the official repo:
`node conformance/check_site.mjs https://jais3159.github.io/agentready-local/`
(Node 22+, Chrome; optional `CONFORMANCE_OTARI_API_KEY=<key>` for the one real
model request.)

## Manual audit (Step 3 site → Step 4 fixes)
| Check | Requirement | Status | Evidence |
|---|---|---|---|
| S1 site.url | URL leads to agent-manifest.json | PASS (expected) | Manifest at site root; Step 4 also adds `<link rel="agent-manifest">` |
| S2 site.https | HTTPS | PASS | GitHub Pages https |
| M1 manifest.read | JSON object | PASS | Validated with json.tool |
| M2 manifest.cors | CORS `*` | PASS (verified live) | `curl -H "Origin: https://caller.example"` on live manifest returned `Access-Control-Allow-Origin: *` (GitHub Pages) |
| M3 manifest.networks | name/front_man/hocon | PASS | agentready_local / local_planner / ./agentready_local.network.json |
| M4 manifest.router | Model path / BYOK | FIXED | Was byok_router only (OpenAI); now base_url + byok_router = https://api.otari.ai/api/v1, mock:false |
| M5 peer_policy | Peer policy present | PASS | allowed_peers: [] + peer_policy closed |
| L1 links.read | links.json readable | PASS | Valid JSON, empty networks |
| N1/N2 network read+CORS | Network file public, CORS | PASS (expected) | Same GitHub Pages CORS as manifest |
| N3 network.parse | JSON/HOCON object | PASS | Validated |
| N4 data_only | No substitutions/local paths | PASS | None present |
| N5 network.agents | ≥1 agent, unique names (2+ for §6) | PASS | 4 agents: planner + salon/restaurant/gym |
| N6 front_agent | front_man is an agent | PASS | local_planner |
| N7 network.model | Instructions present | PASS | All 4 agents |
| N8 references | Every tool resolves | PASS | Sub-agents + website_* site actions declared in manifest |
| N9 peers | Partner URLs | PASS | No partners |
| N10 grounded | Grounded capability | PASS | Site actions named by agents + manifest agentTools (names fixed to bare form: check_availability etc., runtime exposes website_*) |
| N11 private_context | sly_data named fields | PASS | No sly_data |
| N12 coded_tools | Bundle if class tools | PASS | None |
| F1 files.secrets | No API keys in files | PASS | Grep clean; BYOK only |
| P1 page.runs | Page sends model request with published agent instructions, uses answer | **WAS FAIL → FIXED in Step 4** | Step 3 demo was scripted only. Step 4 adds runtime.js: loads manifest+network, BYOK settings panel, chat box, sends front-agent instructions + tools to provider, executes tool calls, hand-off to shop agents |
| P2 page.model | Real model accepts request | UNVERIFIED | Needs a real Otari/OpenAI key run (checker or manual) |
| P3 page.grounded | Agent calls offered capability | FIXED (expected) | Runtime offers website_* tools and executes them via site-actions.js |
| P4 page.asks | Irreversible actions ask first | FIXED | Manifest actions.effects marks create/cancel irreversible; runtime confirm() before running; site-actions also refuses without consent:true (unit-tested) |
| P5 page.partner | Ask before partner contact | PASS | No partners |
| P6 page.key | Key only to router | PASS (by design) | Key read from password field/sessionStorage, sent only as Authorization to chosen provider URL |

## Fixes made in Step 4
1. `runtime.js` (new, team-written): browser runtime + BYOK + tool execution + consent.
2. `index.html`: `<link rel="agent-manifest">`, "Ask the planner" section with
   AI model settings (provider/model/key), chat textarea + Send, all with
   `data-agent-check` marks (key/key-save/input/send) the checker looks for.
3. `agent-manifest.json`: Otari base_url+byok_router; agentTools bare names;
   actions.effects irreversible marks; network tag.
4. `agentready_local.network.json`: model aligned to Otari default
   `alibaba/qwen3.8-flash`.
5. README updated (Step 4).

## Tests run here
- JSON validated: manifest, network, links, businesses.
- `node --check`: runtime.js, site-actions.js.
- Site actions unit test: availability OK; booking without consent refused;
  booking with consent returns booking ID.
- Branding grep (Muse/Jolly/Meta AI): clean.
- Live manifest CORS header verified by curl.

## Remaining gaps / honest risks
1. Official `check_site.mjs` not yet run (see above) — must run after Step 4
   upload; page check needs Chrome + optionally a real key for P2.
2. Runtime is minimal (single front agent + hand-off switching instructions);
   a real model may need prompt tuning — test with a real Otari key.
3. Visual check of new assistant section on phone after upload.
4. Devpost still needs: built-with tags, screenshots, demo video, additional
   info, live URL field (Step 5/6).
5. Site must stay live until 18 Jan 2027 (GitHub Pages fine).
