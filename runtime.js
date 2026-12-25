// AgentReady Local browser runtime (team-written, open source).
// Loads agent-manifest.json + the published network, runs the front agent
// in the visitor's browser with the visitor's own LLM key (BYOK), offers
// the network's site actions as tools, and asks the visitor before any
// irreversible action (create/cancel booking).
import * as actions from "./site-actions.js";

const $ = (id) => document.getElementById(id);
const logEl = $("agentLog"), statusEl = $("agentStatus");
let manifest = null, network = null, agents = {};

function say(who, text) {
  const d = document.createElement("div");
  d.className = "agent-msg";
  const b = document.createElement("strong"); b.textContent = who + ": ";
  d.append(b, document.createTextNode(text));
  logEl.appendChild(d); logEl.scrollTop = logEl.scrollHeight;
}
function status(t) { statusEl.textContent = t; }

async function loadNetwork() {
  if (network) return;
  manifest = await (await fetch("./agent-manifest.json")).json();
  const entry = manifest.networks[0];
  network = await (await fetch(entry.hocon)).json();
  for (const t of network.tools) if (t.instructions) agents[t.name] = t;
  status("Agent network loaded: " + Object.keys(agents).join(", ") +
         ". Add your own LLM key to chat with the planner agent.");
}
loadNetwork().catch((e) => status("Could not load agent network: " + e.message));

$("agentKeySave").addEventListener("click", () => {
  sessionStorage.setItem("agentready_key", $("agentKey").value.trim());
  status($("agentKey").value.trim()
    ? "Key saved for this tab only. Ask the planner agent below."
    : "No key entered yet.");
});

const TOOL_DEFS = {
  website_check_availability: {
    description: "Check a shop's services, prices and slots. Read-only.",
    parameters: { type: "object", properties: {
      business_id: { type: "string", enum: ["salon", "restaurant", "gym"] } },
      required: ["business_id"] } },
  website_create_booking: {
    description: "Create a booking. Irreversible: the visitor is asked first.",
    parameters: { type: "object", properties: {
      business_id: { type: "string", enum: ["salon", "restaurant", "gym"] },
      service: { type: "string" }, day: { type: "string" }, time: { type: "string" } },
      required: ["business_id", "service", "day", "time"] } },
  website_cancel_booking: {
    description: "Cancel a booking by ID. Irreversible: the visitor is asked first.",
    parameters: { type: "object", properties: {
      booking_id: { type: "string" } }, required: ["booking_id"] } },
};
const IRREVERSIBLE = new Set(["website_create_booking", "website_cancel_booking"]);

function toolsFor(agent) {
  return (agent.tools || []).map((name) => {
    if (agents[name]) return { type: "function", function: {
      name, description: agents[name].function.description,
      parameters: agents[name].function.parameters } };
    return { type: "function", function: { name, ...TOOL_DEFS[name] } };
  });
}

async function runTool(name, args) {
  if (IRREVERSIBLE.has(name)) {
    const ok = window.confirm(
      "Allow this booking action?\n" + name + "\n" + JSON.stringify(args, null, 2));
    if (!ok) return { error: "Visitor declined. Nothing was booked or cancelled." };
    args = { ...args, consent: true };
  }
  return actions[name](args);
}

async function chat() {
  const input = $("agentInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  say("You", text);
  try {
    await loadNetwork();
    const key = $("agentKey").value.trim() ||
      sessionStorage.getItem("agentready_key") || "";
    if (!key) { say("Planner", "Please add your own LLM key in AI model settings first (bring your own key — judges and visitors use theirs)."); return; }
    const base = $("agentProvider").value.replace(/\/$/, "");
    const model = $("agentModel").value.trim() || network.llm_config.model_name;
    let agent = agents[manifest.networks[0].front_man];
    const messages = [
      { role: "system", content: agent.instructions },
      { role: "user", content: text }];
    status("Planner agent is working…");
    for (let step = 0; step < (network.max_steps || 12); step++) {
      const res = await fetch(base + "/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json",
                   Authorization: "Bearer " + key },
        body: JSON.stringify({ model, messages, tools: toolsFor(agent) }) });
      if (!res.ok) throw new Error("Model provider answered " + res.status);
      const data = await res.json();
      const msg = data.choices && data.choices[0] && data.choices[0].message;
      if (!msg) throw new Error("Model provider returned no message");
      messages.push(msg);
      if (!msg.tool_calls || !msg.tool_calls.length) {
        say(agent.name, msg.content || "(no reply)"); status("Done."); return;
      }
      for (const call of msg.tool_calls) {
        const name = call.function.name;
        let args = {};
        try { args = JSON.parse(call.function.arguments || "{}"); } catch {}
        let result;
        if (agents[name]) {           // hand off to a shop agent
          agent = agents[name];
          messages[0] = { role: "system", content: agent.instructions };
          result = { handed_off_to: name, request: args.request || text };
          say("Planner", "Asking " + name + "…");
        } else {
          result = await runTool(name, args);
          say(name, JSON.stringify(result));
        }
        messages.push({ role: "tool", tool_call_id: call.id,
                        content: JSON.stringify(result) });
      }
    }
    say(agent.name, "Stopped after the maximum number of steps.");
    status("Done.");
  } catch (e) {
    say("Planner", "Sorry, that failed: " + e.message);
    status("Error: " + e.message);
  }
}
$("agentSend").addEventListener("click", async () => { const b = $("agentSend"); if (b.disabled) return; b.disabled = true; try { await chat(); } finally { b.disabled = false; } });
$("agentInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); chat(); }
});
