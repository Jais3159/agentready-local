# Validation — AgentReady Local (final)

Date: 25 Dec 2026. Live site: https://jais3159.github.io/agentready-local/
Repo: https://github.com/Jais3159/agentready-local

## Spec sources
- Official repo: https://github.com/cognizant-ai-labs/agentic-web
- Conformance guide: `conformance/README.md` (`conformance/check_site.mjs` — judges run the same script; Stage 1 pass/fail)
- Devpost: https://cognizant-agenticweb.devpost.com/

## Final audit (this copy)
- Demo flows driven in jsdom: Saturday plan → clash (5:00 PM full) + ₹1,800/₹2,000 budget → "Allow all 3 bookings?" → Allow → 3 IDs; Cancel → nothing booked; single café/salon/gym presets; typed plan request routes to multi-agent flow; typed single request works.
- Planner BYOK: `data-agent-check` marks present (key / key-save / input / send), manifest link present, runtime loads manifest+network, consent `confirm()` before irreversible tools, send button disabled while working, provider errors surfaced.
- Consistency fixed in final: beard trim ₹149 everywhere; facial ₹799, brunch ₹499, birthday ₹999, personal training ₹6,999 added to data + actions; file cards now name real files (`agentready_local.network.json`, `site-actions.js`, `website_create_booking`); capability chips show real actions (`check_availability` / `create_booking` / `cancel_booking`); business names plain everywhere (sample labelled in UI + data note); hours/ratings/areas in `data/businesses.json` match cards.
- Site actions hardened: consent required for create **and** cancel; unknown service refused with known list; double-booking same slot refused.
- Page basics: meta description + Open Graph/Twitter + theme-color, inline SVG favicon, alt text on all images, labels on planner fields, `aria-live` chat/planner logs, consent dialog `role=dialog aria-modal`, focus-visible outlines, 44px buttons, mobile single-column, reduced-motion respected, `404.html` + `robots.txt` added.
- JSON valid (manifest/network/links/businesses); `node --check` runtime, actions, inline scripts; no Muse/Jolly/Meta branding in site files.

## Manual conformance audit (from Step 4, still valid)
M1/M3/M5/L1/N1–N12/F1 pass by inspection; M2 CORS `*` verified live on GitHub Pages; P1/P3/P4 fixed by `runtime.js` BYOK chat + consent; P5 no partners; P6 key only to chosen provider.

## Still to do before submitting (honest gaps)
1. Run official checker: `node conformance/check_site.mjs https://jais3159.github.io/agentready-local/` (Node 22+, Chrome; optional Otari key for the real-model check). Not run in this environment — no headless browser available here.
2. One real-key planner test end-to-end.
3. Phone eyeball of final live page + Devpost screenshots from a real browser (see `SCREENSHOTS.md`).
4. Demo video <2 min, human-narrated, public on YouTube (target 9 Jan 2027).
5. Keep site live until 18 Jan 2027.
