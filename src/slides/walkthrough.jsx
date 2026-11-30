import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Ad from "../components/Ad.jsx";
import { Frame, Icon, Reveal, useSteps, ease } from "../components/ui.jsx";
import { COL, CAPTURE, LINE_ITEMS, HI_A, CHECKS, FIXED, useCheckerRun, statusColor, FixViz, ScanViz, HotAd, Note } from "./story.jsx";

/* ---------- product UI kit (scoped to the walkthrough) ---------- */
const UI = {
  surface: "#ffffff", canvas: "#f4f5f8", line: "#e7e9ef", text: "#14161f", sub: "#5d6377", faint: "#9298aa", accent: "#4f46e5",
};

function Lock({ small }) {
  return (
    <svg width={small ? 11 : 13} height={small ? 11 : 13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
  );
}
function Avatar({ ini, c, size = 24, ring = true }) {
  return <span style={{ width: size, height: size, borderRadius: "50%", background: c, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: size * 0.4, fontWeight: 700, boxShadow: ring ? "0 0 0 2px #fff" : "none", flex: "none" }}>{ini}</span>;
}
const TEAM = [["AR", COL.creative], ["MK", COL.placement], ["SV", COL.insights], ["PD", COL.people]];

/* Lets product screens move between walkthrough steps (provided by App). */
export const WalkNav = React.createContext(() => {});

/* The campaign workflow, shown as a horizontal stepper. [step name, primary action] */
const WSTEPS = [
  ["Brief", "Confirm setup"],
  ["Draft", "Pick concept A"],
  ["Check", "Accept fixes"],
  ["Edit", "Send for approval"],
  ["Approve", "Make versions"],
  ["Versions", "Start trafficking"],
  ["Traffic", "Watch delivery"],
  ["Live", "See results"],
  ["Learn", "Add to next brief"],
];
const GLOBAL_NAV = ["Campaigns", "Library", "Reports", "Settings"];

function Stepper({ active, nav }) {
  return (
    <div className="wstepper" style={{ display: "flex", alignItems: "flex-start", flex: 1, minWidth: 0, overflowX: "auto", scrollbarWidth: "none" }}>
      {WSTEPS.map(([name], j) => {
        const done = j < active, cur = j === active;
        return (
          <React.Fragment key={name}>
            <button onClick={() => nav(j)} title={`Go to ${name}`} style={{ border: 0, background: "none", padding: 0, cursor: "pointer", display: "grid", justifyItems: "center", gap: 3, flex: "none", minWidth: 42 }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 10.5, fontWeight: 700,
                background: done ? "#14804f" : cur ? UI.text : "#fff", color: done || cur ? "#fff" : UI.faint,
                boxShadow: done || cur ? "none" : `inset 0 0 0 1.5px ${UI.line}`, outline: cur ? `3px solid ${UI.text}22` : "none" }}>{done ? "✓" : j + 1}</span>
              <span style={{ fontSize: 10.5, fontWeight: cur ? 700 : 600, color: cur ? UI.text : done ? UI.sub : UI.faint, whiteSpace: "nowrap" }}>{name}</span>
            </button>
            {j < WSTEPS.length - 1 && <span style={{ flex: 1, minWidth: 4, height: 2, marginTop: 9, borderRadius: 1, background: j < active ? "#14804f" : UI.line }} />}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function AppShell({ active, children }) {
  const nav = React.useContext(WalkNav);
  const pct = Math.round((active / (WSTEPS.length - 1)) * 100);
  const [, action] = WSTEPS[active];
  const last = active === WSTEPS.length - 1;
  return (
    <div className="appwrap" style={{ height: "100%" }}>
      <div className="appshell" style={{ height: "100%", display: "grid", gridTemplateRows: "40px auto 1fr", borderRadius: 16, overflow: "hidden", background: UI.surface, boxShadow: `0 0 0 1px ${UI.line}, 0 20px 50px rgba(30,35,70,.12)`, fontSize: 13, color: UI.text }}>
        <div className="appbar2" style={{ display: "flex", alignItems: "center", gap: 14, padding: "0 14px", borderBottom: `1px solid ${UI.line}` }}>
          <span style={{ width: 20, height: 20, borderRadius: 6, background: "conic-gradient(from 200deg,#0e9f8e,#2f6fde,#6c5ce7,#d6418f,#e0533d,#e08a10,#0e9f8e)" }} />
          <b style={{ fontSize: 13 }}>Affinity Creative</b>
          <nav className="hide-m" style={{ display: "flex", gap: 2, marginLeft: 6 }}>
            {GLOBAL_NAV.map((n, j) => <span key={n} style={{ padding: "4px 10px", borderRadius: 7, fontSize: 12.5, fontWeight: 600, color: j === 0 ? UI.text : UI.faint, background: j === 0 ? UI.canvas : "transparent" }}>{n}</span>)}
          </nav>
          <span className="hide-m" style={{ marginLeft: "auto", padding: "4px 12px", borderRadius: 8, background: UI.canvas, color: UI.faint, fontSize: 12 }}>Search</span>
          <span className="hide-m" style={{ display: "flex" }}>{TEAM.map(([i, c], j) => <span key={i} style={{ marginLeft: j ? -6 : 0 }}><Avatar ini={i} c={c} size={22} /></span>)}</span>
        </div>
        <div className="campaignbar" style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 14px", borderBottom: `1px solid ${UI.line}`, background: "#fcfcfd" }}>
          <div style={{ display: "grid", gap: 1, flex: "none", minWidth: 120 }}>
            <b style={{ fontSize: 13 }}>Match-night combo</b>
            <span style={{ fontSize: 11, color: UI.faint }}>Bombay Bun Co. · EN, HI</span>
          </div>
          <Stepper active={active} nav={nav} />
          <div style={{ display: "grid", gap: 3, flex: "none", width: 78 }}>
            <span style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}><span style={{ color: UI.faint }}>Complete</span><b>{pct}%</b></span>
            <span style={{ height: 5, borderRadius: 3, background: UI.canvas, overflow: "hidden" }}><motion.span initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease }} style={{ display: "block", height: "100%", background: "#14804f" }} /></span>
          </div>
          <button onClick={() => !last && nav(active + 1)} style={{ flex: "none", border: 0, borderRadius: 9, padding: "8px 14px", background: UI.text, color: "#fff", fontWeight: 700, fontSize: 12.5, cursor: "pointer", whiteSpace: "nowrap" }}>{action}{last ? "" : " →"}</button>
        </div>
        <div style={{ minHeight: 0, overflow: "hidden", background: UI.canvas }}>{children}</div>
      </div>
    </div>
  );
}
const Panel = ({ title, right, children, style }) => (
  <div style={{ background: UI.surface, border: `1px solid ${UI.line}`, borderRadius: 12, display: "grid", gridTemplateRows: title ? "auto 1fr" : "1fr", minHeight: 0, ...style }}>
    {title && <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "9px 12px", borderBottom: `1px solid ${UI.line}` }}><b style={{ fontSize: 12.5 }}>{title}</b>{right}</div>}
    <div style={{ minHeight: 0, overflow: "hidden" }}>{children}</div>
  </div>
);
const Chip = ({ children, tone = "grey" }) => {
  const t = { grey: ["#f1f2f6", UI.sub], green: ["#e7f6ee", "#14804f"], amber: ["#fff3dc", "#8a5300"], violet: ["#eeecff", "#4f46e5"], red: ["#ffece8", "#c2412d"], blue: ["#e8f0ff", "#2558c6"] }[tone];
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "2px 8px", borderRadius: 6, background: t[0], color: t[1], fontSize: 11.5, fontWeight: 600, whiteSpace: "nowrap" }}>{children}</span>;
};

/* ================================================================ W1. Brief */
function Hl({ n, on, children }) {
  return (
    <motion.span animate={{ backgroundColor: on ? "#eeecff" : "rgba(0,0,0,0)" }} style={{ borderRadius: 4, padding: "1px 3px" }}>
      {children}{on && <sup style={{ color: UI.accent, fontWeight: 700, fontSize: 9.5, marginLeft: 2 }}>{n}</sup>}
    </motion.span>
  );
}
function WBrief() {
  const n = useSteps([600, 1200, 1800, 2400, 3000, 3600, 4300, 5100]);
  const fields = [
    [1, "Campaign type", <><Chip tone="amber">Performance</Chip> <span style={{ color: UI.faint }}>detected from “order” and “₹199”</span></>],
    [2, "Objective", "Orders on match nights"],
    [3, "Audience", "App users in Mumbai, 18–30"],
    [4, "Offer", <>₹199 combo <Chip tone="blue">Menu feed · COMBO-199</Chip></>],
    [5, "Flight", "Match nights, 3 weeks"],
    [6, "Languages", <>English, Hindi <span style={{ color: UI.faint }}>· brand approves each language’s copy</span></>],
  ];
  const deliver = [["Affinity apps", "Full screen 320×480 · Article 300×250 · Homepage 320×50"], ["Instagram", "Story 1080×1920"], ["YouTube", "15s pre-roll"], ["Google display", "300×250 · 320×50"]];
  return (
    <Frame compact color={COL.insights} icon="brief" eyebrow="Walkthrough 1 · Brief · Creative agent reads it"
      title={<>The booking and the brief become <em>one campaign setup.</em></>}
      sub="Line items arrive from the booking. The account manager drops in the brand’s email, and each detail is pulled into the setup, numbered back to the line it came from."
      sideTitle="What you’re seeing"
      side={["Every field links back to the line in the brief it came from.", "Campaign type is detected, and can be changed in one click.", <><b>Brand assets come in locked:</b> the product shot and logo can be placed and resized, never retouched.</>]}
      outcome="One clean setup that every agent and every person works from.">
      <AppShell active={0} crumb="Brief">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 12, padding: 12, height: "100%" }}>
          <Panel title="Email from Bombay Bun Co." right={<span style={{ color: UI.faint, fontSize: 11.5 }}>Mon, 10:04 am</span>}>
            <div style={{ padding: 12, fontSize: 13, lineHeight: 1.7, color: UI.sub }}>
              Hi team, we’re launching a <Hl n={4} on={n >= 4}>match-night combo at ₹199</Hl> in Mumbai. We want <Hl n={3} on={n >= 3}>app users aged 18–30</Hl> to <Hl n={2} on={n >= 2}>order on match nights</Hl> <Hl n={5} on={n >= 5}>for the next three weeks</Hl>. We need a full-screen app ad, an article box, a homepage strip and a 15-second video, plus Instagram and YouTube, <Hl n={6} on={n >= 6}>in English and Hindi</Hl>. Use our product photo and logo exactly as attached. Keep it family-safe and show the price with terms.
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>
                {[["product_shot.png", true], ["logo.svg", true], ["brand_guidelines_v3.pdf", false], ["legal_copy.docx", false]].map(([f, l]) => (
                  <span key={f} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 8px", border: `1px solid ${UI.line}`, borderRadius: 7, fontSize: 12, color: UI.text }}>
                    {f}{l && <Reveal show={n >= 7} style={{ display: "inline-flex" }}><Chip tone="red"><Lock small /> Locked</Chip></Reveal>}
                  </span>
                ))}
              </div>
            </div>
          </Panel>
          <Panel title="Campaign setup" right={<Chip tone="violet">Auto-filled · check and confirm</Chip>}>
            <div style={{ padding: "4px 12px", display: "grid" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "6px 0", borderBottom: `1px solid ${UI.line}`, fontSize: 12 }}>
                <Chip tone="green">Booking</Chip><span>Order BB-0412 · 4 line items imported from the OMS (sizes, dates, targeting)</span>
              </div>
              {fields.map(([k, label, val]) => (
                <div key={label} style={{ display: "grid", gridTemplateColumns: "20px 110px 1fr", alignItems: "center", gap: 8, padding: "3px 0", borderBottom: `1px solid ${UI.line}` }}>
                  <span style={{ color: UI.accent, fontWeight: 700, fontSize: 11 }}>{k}</span>
                  <span style={{ color: UI.faint, fontSize: 12 }}>{label}</span>
                  <Reveal show={n >= k} y={4} style={{ fontSize: 13 }}>{val}</Reveal>
                </div>
              ))}
              <div style={{ padding: "8px 0 4px", color: UI.faint, fontSize: 12 }}>Deliverables</div>
              {deliver.map(([p, d], j) => (
                <Reveal key={p} show={n >= 7} y={4} style={{ display: "flex", gap: 8, alignItems: "baseline", padding: "1px 0", fontSize: 12, transitionDelay: `${j * 60}ms` }}>
                  <span style={{ width: 14, height: 14, borderRadius: 4, background: UI.accent, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 10 }}>✓</span>
                  <b style={{ minWidth: 100 }}>{p}</b><span style={{ color: UI.sub }}>{d}</span>
                </Reveal>
              ))}
            </div>
          </Panel>
        </div>
      </AppShell>
    </Frame>
  );
}

const LAYERS_AFTER = [
  ["Background", "Stadium, night", [0, 0, 300, 250], null],
  ["Key visual", "Product shot", [146, 100, 152, 138], "brand"],
  ["Logo", "Bombay Bun Co.", [12, 16, 130, 30], "brand"],
  ["Kicker", "Match night?", [14, 60, 120, 22], null],
  ["Headline", "Dinner’s sorted.", [14, 82, 200, 30], null],
  ["Offer badge", "₹199 combo", [84, 134, 52, 52], "feed"],
  ["CTA", "Order now", [14, 186, 108, 38], null],
  ["Legal line", "From legal library", [12, 232, 200, 12], "library"],
];
const LAYERS_BEFORE = LAYERS_AFTER.map((l) =>
  l[0] === "Background" ? ["Background", "Warm studio light", l[2], null]
    : l[0] === "Offer badge" ? ["Offer (text)", "₹199 in the sub-line", [14, 116, 200, 14], "feed"] : l);

function Inspector({ layer }) {
  const [name, val, , lock] = layer;
  const row = (a, b) => <div style={{ display: "grid", gridTemplateColumns: "78px 1fr", gap: 8, alignItems: "center", padding: "6px 0", fontSize: 12.5 }}><span style={{ color: UI.faint }}>{a}</span><span>{b}</span></div>;
  const swatches = <span style={{ display: "flex", gap: 5 }}>{["#2A1A12", "#F2B04A", "#B8432C", "#F7EBDD"].map((c, j) => <i key={c} style={{ width: 18, height: 18, borderRadius: 5, background: c, boxShadow: j === 3 ? `0 0 0 2px ${UI.accent}` : "inset 0 0 0 1px rgba(0,0,0,.1)" }} />)}</span>;
  return (
    <motion.div key={name} initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }} style={{ padding: 12, display: "grid", gap: 4 }}>
      <b style={{ fontSize: 13.5 }}>{name}</b>
      {lock === "brand" && <div style={{ display: "flex", gap: 6, alignItems: "flex-start", padding: 8, borderRadius: 8, background: "#fff3f0", color: "#b23a26", fontSize: 12 }}><Lock /> <span>Locked by the brand. Can be moved and resized; can’t be retouched, recoloured or cropped.</span></div>}
      {lock === "feed" && <div style={{ padding: 8, borderRadius: 8, background: "#eef4ff", color: "#2558c6", fontSize: 12 }}>Linked to the menu feed (COMBO-199). If the price changes, every version updates.</div>}
      {lock === "library" && <div style={{ padding: 8, borderRadius: 8, background: "#f3f2ff", color: "#4f46e5", fontSize: 12 }}>From the brand’s legal library. Approved wording only.</div>}
      {["Kicker", "Headline", "CTA"].includes(name) && <>
        {row("Text", <span style={{ padding: "4px 8px", border: `1px solid ${UI.line}`, borderRadius: 6 }}>{val}</span>)}
        {row("Type", "Bricolage Grotesque · Bold")}
        {row("Colour", swatches)}
        {row("Length", `${val.length} / 30 characters`)}
      </>}
      {name === "Background" && row("Now", val)}
      {lock === "brand" && <>{row("Position", "Placement spec")}{row("Scale", "Free")}{row("Edit", <span style={{ color: UI.faint }}>Not allowed</span>)}</>}
      {name === "Offer badge" && <>{row("Price", "₹199")}{row("Label", "COMBO")}{row("Style", "Badge, from guidelines")}</>}
    </motion.div>
  );
}

/* ================================================================ W2. Agents at work */
const RUN = [
  { ag: "Creative agent", c: COL.creative, ic: "creative", steps: ["Reading the brief and brand guidelines", "Pulling what worked in past campaigns", "Drafting three concepts", "Making the master 300×250"] },
  { ag: "Checker agent", c: COL.checker, ic: "checker", steps: ["File works", "Words", "Copying", "Locked assets", "Brand rules", "Publisher rules", "Legal"] },
  { ag: "Scoring agent", c: COL.scoring, ic: "scoring", steps: ["Compliance score", "Creative score", "Biggest improvement"] },
];
const FIXED_CHECKS = [0, 1, 3, 4, 5, 6];
function Gauge2({ v, c, label }) {
  const r = 26, C = 2 * Math.PI * r;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <svg width="64" height="64" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r={r} stroke="#eceef3" strokeWidth="7" fill="none" />
        <motion.circle cx="32" cy="32" r={r} stroke={c} strokeWidth="7" fill="none" strokeLinecap="round" transform="rotate(-90 32 32)" strokeDasharray={C}
          initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: C * (1 - v / 100) }} transition={{ duration: 1.1, ease }} />
        <text x="32" y="37" textAnchor="middle" fontFamily="Bricolage Grotesque, Figtree" fontWeight="700" fontSize="16" fill={UI.text}>{v}</text>
      </svg>
      <span style={{ fontSize: 12, color: UI.sub, fontWeight: 600 }}>{label}</span>
    </div>
  );
}
function WAgents() {
  const [run, setRun] = useState(0);
  const [t, setT] = useState(0);
  useEffect(() => {
    setT(0);
    const id = setInterval(() => setT((x) => x + 1), 500);
    return () => clearInterval(id);
  }, [run]);
  // timeline in half-seconds: creative 0–11, checker 12–29, scoring 30–37, handoff 38+
  const creativeDone = t >= 12, checkerDone = t >= 30, scoringDone = t >= 38;
  const phase = t < 12 ? 0 : t < 30 ? 1 : t < 38 ? 2 : 3;
  const subDone = (a, j) => (a === 0 ? t >= 2 + j * 2.6 : a === 1 ? t >= 13 + j * 2.4 : t >= 31 + j * 2.2);
  const checkIdx = Math.min(6, Math.floor((t - 12) / 2.4));
  const fixed = t >= 29;
  const log = [
    [1, COL.creative, "Read the brief: performance campaign, English and Hindi"],
    [5, COL.creative, "Concept A: match-night line. B: two-for-one. C: delivery time"],
    [13, COL.checker, "Concept A: click link hard-coded"],
    [15, COL.checker, "Concept A: “Damn” blocked on family apps"],
    [20, COL.checker, "Product shot recoloured, restoring the original"],
    [29, COL.checker, "6 fixes applied, all 7 checks re-run: pass"],
    [33, COL.scoring, "Compliance 95 · creative 73"],
    [36, COL.scoring, "Suggestion: show ₹199 as a badge (+13)"],
    [38, UI.accent, "Sent to the studio for review"],
  ];
  return (
    <Frame compact color={COL.creative} icon="creative" eyebrow="Walkthrough 2 · Creative, Checker and Scoring agents"
      title={<>Watch the agents <em>draft, check and score</em> the ads.</>}
      sub="As soon as the brief is confirmed, the Creative agent drafts concepts, the Checker agent tests them and the Scoring agent rates them. The studio sees every step."
      sideTitle="What you’re seeing"
      side={["Each agent’s steps, ticking off as they finish.", "Concepts appearing, then the chosen draft being fixed in place.", "Both scores and one clear suggestion, before anyone opens the studio."]}
      outcome="The studio starts from a draft that is already checked and scored.">
      <AppShell active={1} crumb="Agents">
        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr 210px", gap: 10, padding: 12, height: "100%" }}>
          <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
            {RUN.map((r, a) => {
              const done = [creativeDone, checkerDone, scoringDone][a];
              const active = phase === a;
              return (
                <div key={r.ag} style={{ background: UI.surface, border: `1px solid ${active ? r.c : UI.line}`, borderRadius: 12, padding: "9px 11px", boxShadow: active ? `0 0 0 3px ${r.c}22` : "none", transition: "all .3s" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 18, color: r.c }}><Icon name={r.ic} /></span>
                    <b style={{ fontSize: 12.5, flex: 1 }}>{r.ag}</b>
                    <span style={{ fontSize: 11, fontWeight: 700, color: done ? "#14804f" : active ? r.c : UI.faint }}>{done ? "✓ Done" : active ? "Working…" : "Waiting"}</span>
                  </div>
                  {(active || (a === 1 && !done && phase === 1)) || active ? (
                    <div style={{ display: "grid", gap: 2, marginTop: 6 }}>
                      {r.steps.map((s, j) => (
                        <span key={s} style={{ fontSize: 11.5, color: subDone(a, j) ? UI.text : UI.faint, display: "flex", gap: 6 }}>
                          <span style={{ color: subDone(a, j) ? (a === 1 && FIXED_CHECKS.includes(j) ? "#c2412d" : "#14804f") : UI.faint }}>{subDone(a, j) ? (a === 1 && FIXED_CHECKS.includes(j) ? "●" : "✓") : "○"}</span>{s}
                          {a === 1 && subDone(a, j) && FIXED_CHECKS.includes(j) && <span style={{ color: "#c2412d", marginLeft: "auto" }}>fix</span>}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
            <button onClick={() => setRun((x) => x + 1)} style={{ justifySelf: "start", border: `1px solid ${UI.line}`, background: UI.surface, borderRadius: 8, padding: "6px 10px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Run again</button>
          </div>
          <div style={{ background: UI.surface, border: `1px solid ${UI.line}`, borderRadius: 12, display: "grid", placeItems: "center", padding: scoringDone ? "14px 14px 64px" : 14, position: "relative", backgroundImage: "radial-gradient(rgba(20,22,31,.06) 1px, transparent 1px)", backgroundSize: "16px 16px" }}>
            <AnimatePresence mode="wait">
              {phase === 0 ? (
                <motion.div key="concepts" exit={{ opacity: 0 }} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, width: "100%" }}>
                  {[[{}, "draft", 5], [{ headline: "Two burgers. One price.", badge: false }, "fixed", 7], [{ kicker: "Hungry?", headline: "Hot in 30.", light: true, badge: false }, "fixed", 9]].map(([copy, st, at], j) => (
                    <div key={j} style={{ display: "grid", gap: 6 }}>
                      <span style={{ fontSize: 11.5, color: UI.faint }}>Concept {"ABC"[j]}</span>
                      {t >= at ? (
                        <motion.div initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 0.8 }}><Ad size="mrec" state={st} copy={copy} /></motion.div>
                      ) : (
                        <div style={{ aspectRatio: "300 / 250", borderRadius: 10, background: "linear-gradient(100deg,#eef0f5 20%,#f8f9fb 40%,#eef0f5 60%)", backgroundSize: "200% 100%", animation: "shimmer 1.2s linear infinite" }} />
                      )}
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div key="focus" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} style={{ display: "grid", gridTemplateColumns: phase >= 2 ? "1fr 140px" : "1fr", gap: 14, alignItems: "center", width: phase >= 2 ? "min(100%, 520px)" : "min(100%, 380px)" }}>
                  <div style={{ display: "grid", gap: 6 }}>
                    <span style={{ fontSize: 11.5, color: UI.faint }}>Concept A · master · {fixed ? "v2, all checks pass" : "v1, checking"}</span>
                    <div style={{ position: "relative" }}>
                      <motion.div animate={{ opacity: fixed ? 0 : 1 }} transition={{ duration: 0.6 }}><Ad size="mrec" state="draft" /></motion.div>
                      <motion.div style={{ position: "absolute", inset: 0 }} animate={{ opacity: fixed ? 1 : 0 }} transition={{ duration: 0.6 }}><Ad size="mrec" state="fixed" /></motion.div>
                      {!fixed && phase === 1 && <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: 10, "--c": COL.checker }}><div className="scanline" /></div>}
                      {!fixed && phase === 1 && checkIdx >= 0 && (
                        <span style={{ position: "absolute", left: 8, bottom: 8, background: "rgba(20,22,31,.75)", color: "#fff", fontSize: 11, padding: "3px 8px", borderRadius: 6 }}>Checking: {RUN[1].steps[checkIdx]}</span>
                      )}
                    </div>
                  </div>
                  {phase >= 2 && (
                    <div style={{ display: "grid", gap: 10 }}>
                      {t >= 31 && <Gauge2 v={95} c={COL.checker} label="Compliance" />}
                      {t >= 33 && <Gauge2 v={73} c={COL.scoring} label="Creative" />}
                      {t >= 36 && <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} style={{ fontSize: 12, padding: 8, borderRadius: 8, background: "#fdf0f7", color: "#a42c6c" }}>Show ₹199 as a badge: about +13</motion.div>}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
            {scoringDone && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} style={{ position: "absolute", left: 14, right: 14, bottom: 12, display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 10, background: UI.text, color: "#fff", fontSize: 12.5 }}>
                <span style={{ flex: 1 }}>Ready for the studio: concept A, checked and scored. B and C kept for testing.</span>
              </motion.div>
            )}
          </div>
          <Panel title="Activity">
            <div style={{ padding: 10, display: "grid", gap: 7, alignContent: "start" }}>
              {log.filter(([at]) => t >= at).map(([at, c, txt]) => (
                <motion.div key={at} initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} style={{ display: "grid", gridTemplateColumns: "8px 1fr", gap: 8, fontSize: 12, lineHeight: 1.4 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: c, marginTop: 4 }} />{txt}
                </motion.div>
              ))}
            </div>
          </Panel>
        </div>
      </AppShell>
    </Frame>
  );
}

/* ================================================================ W3. Studio, with edits by description */
const SUGGEST = ["Show ₹199 as a badge and try a stadium at night", "Make the headline shorter", "Change the button to “Order tonight”"];
/* What the Creative agent does with a typed request (demo: three recognised kinds of change). */
function interpret(msg) {
  const m = msg.toLowerCase();
  if (/headline|shorter|short/.test(m)) return { state: "fixed", copy: { headline: "Sorted." }, chips: ["Headline: “Sorted.”"], score: 75, newLayers: ["Headline"], first: "Short and sharp. Can ₹199 be easier to see too?" };
  if (/button|cta|order tonight/.test(m)) return { state: "fixed", copy: { cta: "Order tonight" }, chips: ["Button: “Order tonight”"], score: 74, newLayers: ["CTA"], first: "Nice. Can ₹199 be easier to see too?" };
  return { state: "final", copy: {}, chips: ["Price badge added", "Night background"], score: 86, newLayers: ["Background", "Offer badge"], first: "Love the badge. Can the night background run on match days only?" };
}
function WStudio() {
  const [sel, setSel] = useState(4);
  const [manual, setManual] = useState(false);
  const [text, setText] = useState("");
  const [stage, setStage] = useState("idle"); // idle | editing | done
  const [tab, setTab] = useState("layer");
  const edited = stage === "done";
  const result = interpret(text || SUGGEST[0]);
  const layers = (edited && result.state === "final" ? LAYERS_AFTER : LAYERS_BEFORE).map((l) =>
    edited && l[0] === "Headline" && result.copy.headline ? ["Headline", result.copy.headline, [14, 82, 120, 30], null]
      : edited && l[0] === "CTA" && result.copy.cta ? ["CTA", result.copy.cta, l[2], null] : l);

  const apply = (msg) => {
    if (stage !== "idle") return;
    setText(msg || text || SUGGEST[0]);
    setStage("editing");
    setTimeout(() => { setStage("done"); setSel(interpret(msg || text || SUGGEST[0]).state === "final" ? 5 : 4); }, 1800);
    setTimeout(() => setTab("comments"), 3400);
  };
  // auto-demo: type the first suggestion and apply it, unless the viewer acts first
  useEffect(() => {
    if (manual) return undefined;
    const ids = [];
    const target = SUGGEST[0];
    for (let i = 1; i <= target.length; i += 2) ids.push(setTimeout(() => setText(target.slice(0, i)), 1400 + i * 35));
    ids.push(setTimeout(() => setText(target), 1400 + target.length * 35));
    ids.push(setTimeout(() => apply(target), 1400 + target.length * 35 + 500));
    return () => ids.forEach(clearTimeout);
  }, [manual]); // eslint-disable-line react-hooks/exhaustive-deps

  const box = layers[sel][2];
  const comments = [
    ["PD", COL.people, "Brand manager", result.first, { left: "8%", top: "8%" }],
    ["MK", COL.placement, "Ops", "The 320×50 homepage strip is too small for the burger photo, so it shows only the logo, headline and price. @PD can you approve that version?", { left: "60%", top: "62%" }],
    ["AR", COL.creative, "Designer", "Done: day versions use the warm background. @SV ready for the brand.", null],
  ];
  return (
    <Frame compact color={COL.creative} icon="studio" eyebrow="Walkthrough 4 · Studio · Creative agent edits"
      title={<>Edit the ad by <em>describing the change</em>, then talk it through.</>}
      sub="Type what you want, or tap a suggestion. The Creative agent makes the edit, the checks re-run and the score updates. Then the team comments on the same artboard."
      sideTitle="What you’re seeing"
      side={["Edits in plain words, applied by the Creative agent as a new version.", "Locked brand layers stay untouched; checks re-run on every edit.", "Comments pinned to the artboard, with @mentions for the next person."]}
      outcome="Faster changes, with every edit checked and every decision on record.">
      <AppShell active={3} crumb="Studio">
        <div style={{ display: "grid", gridTemplateRows: "auto 1fr 84px", height: "100%" }}>
          <div style={{ display: "grid", gap: 6, padding: "8px 12px", background: UI.surface, borderBottom: `1px solid ${UI.line}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Chip tone={edited ? "green" : "grey"}>{edited ? "v4 · checks pass" : "v3"}</Chip>
              <form onSubmit={(e) => { e.preventDefault(); setManual(true); apply(); }} style={{ flex: 1, display: "flex", gap: 6 }}>
                <span style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", borderRadius: 9, border: `1.5px solid ${stage === "editing" ? COL.creative : UI.line}`, background: "#fff" }}>
                  <span style={{ width: 16, color: COL.creative }}><Icon name="creative" /></span>
                  <input value={text} onChange={(e) => { setManual(true); setText(e.target.value); }} placeholder="Ask the Creative agent to change something…" disabled={stage !== "idle"}
                    style={{ flex: 1, border: 0, outline: 0, fontSize: 13, background: "transparent", color: UI.text }} aria-label="Describe a change" />
                </span>
                <button type="submit" disabled={stage !== "idle"} style={{ border: 0, borderRadius: 9, padding: "0 14px", background: COL.creative, color: "#fff", fontWeight: 700, fontSize: 12.5, cursor: "pointer", opacity: stage !== "idle" ? 0.5 : 1 }}>{stage === "editing" ? "Editing…" : "Apply"}</button>
              </form>
            </div>
            {stage === "idle" && (
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {SUGGEST.map((s) => <button key={s} onClick={() => { setManual(true); apply(s); }} style={{ border: `1px solid ${UI.line}`, background: "#fafbfc", borderRadius: 999, padding: "3px 10px", fontSize: 11.5, cursor: "pointer", color: UI.sub }}>{s}</button>)}
              </div>
            )}
            {edited && (
              <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {result.chips.map((c2) => <Chip key={c2} tone="blue">{c2}</Chip>)}<Chip tone="green">✓ Checks re-ran: pass</Chip><Chip tone="violet">Creative score 73 → {result.score}</Chip><Chip>Locked layers unchanged</Chip>
                <button onClick={() => { setStage("idle"); setText(""); setTab("layer"); setSel(4); setManual(true); }} style={{ border: 0, background: "none", color: UI.accent, fontSize: 11.5, fontWeight: 600, cursor: "pointer" }}>Undo</button>
              </motion.div>
            )}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "160px 1fr 240px", minHeight: 0 }}>
            <div style={{ background: UI.surface, borderRight: `1px solid ${UI.line}`, padding: 8, display: "grid", gap: 2, alignContent: "start" }}>
              <span style={{ color: UI.faint, fontSize: 11.5, padding: "2px 6px 6px" }}>Layers</span>
              {layers.map(([name, v, , lock], j) => (
                <button key={name} onClick={() => { setManual(true); setSel(j); setTab("layer"); }} style={{ display: "flex", alignItems: "center", gap: 6, border: 0, textAlign: "left", padding: "5px 8px", borderRadius: 7, cursor: "pointer", background: sel === j ? "#eceefe" : "transparent", color: sel === j ? UI.accent : UI.text }}>
                  <span style={{ flex: 1, minWidth: 0, fontSize: 12.5, fontWeight: 600 }}>{name}{edited && result.newLayers.includes(name) && <span style={{ marginLeft: 6, fontSize: 9.5, color: "#14804f" }}>NEW</span>}</span>
                  {lock === "brand" && <span style={{ color: "#c2412d" }}><Lock small /></span>}
                </button>
              ))}
            </div>
            <div style={{ display: "grid", placeItems: "center", backgroundImage: "radial-gradient(rgba(20,22,31,.07) 1px, transparent 1px)", backgroundSize: "16px 16px", position: "relative" }}>
              <div style={{ width: 320, position: "relative" }}>
                <div style={{ fontSize: 11, color: UI.faint, marginBottom: 4 }}>Master · 300×250</div>
                <div style={{ position: "relative" }}>
                  <motion.div animate={{ opacity: edited ? 0 : 1 }} transition={{ duration: 0.6 }}><Ad size="mrec" state="fixed" style={{ borderRadius: 2 }} /></motion.div>
                  <motion.div style={{ position: "absolute", inset: 0 }} animate={{ opacity: edited ? 1 : 0 }} transition={{ duration: 0.6 }}><Ad size="mrec" state={result.state} copy={result.copy} style={{ borderRadius: 2 }} /></motion.div>
                  {stage === "editing" && (
                    <div style={{ position: "absolute", inset: 0, borderRadius: 2, overflow: "hidden", background: "rgba(255,255,255,.35)", "--c": COL.creative }}>
                      <div className="scanline" />
                      <span style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", background: UI.text, color: "#fff", fontSize: 12, padding: "5px 10px", borderRadius: 7, whiteSpace: "nowrap" }}>Creative agent is editing…</span>
                    </div>
                  )}
                  {stage !== "editing" && tab === "layer" && (
                    <motion.div layout transition={{ duration: 0.35, ease }} style={{ position: "absolute", left: `${(box[0] / 300) * 100}%`, top: `${(box[1] / 250) * 100}%`, width: `${(box[2] / 300) * 100}%`, height: `${(box[3] / 250) * 100}%`, border: `1.5px solid ${UI.accent}`, borderRadius: 2, pointerEvents: "none" }}>
                      <span style={{ position: "absolute", left: 0, top: -20, background: UI.accent, color: "#fff", fontSize: 10.5, fontWeight: 600, padding: "1px 6px", borderRadius: 4, whiteSpace: "nowrap" }}>{layers[sel][0]}</span>
                    </motion.div>
                  )}
                  {tab === "comments" && comments.filter((c) => c[4]).map(([ini, c, , , pos], j) => (
                    <motion.span key={ini + j} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 + j * 0.25 }} style={{ position: "absolute", ...pos }}><Avatar ini={ini} c={c} size={24} /></motion.span>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ background: UI.surface, borderLeft: `1px solid ${UI.line}`, display: "grid", gridTemplateRows: "auto 1fr", minHeight: 0 }}>
              <div style={{ display: "flex", gap: 4, padding: 8, borderBottom: `1px solid ${UI.line}` }}>
                {[["layer", "Layer"], ["comments", "Comments"]].map(([k2, l]) => (
                  <button key={k2} onClick={() => { setManual(true); setTab(k2); }} style={{ flex: 1, border: 0, borderRadius: 7, padding: "5px 0", fontSize: 12, fontWeight: 600, cursor: "pointer", background: tab === k2 ? UI.text : UI.canvas, color: tab === k2 ? "#fff" : UI.sub }}>{l}{k2 === "comments" && edited ? " · 3" : ""}</button>
                ))}
              </div>
              <div style={{ minHeight: 0, overflow: "hidden" }}>
                {tab === "layer" ? <Inspector layer={layers[sel]} /> : (
                  <div style={{ padding: 10, display: "grid", gap: 9, alignContent: "start" }}>
                    {comments.map(([ini, c, who, txt], j) => (
                      <motion.div key={j} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + j * 0.5 }} style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: 8 }}>
                        <Avatar ini={ini} c={c} size={22} ring={false} />
                        <span><span style={{ fontSize: 11, color: UI.faint }}>{who}</span><span style={{ display: "block", fontSize: 12.5, lineHeight: 1.4 }}>{txt}</span></span>
                      </motion.div>
                    ))}
                    <div style={{ padding: "6px 10px", borderRadius: 8, border: `1px solid ${UI.line}`, color: UI.faint, fontSize: 12 }}>Reply, or @mention someone…</div>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div style={{ background: UI.surface, borderTop: `1px solid ${UI.line}`, display: "flex", gap: 12, alignItems: "center", padding: "6px 12px", overflow: "hidden" }}>
            <span style={{ color: UI.faint, fontSize: 11.5, minWidth: 54 }}>Resizes</span>
            {[["Master", "mrec"], ["Full screen", "tall"], ["Story", "story"], ["Homepage", "strip"], ["Pre-roll", "video"]].map(([label, size], j) => (
              <div key={label} style={{ display: "grid", gap: 2, justifyItems: "center" }}>
                <div style={{ height: 50, display: "grid", placeItems: "center", padding: 3, borderRadius: 6, boxShadow: j === 0 ? `0 0 0 2px ${UI.accent}` : `0 0 0 1px ${UI.line}` }}>
                  <div style={{ width: { mrec: 56, tall: 30, story: 25, strip: 100, video: 80 }[size] }}><Ad size={size} state={edited ? result.state : "fixed"} copy={edited ? result.copy : {}} style={{ boxShadow: "none", borderRadius: 2 }} /></div>
                </div>
                <span style={{ fontSize: 10, color: UI.sub }}>{label}{edited && j > 0 && <span style={{ color: "#14804f" }}> ● updated</span>}</span>
              </div>
            ))}
          </div>
        </div>
      </AppShell>
    </Frame>
  );
}

/* ================================================================ W3. Review */
function WReview() {
  const n = useSteps([700, 1600, 2600, 3600, 4800]);
  const chain = [["Studio lead", "AR", COL.creative, "Approved 12:10", 1], ["Brand manager", "PD", COL.people, n >= 4 ? "Approved 14:32" : "Reviewing", 4], ["Legal", "LG", COL.grey, "Auto: library copy", 1]];
  return (
    <Frame compact color={COL.people} icon="checker" eyebrow="Walkthrough 5 · Review · Studio and brand"
      title={<>The brand reviews a proof <em>with the reasons beside it.</em></>}
      sub="Checks and scores sit at the top. The two versions are compared side by side, and the approval chain shows exactly who is next."
      sideTitle="What you’re seeing"
      side={["Checks and both scores come with every proof.", "Compare versions side by side, with what changed called out.", "A clear approval chain: studio, brand, then legal if needed."]}
      outcome="Sign-off in one round, with every decision on record.">
      <AppShell active={4} crumb="Review">
        <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 10, padding: 12, height: "100%" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <Chip tone="green">✓ 7 of 7 checks</Chip><Chip tone="red">Compliance 95</Chip><Chip tone="violet">Creative 86</Chip><Chip>Brand guidelines v3</Chip>
            <span style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
              <span style={{ padding: "6px 12px", borderRadius: 8, border: `1px solid ${UI.line}`, background: UI.surface, fontWeight: 600, fontSize: 12.5 }}>Request changes</span>
              <motion.span animate={{ background: n >= 4 ? "#14804f" : UI.text }} style={{ padding: "6px 12px", borderRadius: 8, color: "#fff", fontWeight: 600, fontSize: 12.5 }}>{n >= 4 ? "✓ Approved" : "Approve"}</motion.span>
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 10, minHeight: 0 }}>
            <Panel title="Compare versions" right={<span style={{ fontSize: 11.5, color: UI.faint }}>v3 → v4</span>}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: 12 }}>
                {[["v3", "fixed"], ["v4", "final"]].map(([v, st]) => (
                  <div key={v} style={{ display: "grid", gap: 6 }}>
                    <span style={{ fontSize: 11.5, color: UI.faint }}>{v}{v === "v4" ? " · current" : ""}</span>
                    <div style={{ position: "relative" }}>
                      <Ad size="mrec" state={st} />
                      {v === "v4" && <Reveal show={n >= 1} style={{ position: "absolute", left: "26%", top: "52%" }}><span style={{ width: 22, height: 22, borderRadius: "50%", background: UI.accent, color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700, boxShadow: "0 0 0 3px #fff" }}>1</span></Reveal>}
                    </div>
                  </div>
                ))}
                <div style={{ gridColumn: "1 / -1", display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <Chip tone="violet">Changed: price badge added</Chip><Chip tone="violet">Changed: night background</Chip><Chip>Unchanged: product shot, logo, legal line</Chip>
                </div>
              </div>
            </Panel>
            <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 10, minHeight: 0 }}>
              <Panel title="Approval chain">
                <div style={{ padding: "6px 12px" }}>
                  {chain.map(([role, ini, c, st, at], j) => (
                    <div key={role} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: j < 2 ? `1px solid ${UI.line}` : 0 }}>
                      <Avatar ini={ini} c={c} ring={false} size={26} />
                      <span style={{ flex: 1 }}><b style={{ display: "block", fontSize: 12.5 }}>{role}</b><span style={{ fontSize: 11.5, color: st.startsWith("Approved") || st.startsWith("Auto") ? "#14804f" : "#8a5300" }}>{st}</span></span>
                      {n >= at && st !== "Reviewing" && <span style={{ color: "#14804f", fontWeight: 700 }}>✓</span>}
                    </div>
                  ))}
                </div>
              </Panel>
              <Panel title="Comments">
                <div style={{ padding: 10, display: "grid", gap: 8, alignContent: "start" }}>
                  {[["PD", COL.people, "Brand manager · pin 1", "Love the badge. Can we keep the night background for match days only?", 2], ["AR", COL.creative, "Designer", "Yes, that’s a DCO rule now. Day versions use the light background.", 3]].map(([i, c, who, t, at]) => (
                    <Reveal key={who} show={n >= at} style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: 8 }}>
                      <Avatar ini={i} c={c} ring={false} size={22} />
                      <span><span style={{ fontSize: 11, color: UI.faint }}>{who}</span><span style={{ display: "block", fontSize: 12.5 }}>{t}</span></span>
                    </Reveal>
                  ))}
                </div>
              </Panel>
            </div>
          </div>
        </div>
      </AppShell>
    </Frame>
  );
}

/* ================================================================ W5. Versions and platforms */
const VERS = [
  ["Affinity apps", "Full screen", "320×480", "tall", "Affinity ad server"],
  ["Affinity apps", "Article box", "300×250", "mrec", "Affinity ad server"],
  ["Affinity apps", "Homepage strip", "320×50", "strip", "Affinity ad server"],
  ["Affinity apps", "Scratch card", "Interactive", "mrec", "Affinity ad server"],
  ["Instagram", "Story", "1080×1920", "story", "Meta Ads"],
  ["YouTube", "Pre-roll", "15 s", "video", "Google Ads"],
  ["Google display", "Banner", "300×250", "mrec", "Google Ads"],
];
const THUMB_W = { tall: 46, story: 40, mrec: 92, strip: 150, video: 120 };
function WVersions() {
  const [t, setT] = useState(0);
  const [lang, setLang] = useState("EN");
  const [sel, setSel] = useState(-1);
  useEffect(() => {
    const id = setInterval(() => setT((x) => x + 1), 500);
    return () => clearInterval(id);
  }, []);
  // half-second ticks: versions appear 1..14, spec checks 3 ticks later, strip waits for brand until 24, sending 22..32
  const shown = (j) => t >= 1 + j * 2;
  const checked = (j) => t >= 4 + j * 2;
  const stripOk = t >= 24;
    const s = sel >= 0 ? VERS[sel] : null;
  return (
    <Frame compact color={COL.placement} icon="placement" eyebrow="Walkthrough 6 · Versions · Placement agent"
      title={<>One approved master becomes <em>every version, for every platform.</em></>}
      sub="The Placement agent makes a version for each booked placement and language, checks each against its platform’s spec, and exports it in that platform’s format. Click a version to see its spec."
      sideTitle="What you’re seeing"
      side={["Seven versions from one master, in English and Hindi.", "Each version checked against its own platform’s spec and exported in its format.", "The strip waits for the brand because it leaves out the product shot."]}
      outcome="Every booked placement has a checked version ready the day the master is approved.">
      <AppShell active={5} crumb="Versions">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 250px", gap: 10, padding: 12, height: "100%" }}>
          <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 10, minHeight: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Chip tone="green">Master v4 · approved</Chip>
              <span style={{ fontSize: 12.5, color: UI.sub }}>7 versions × 2 languages = <b style={{ color: UI.text }}>14</b></span>
              <span style={{ marginLeft: "auto", display: "flex", padding: 3, borderRadius: 8, background: UI.canvas, border: `1px solid ${UI.line}` }}>
                {["EN", "HI"].map((l) => <button key={l} onClick={() => setLang(l)} style={{ border: 0, borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 700, cursor: "pointer", background: lang === l ? UI.text : "transparent", color: lang === l ? "#fff" : UI.sub }}>{l === "EN" ? "English" : "Hindi"}</button>)}
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, alignContent: "start" }}>
              {VERS.map(([pf, name, dim, size], j) => {
                const isStrip = name === "Homepage strip";
                const status = !checked(j) ? (shown(j) ? "Checking spec…" : "Making…") : isStrip && !stripOk ? "Waiting for brand" : "Ready";
                const tone = status === "Ready" ? "green" : status === "Waiting for brand" ? "violet" : "grey";
                return (
                  <button key={name} onClick={() => setSel(j)} style={{ border: 0, padding: 0, textAlign: "left", cursor: "pointer", background: UI.surface, borderRadius: 10, boxShadow: sel === j ? `0 0 0 2px ${UI.accent}` : `0 0 0 1px ${UI.line}`, overflow: "hidden" }}>
                    <div style={{ height: 84, display: "grid", placeItems: "center", background: UI.canvas, position: "relative" }}>
                      {shown(j) ? (
                        <motion.div initial={{ opacity: 0, filter: "blur(8px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: 0.6 }} style={{ width: THUMB_W[size] }}>
                          <Ad size={size} state="final" copy={lang === "HI" ? HI_A : {}} style={{ boxShadow: "0 4px 10px rgba(0,0,0,.12)", borderRadius: 3 }} />
                        </motion.div>
                      ) : <div style={{ width: "70%", height: "60%", borderRadius: 6, background: "linear-gradient(100deg,#e9ebf1 20%,#f6f7fa 40%,#e9ebf1 60%)", backgroundSize: "200% 100%", animation: "shimmer 1.2s linear infinite" }} />}
                      {shown(j) && lang === "HI" && <span style={{ position: "absolute", right: 6, top: 6, fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 5, background: "#eeecff", color: "#4f46e5" }}>हिन्दी</span>}
                    </div>
                    <div style={{ padding: "7px 9px", display: "grid", gap: 3 }}>
                      <span style={{ fontSize: 10.5, color: UI.faint }}>{pf}</span>
                      <b style={{ fontSize: 12.5 }}>{name} <span style={{ fontWeight: 400, color: UI.faint }}>· {dim}</span></b>
                      <span><Chip tone={tone}>{status === "Ready" ? "✓ " : ""}{status}</Chip></span>
                    </div>
                  </button>
                );
              })}
              <AnimatePresence>
                {s && (
                  <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ background: UI.surface, borderRadius: 10, boxShadow: `0 0 0 1px ${UI.line}`, padding: "9px 10px", display: "grid", gap: 4, alignContent: "start" }}>
                    <b style={{ fontSize: 12.5 }}>{s[1]} spec</b>
                    {DESTS[sel][4].map((r) => <span key={r} style={{ fontSize: 11.5, display: "flex", gap: 5 }}><span style={{ color: "#14804f" }}>✓</span>{r}</span>)}
                    <span style={{ fontFamily: "var(--mono)", fontSize: 10.5, color: UI.faint }}>Sends to {s[4]}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <Panel title="Export, per platform">
            <div style={{ padding: 12, display: "grid", gap: 10, alignContent: "start", fontSize: 12 }}>
              {[["Affinity ad server", "HTML5 zip with click tag, under 150 KB; scratch card with tracked events"], ["Meta Ads", "1080×1920 image or video for Stories, text kept clear of the edges"], ["Google Ads", "15 s video for YouTube; 300×250 HTML5 or image for display"]].map(([a2, b2]) => (
                <div key={a2} style={{ display: "grid", gap: 2 }}><b>{a2}</b><span style={{ color: UI.sub }}>{b2}</span></div>
              ))}
              <div style={{ borderTop: `1px solid ${UI.line}`, paddingTop: 10, display: "grid", gap: 6, color: UI.sub }}>
                <span style={{ display: "flex", gap: 6 }}><span style={{ color: stripOk ? "#14804f" : "#4f46e5" }}>{stripOk ? "✓" : "●"}</span>{stripOk ? "Brand approved the homepage strip without the product shot" : "Homepage strip is too small for the burger photo: waiting for the brand"}</span>
                <span style={{ display: "flex", gap: 6 }}><span style={{ color: "#14804f" }}>✓</span>Each version gets its own ad ID</span>
              </div>
            </div>
          </Panel>
        </div>
      </AppShell>
    </Frame>
  );
}
const DESTS = [
  ["Affinity apps", "Full", "tall", 0, ["Logo inside this placement’s logo zone", "Space kept for the close button", "File under the size limit"]],
  ["Affinity apps", "Article", "mrec", 0, ["Text covers under a quarter of the ad", "Terms line readable", "File under the size limit"]],
  ["Affinity apps", "Homepage", "strip", 0, ["Fits a 320×50 strip", "Too small for the product shot", "Needs the brand’s OK"]],
  ["Affinity apps", "Scratch", "mrec", 0, ["Scratches and taps are tracked", "The reveal shows the full offer", "Works by touch and by mouse"]],
  ["Instagram", "Story", "story", 0, ["Vertical 9:16 shape", "Text clear of the top and bottom edges", "Product shot unchanged"]],
  ["YouTube", "Pre-roll", "video", 0, ["15 seconds long", "Brand and offer in the first 5 seconds", "Works with the sound off"]],
  ["Google display", "Banner", "mrec", 0, ["300×250 within file limit", "Click tracking carries the ad ID", "Terms line readable"]],
];

/* ---------- lifecycle bar shared by the deep screens ---------- */
const LIFE = ["Draft", "Checked", "Scored", "In review", "Approved", "Versioned", "Uploaded", "Platform review", "Live"];
function Lifecycle({ at }) {
  return (
    <div style={{ display: "flex", gap: 3, alignItems: "center", flexWrap: "wrap" }}>
      {LIFE.map((s, j) => (
        <React.Fragment key={s}>
          <span style={{ fontSize: 10.5, fontWeight: 700, padding: "2px 7px", borderRadius: 6, background: j === at ? UI.text : j < at ? "#e7f6ee" : "#f1f2f6", color: j === at ? "#fff" : j < at ? "#14804f" : UI.faint }}>{s}</span>
          {j < LIFE.length - 1 && <span style={{ color: UI.faint, fontSize: 10 }}>›</span>}
        </React.Fragment>
      ))}
    </div>
  );
}
function SyncLog({ lines, title = "Sync log" }) {
  return (
    <Panel title={title} right={<span style={{ fontSize: 11, color: UI.faint }}>latest first</span>}>
      <div style={{ padding: "8px 10px", display: "grid", gap: 5, alignContent: "start", fontFamily: "var(--mono)", fontSize: 10.8, lineHeight: 1.45 }}>
        {[...lines].reverse().map(([time, txt, tone], j) => (
          <motion.div key={time + txt} initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: j === 0 ? 0 : 0 }} style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: 6, color: tone === "bad" ? "#c2412d" : tone === "ok" ? "#14804f" : UI.sub }}>
            <span style={{ color: UI.faint }}>{time}</span><span>{txt}</span>
          </motion.div>
        ))}
      </div>
    </Panel>
  );
}

/* ================================================================ W3. Checks and fixes (deep) */
const RULES = [
  ["Clicks must use the ad server’s click macro. HTTPS only. File under 150 KB.", "Placement spec · Affinity full screen v12", "Ad ops", "Yes: swap in the click macro"],
  ["No profanity or slang on family-rated apps. English and Hindi word lists.", "Word lists EN·HI v7", "Trust and safety", "Yes: rewrite from approved alternatives"],
  ["Under 30% similarity to any ad in the competitor and stock library.", "Competitor library, refreshed daily", "Studio lead", "No: blocked above the limit"],
  ["Product shot and logo must match the brand’s files exactly. Position and size may change.", "Bombay Bun Co. brand guidelines v3", "Brand manager", "Yes: restore the original file"],
  ["Logo clear space at least 12 px. Brand colours and fonts only.", "Bombay Bun Co. brand guidelines v3", "Brand manager", "Yes: adjust spacing"],
  ["Logo inside this placement’s logo zone. Top-right corner kept clear for the app.", "Placement spec · Affinity article box v12", "Ad ops", "Yes: move into the logo zone"],
  ["Every price needs the approved terms line.", "Legal library v2", "Legal", "Yes: insert from the library only"],
];
function WChecks() {
  const [run, setRun] = useState(0);
  const [sel, setSel] = useState(-1);
  const [override, setOverride] = useState(false);
  const R = useCheckerRun(run);
  const show = sel >= 0 ? sel : R.phase === "scan" ? Math.max(0, R.scanIdx) : R.phase === "fix" ? R.fixIdx : 3;
  const rule = RULES[show];
  const log = [
    ["12:02", "Concept A v1 received from the Creative agent"],
    ...CHECKS.map(([t], k) => (R.found(k) ? [`12:0${2 + Math.floor(k / 3)}`, `${t}: ${FIXED.includes(k) ? "problem found" : "pass"}`, FIXED.includes(k) ? "bad" : "ok"] : null)).filter(Boolean),
    ...FIXED.map((k) => (R.fixedK(k) ? ["12:04", `${CHECKS[k][0]}: fixed automatically`, "ok"] : null)).filter(Boolean),
    ...(R.phase === "done" ? [["12:05", "v2 saved · all 7 checks re-run: pass", "ok"], ["12:05", "Sent to the Scoring agent"]] : []),
    ...(override ? [["12:06", "Override requested by AR: reason required, sent to studio lead"]] : []),
  ];
  return (
    <Frame compact color={COL.checker} icon="checker" eyebrow="Walkthrough 3 · Checks and fixes · Checker agent"
      title={<>Every check runs against a <em>rule someone owns.</em></>}
      sub="Watch the Checker agent find, fix and re-check. Click any check to see the exact rule, where it comes from, who owns it, and what it is allowed to fix."
      sideTitle="What you’re seeing"
      side={["Each check runs against a versioned rulebook: brand guidelines, placement specs, word lists, the legal library.", "Fixes happen in plain view, then every check re-runs on the new version.", "Overrides need a reason and the rule owner’s OK, and they are logged."]}
      outcome="Rules are explicit and owned, so the agent’s decisions can be trusted and audited.">
      <AppShell active={2} crumb="Checks">
        <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 8, padding: 10, height: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 12, color: UI.sub }}>Concept A · {R.phase === "done" ? "v2, all checks pass" : "v1, checking"}</span>
            <button onClick={() => { setRun((x) => x + 1); setSel(-1); setOverride(false); }} style={{ border: `1px solid ${UI.line}`, background: UI.surface, borderRadius: 7, padding: "4px 10px", fontSize: 11.5, fontWeight: 600, cursor: "pointer" }}>Run again</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "190px 1fr 240px", gap: 10, minHeight: 0 }}>
            <Panel title="Checks" right={<span style={{ fontSize: 10.5, color: UI.faint }}>{R.phase === "scan" ? "1 · Find" : R.phase === "fix" ? "2 · Fix" : R.phase === "recheck" ? "3 · Re-check" : "Done"}</span>}>
              <div style={{ padding: 6, display: "grid", gap: 2 }}>
                {CHECKS.map(([t], k) => {
                  const st = R.status(k);
                  return (
                    <button key={t} onClick={() => setSel(k)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, border: 0, borderRadius: 7, padding: "6px 8px", cursor: "pointer", textAlign: "left", background: show === k ? "#eceefe" : "transparent" }}>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>{t}</span>
                      <span style={{ fontSize: 10.5, fontWeight: 700, color: statusColor(st), whiteSpace: "nowrap", animation: st.endsWith("…") ? "blink 1s infinite" : "none" }}>{st}</span>
                    </button>
                  );
                })}
              </div>
            </Panel>
            <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 8, minHeight: 0, justifyItems: "center" }}>
              <div style={{ width: 250, position: "relative" }}>
                <motion.div animate={{ opacity: R.adFixed ? 0 : 1 }} transition={{ duration: 0.6 }}><HotAd state="draft" showZone={show === 5 && !R.adFixed} box={!R.adFixed ? CHECKS[show][4] : null} color={R.phase === "fix" ? COL.creative : COL.checker} /></motion.div>
                <motion.div style={{ position: "absolute", inset: 0 }} animate={{ opacity: R.adFixed ? 1 : 0 }} transition={{ duration: 0.6 }}><HotAd state="fixed" box={R.adFixed && sel >= 0 ? CHECKS[show][5] : null} color="#148a5b" /></motion.div>
              </div>
              <div style={{ width: "100%", transform: "scale(.92)", transformOrigin: "top center" }}>
                {sel < 0 && R.phase === "scan" && R.scanIdx >= 0 && <ScanViz k={R.scanIdx} done={R.found(R.scanIdx)} />}
                {sel < 0 && R.phase === "fix" && <FixViz k={R.fixIdx} />}
                {sel < 0 && R.phase === "recheck" && <Note color={COL.insights}><b>Fixes applied as v2.</b> Re-running all seven checks…</Note>}
                {(sel >= 0 || R.phase === "done") && <Note color={R.phase === "done" ? "#148a5b" : COL.checker}><b>{CHECKS[show][0]}:</b> {CHECKS[show][2]} {R.phase === "done" && <span className="ok">{CHECKS[show][3]}</span>}</Note>}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 8, minHeight: 0 }}>
              <Panel title="Rule" right={<Chip tone="blue">{rule[1].split(" · ")[0].split(" v")[0]}</Chip>}>
                <div style={{ padding: 10, display: "grid", gap: 6, fontSize: 12 }}>
                  <span style={{ lineHeight: 1.45 }}>{rule[0]}</span>
                  {[["Source", rule[1]], ["Owner", rule[2]], ["Auto-fix", rule[3]]].map(([a2, b2]) => (
                    <div key={a2} style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 6 }}><span style={{ color: UI.faint }}>{a2}</span><span>{b2}</span></div>
                  ))}
                  <button onClick={() => setOverride(true)} disabled={override} style={{ justifySelf: "start", border: `1px solid ${UI.line}`, background: override ? "#f3f2ff" : UI.surface, color: override ? UI.accent : UI.text, borderRadius: 7, padding: "4px 9px", fontSize: 11.5, fontWeight: 600, cursor: "pointer" }}>{override ? "Override sent for approval" : "Override with a reason"}</button>
                </div>
              </Panel>
              <SyncLog title="Audit log" lines={log} />
            </div>
          </div>
        </div>
      </AppShell>
    </Frame>
  );
}

/* ================================================================ W7. Trafficking (deep) */
const TRAF = [
  { v: "Full screen · English", id: "AD-0042-IN320", dest: "Affinity ad server", obj: "LI-01 · Full screen · match nights", why: "320×480 · English · match nights", pid: "AFF-883104", assoc: "Even · 1 of 3", flow: "ok" },
  { v: "Full screen · Hindi", id: "AD-0042-IN320-HI", dest: "Affinity ad server", obj: "LI-03 · Hindi-language apps", why: "320×480 · Hindi", pid: "AFF-883105", assoc: "Even · 1 of 2", flow: "ok" },
  { v: "Article box · DCO template", id: "TPL-0042", dest: "Affinity ad server", obj: "LI-02 · Article box · all week", why: "300×250 · template", pid: "AFF-883110", assoc: "Single · builds per viewer", flow: "ok" },
  { v: "Homepage strip", id: "AD-0042-BN320", dest: "Affinity ad server", obj: "LI-04 · Homepage strip", why: "320×50", pid: "AFF-883112", assoc: "Single", flow: "brand" },
  { v: "Instagram Story · English", id: "AD-0042-IG916", dest: "Meta Ads", obj: "Ad set · Mumbai 18–30 · Stories", why: "9:16 · English", pid: "META 2384…07", assoc: "Ad 1 of 2 in the ad set", flow: "reject" },
  { v: "YouTube pre-roll", id: "AD-0042-YT15", dest: "Google Ads", obj: "Ad group · Match nights · 15 s", why: "15 s video", pid: "GADS 6915…22", assoc: "Optimised by the platform", flow: "ok" },
];
const STEPS = ["Booking imported", "Matched", "Uploaded", "Platform review", "Associated", "Live"];
function trafState(row, t, j) {
  // t: half-second ticks. Each row starts a little later. Returns [stepIndex, label, tone]
  const s = t - j * 2;
  if (row.flow === "brand" && s < 26) return s < 4 ? [1, "Matched", "grey"] : [1, "Waiting for brand OK", "violet"];
  if (row.flow === "brand") s;
  if (s < 2) return [0, "Booking imported", "grey"];
  if (s < 5) return [1, "Matched", "grey"];
  if (s < 8) return [2, "Uploading…", "blue"];
  if (row.flow === "reject") {
    if (s < 12) return [3, "In platform review", "amber"];
    if (s < 17) return [3, "Rejected: landing page didn’t load", "red"];
    if (s < 21) return [3, "Fixed · resubmitted", "amber"];
  } else if (s < 12) return [3, "In platform review", "amber"];
  if (s < (row.flow === "reject" ? 24 : 14)) return [4, "Associated", "blue"];
  return [5, "Live", "green"];
}
function WTrafficking() {
  const [t, setT] = useState(0);
  const [sel, setSel] = useState(4);
  useEffect(() => { const id = setInterval(() => setT((x) => x + 1), 500); return () => clearInterval(id); }, []);
  const r = TRAF[sel];
  const [stepIdx, label, tone] = trafState(r, t, sel);
  const time = (n) => `12:${String(10 + n).padStart(2, "0")}`;
  const lines = [["12:08", "Booking imported from the OMS: order BB-0412, 4 line items"], ["12:08", "Missing Meta ad set created with ad ops’ approval"]];
  TRAF.forEach((row, j) => {
    const [si, lb] = trafState(row, t, j);
    if (si >= 2) lines.push([time(j), `${row.id} uploaded to ${row.dest} · ${row.pid}`]);
    if (row.flow === "reject" && lb.startsWith("Rejected")) lines.push([time(j + 3), `Meta review: rejected, landing page didn’t load on mobile`, "bad"]);
    if (row.flow === "reject" && si >= 3 && (lb.startsWith("Fixed") || si >= 4)) lines.push([time(j + 4), "Landing link fixed (UTM typo) · resubmitted for review"]);
    if (si >= 4) lines.push([time(j + 5), `${row.id} attached to ${row.obj.split(" · ")[0]} · ${row.assoc}`, "ok"]);
    if (row.flow === "brand" && lb.startsWith("Waiting")) lines.push([time(j + 1), `${row.id}: held until the brand approves the version without the product shot`]);
  });
  const live = TRAF.filter((row, j) => trafState(row, t, j)[0] === 5).length;
  return (
    <Frame compact color={COL.placement} icon="placement" eyebrow="Walkthrough 7 · Trafficking · Placement agent"
      title={<>From approved versions to <em>live line items</em>, step by step.</>}
      sub="Line items already exist from the booking. Each version is matched to one, uploaded, reviewed by that platform, attached with a rotation rule, then goes live. Assumes Affinity’s apps are served from its own ad server. Click a row to follow it."
      sideTitle="What you’re seeing"
      side={["Line items come from the booking (OMS); only missing ones are created, with ad ops’ approval.", "Every platform reviews ads itself. Rejections come back with a reason and are fixed and resubmitted.", "Our ad ID is mapped to each platform’s own ID, so reporting joins up later."]}
      outcome="Trafficking is a tracked job with clear states, so nothing is lost between systems.">
      <AppShell active={6} crumb="Trafficking">
        <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 8, padding: 10, height: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, color: UI.sub }}>Line items from the booking · versions from step 6</span>
            <span style={{ display: "flex", gap: 6 }}><Chip tone="green">{live} of {TRAF.length} live</Chip><Chip>Order BB-0412</Chip></span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1.45fr 1fr", gap: 10, minHeight: 0 }}>
            <Panel title="Versions → destinations">
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1.25fr 1fr", gap: 8, padding: "6px 10px", fontSize: 10.5, color: UI.faint, borderBottom: `1px solid ${UI.line}` }}>
                  <span>Version</span><span>Destination</span><span>Status</span>
                </div>
                {TRAF.map((row, j) => {
                  const [si, lb, tn] = trafState(row, t, j);
                  return (
                    <button key={row.id} onClick={() => setSel(j)} style={{ display: "grid", gridTemplateColumns: "1.15fr 1.25fr 1fr", gap: 8, alignItems: "center", width: "100%", border: 0, textAlign: "left", padding: "7px 10px", cursor: "pointer", background: sel === j ? "#f3f2ff" : "transparent", borderBottom: `1px solid ${UI.line}` }}>
                      <span><b style={{ display: "block", fontSize: 12 }}>{row.v}</b><span style={{ fontFamily: "var(--mono)", fontSize: 10, color: UI.faint }}>{row.id}</span></span>
                      <span><span style={{ display: "block", fontSize: 11.5 }}>{row.obj}</span><span style={{ fontSize: 10.5, color: UI.faint }}>{row.dest}</span></span>
                      <span style={{ display: "grid", gap: 3 }}>
                        <span style={{ display: "flex", gap: 2 }}>{STEPS.map((_, q) => <i key={q} style={{ flex: 1, height: 4, borderRadius: 2, background: q < si ? "#14804f" : q === si ? ({ red: "#c2412d", amber: "#d98a12", violet: "#6c5ce7", green: "#14804f" }[tn] || "#2f6fde") : "#e8eaf0" }} />)}</span>
                        <Chip tone={tn}>{lb}</Chip>
                      </span>
                    </button>
                  );
                })}
              </div>
            </Panel>
            <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 8, minHeight: 0 }}>
              <Panel title={r.v} right={<Chip tone={tone}>{label}</Chip>}>
                <div style={{ padding: 10, display: "grid", gap: 6, fontSize: 11.8 }}>
                  {[["Our ID", r.id], ["Platform ID", stepIdx >= 2 ? r.pid : "after upload"], ["Goes to", `${r.dest} · ${r.obj}`], ["Matched on", r.why], ["Rotation", r.assoc]].map(([a2, b2]) => (
                    <div key={a2} style={{ display: "grid", gridTemplateColumns: "72px 1fr", gap: 6 }}><span style={{ color: UI.faint }}>{a2}</span><span style={{ fontFamily: a2.includes("ID") ? "var(--mono)" : undefined }}>{b2}</span></div>
                  ))}
                  <div style={{ display: "flex", gap: 3, marginTop: 4 }}>
                    {STEPS.map((s2, q) => <span key={s2} style={{ flex: 1, textAlign: "center", fontSize: 9.5, fontWeight: 700, padding: "3px 2px", borderRadius: 5, background: q < stepIdx ? "#e7f6ee" : q === stepIdx ? UI.text : "#f1f2f6", color: q < stepIdx ? "#14804f" : q === stepIdx ? "#fff" : UI.faint }}>{s2}</span>)}
                  </div>
                </div>
              </Panel>
              <SyncLog lines={lines.slice(-9)} />
            </div>
          </div>
        </div>
      </AppShell>
    </Frame>
  );
}

/* ================================================================ W8. Delivery monitoring (deep) */
const PACE0 = {
  "LI-01": { goal: "12 lakh views", done: 62, pace: "On pace", tone: "green", share: [52, 26, 22] },
  "LI-02": { goal: "16 lakh views", done: 58, pace: "On pace", tone: "green", share: [100] },
  "LI-03": { goal: "4 lakh views", done: 41, pace: "Behind", tone: "amber", share: [50, 50] },
  "LI-04": { goal: "8 lakh views", done: 70, pace: "Ahead", tone: "blue", share: [100] },
};
function WDelivery() {
  const [sel, setSel] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const [widened, setWidened] = useState(false);
  const [paused, setPaused] = useState({});
  const [log, setLog] = useState([["09:00", "Daily sync with the ad server: 4 line items, 7 creatives"], ["09:02", "Meta ad approved after resubmission (40 min)", "ok"]]);
  const add = (txt, tone) => setLog((l) => [...l, [new Date().toTimeString().slice(0, 5), txt, tone]]);
  const L = LINE_ITEMS[sel];
  const P = { ...PACE0[L.id] };
  if (L.id === "LI-01" && swapped) P.share = [30, 50, 20];
  if (L.id === "LI-03" && widened) { P.pace = "On pace (forecast)"; P.tone = "green"; }
  const alerts = [
    !swapped && ["LI-01", "Concept A is tiring: click-through down 30% since day 6, once people saw it 4+ times.", "Make Concept B the lead", () => { setSwapped(true); setSel(0); add("LI-01 weights updated on the ad server: A 30% · B 50% · C 20%", "ok"); }],
    !widened && ["LI-03", "Behind pace: Hindi-language app inventory is smaller in Mumbai.", "Add Pune to targeting", () => { setWidened(true); setSel(2); add("LI-03 targeting updated: Mumbai + Pune · forecast back on pace", "ok"); }],
  ].filter(Boolean);
  return (
    <Frame compact color={COL.placement} icon="live" eyebrow="Walkthrough 8 · Delivery · Placement agent"
      title={<>Live delivery: <em>spot problems early and fix them in place.</em></>}
      sub="Each line item’s pacing, each creative’s share, and alerts with a one-click fix. Every change is pushed to the ad server and logged. Try the alerts."
      sideTitle="What you’re seeing"
      side={["Pacing per line item against the booked goal.", "Alerts for fatigue and under-delivery, each with a suggested fix.", "Pause a creative or change weights; the ad server updates and the change is logged."]}
      outcome="Ad ops fixes delivery in minutes, with the reason and the change on record.">
      <AppShell active={7} crumb="Delivery">
        <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 8, padding: 10, height: "100%" }}>
          <span style={{ fontSize: 12, color: UI.sub }}>Day 9 of 21 · synced with the ad server 5 min ago</span>
          <div style={{ display: "grid", gridTemplateColumns: "230px 1fr 250px", gap: 10, minHeight: 0 }}>
            <Panel title="Line items">
              <div>
                {LINE_ITEMS.map((x, j) => {
                  const p = { ...PACE0[x.id] };
                  if (x.id === "LI-03" && widened) { p.pace = "On pace"; p.tone = "green"; }
                  return (
                    <button key={x.id} onClick={() => setSel(j)} style={{ display: "grid", gap: 4, width: "100%", border: 0, textAlign: "left", padding: "8px 10px", cursor: "pointer", background: sel === j ? "#f3f2ff" : "transparent", borderBottom: `1px solid ${UI.line}` }}>
                      <span style={{ display: "flex", justifyContent: "space-between", gap: 6 }}><b style={{ fontSize: 12 }}>{x.name}</b><Chip tone={p.tone}>{p.pace}</Chip></span>
                      <span style={{ height: 5, borderRadius: 3, background: UI.canvas, overflow: "hidden" }}><motion.span initial={{ width: 0 }} animate={{ width: `${p.done}%` }} transition={{ duration: 0.8, delay: j * 0.1 }} style={{ display: "block", height: "100%", background: p.tone === "amber" ? "#d98a12" : "#14804f" }} /></span>
                      <span style={{ fontSize: 10.5, color: UI.faint }}>{x.id} · {p.done}% of {p.goal}</span>
                    </button>
                  );
                })}
              </div>
            </Panel>
            <AnimatePresence mode="wait">
              <motion.div key={sel + String(swapped) + String(widened)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} style={{ minHeight: 0 }}>
                <Panel title={`${L.id} · ${L.name}`} right={<Chip tone={P.tone}>{P.pace}</Chip>} style={{ height: "100%" }}>
                  <div style={{ padding: 10, display: "grid", gap: 8, fontSize: 12 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "62px 1fr", gap: "3px 8px" }}>
                      <span style={{ color: UI.faint }}>Targeting</span><span>{L.id === "LI-03" && widened ? "App language: Hindi, Mumbai + Pune, 18–30" : L.target.join(", ")}</span>
                      <span style={{ color: UI.faint }}>Rotation</span><span>{L.id === "LI-01" && swapped ? "Manual weights (set by ops)" : L.rotation}</span>
                    </div>
                    <span style={{ color: UI.faint, fontSize: 11 }}>Creatives · share of views</span>
                    {L.creatives.map(([id, label, copy], j) => {
                      const off = paused[id];
                      return (
                        <div key={id} style={{ display: "grid", gridTemplateColumns: "40px 1fr 34px 54px", gap: 8, alignItems: "center", opacity: off ? 0.45 : 1 }}>
                          <div style={{ width: 38 }}><Ad size="mrec" state="final" copy={copy} style={{ boxShadow: "none", borderRadius: 3 }} /></div>
                          <span style={{ display: "grid", gap: 3 }}>
                            <b style={{ fontSize: 11.5 }}>{label}</b>
                            <span style={{ height: 5, borderRadius: 3, background: UI.canvas, overflow: "hidden" }}><motion.span initial={{ width: 0 }} animate={{ width: `${off ? 0 : P.share[j]}%` }} transition={{ duration: 0.8 }} style={{ display: "block", height: "100%", background: COL.placement }} /></span>
                          </span>
                          <span style={{ fontSize: 11.5, textAlign: "right" }}>{off ? "0%" : `${P.share[j]}%`}</span>
                          <button onClick={() => { setPaused((p) => ({ ...p, [id]: !off })); add(`${id} ${off ? "resumed" : "paused"} on the ad server by MK`, off ? "ok" : undefined); }} style={{ border: `1px solid ${UI.line}`, background: UI.surface, borderRadius: 6, fontSize: 10.5, fontWeight: 600, padding: "3px 0", cursor: "pointer" }}>{off ? "Resume" : "Pause"}</button>
                        </div>
                      );
                    })}
                    <div style={{ borderTop: `1px solid ${UI.line}`, paddingTop: 6, display: "flex", justifyContent: "space-between" }}><span style={{ color: UI.faint }}>Delivered</span><b>{P.done}% of {P.goal} · day 9 of 21</b></div>
                  </div>
                </Panel>
              </motion.div>
            </AnimatePresence>
            <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 8, minHeight: 0 }}>
              <Panel title={`Alerts · ${alerts.length}`}>
                <div style={{ padding: 8, display: "grid", gap: 8 }}>
                  {alerts.length === 0 && <span style={{ fontSize: 12, color: "#14804f", fontWeight: 600 }}>✓ No open alerts</span>}
                  {alerts.map(([li, txt, act, fn]) => (
                    <motion.div key={li} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: "grid", gap: 6, padding: 8, borderRadius: 8, background: "#fff8ec", border: "1px solid #f3dcae" }}>
                      <span style={{ fontSize: 11.5 }}><b>{li}</b> · {txt}</span>
                      <button onClick={fn} style={{ justifySelf: "start", border: 0, borderRadius: 6, background: UI.text, color: "#fff", fontSize: 11, fontWeight: 700, padding: "4px 9px", cursor: "pointer" }}>{act}</button>
                    </motion.div>
                  ))}
                </div>
              </Panel>
              <SyncLog lines={log.slice(-6)} />
            </div>
          </div>
        </div>
      </AppShell>
    </Frame>
  );
}

/* ================================================================ W5. Reports */
function Spark({ d, c }) {
  return <svg viewBox="0 0 80 24" width="80" height="24"><path d={d} fill="none" stroke={c} strokeWidth="2" /></svg>;
}
function WReports() {
  const [type, setType] = useState("performance");
  const board = [
    ["A", {}, "Dinner’s sorted.", "1.6%", "1,420", "M0 8 L13 7 L26 6 L40 7 L53 9 L66 15 L80 18"],
    ["D", { kicker: "Lunch break?", headline: "Lunch, sorted.", price: "₹149", priceLabel: "LUNCH", light: true, badge: true }, "Lunch, sorted.", "1.3%", "890", "M0 12 L13 11 L26 10 L40 10 L53 9 L66 9 L80 8"],
    ["B", { headline: "Two burgers. One price.", badge: false }, "Two burgers. One price.", "1.1%", "560", "M0 12 L13 13 L26 13 L40 14 L53 14 L66 15 L80 16"],
    ["C", { kicker: "Hungry?", headline: "Hot in 30.", light: true, badge: false }, "Hot in 30.", "0.8%", "310", "M0 14 L13 15 L26 16 L40 16 L53 17 L66 18 L80 19"],
  ];
  return (
    <Frame compact color={COL.insights} icon="insights" eyebrow="Walkthrough 9 · Reports · Insights agent"
      title={<>The report speaks the <em>campaign’s language.</em></>}
      sub="Performance and branding campaigns show different numbers. Below them, every creative is ranked, with its trend and what made it work."
      sideTitle="What you’re seeing"
      side={["Numbers chosen for the campaign type.", "A creative leaderboard with trend lines, so fatigue is easy to spot.", "One click sends the learnings into the next brief."]}
      outcome="Results that go straight into the next brief.">
      <AppShell active={8} crumb="Reports">
        <div style={{ display: "grid", gridTemplateRows: "auto auto 1fr", gap: 10, padding: 12, height: "100%" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div className="switch2" style={{ transform: "scale(.85)", transformOrigin: "left center" }}>
              <span className="knob" style={{ transform: type === "branding" ? "translateX(100%)" : "translateX(0)" }} />
              <button className={type === "performance" ? "on" : ""} onClick={() => setType("performance")}>Performance</button>
              <button className={type === "branding" ? "on" : ""} onClick={() => setType("branding")}>Branding</button>
            </div>
            <span style={{ marginLeft: "auto", fontSize: 12, color: UI.faint }}>Campaign to date · all platforms</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 8 }}>
            {CAPTURE[type].map(([a, b]) => (
              <motion.div key={type + a} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} style={{ background: UI.surface, border: `1px solid ${UI.line}`, borderRadius: 10, padding: "8px 10px" }}>
                <div style={{ fontSize: 11, color: UI.faint }}>{a}</div>
                <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 18 }}>{b}</div>
              </motion.div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 10, minHeight: 0 }}>
            <Panel title="Creative leaderboard" right={<span style={{ fontSize: 11, color: UI.faint }}>CTR · orders · 7-day trend</span>}>
              <div>
                {board.map(([v, copy, h, ctr, ord, d], j) => (
                  <div key={v} style={{ display: "grid", gridTemplateColumns: "18px 64px 1fr 50px 50px 80px", gap: 10, alignItems: "center", padding: "6px 12px", borderBottom: `1px solid ${UI.line}` }}>
                    <b style={{ color: j === 0 ? COL.insights : UI.faint }}>{j + 1}</b>
                    <div style={{ width: 60 }}><Ad size="mrec" state="final" copy={copy} style={{ boxShadow: "none", borderRadius: 3 }} /></div>
                    <span style={{ fontSize: 12.5 }}><b>{v}</b> · {h}</span>
                    <span style={{ fontSize: 12.5 }}>{ctr}</span>
                    <span style={{ fontSize: 12.5 }}>{ord}</span>
                    <Spark d={d} c={j === 0 ? COL.insights : "#b9bfd0"} />
                  </div>
                ))}
              </div>
            </Panel>
            <Panel title="What made the difference">
              <div style={{ padding: 12, display: "grid", gap: 8 }}>
                {[["Headline", "Match-night line", 45], ["Offer", "Price badge", 24], ["Key visual", "Food close-up", 22], ["Format", "Scratch card", 31]].map(([a, b, v]) => (
                  <div key={a}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5 }}><span><b>{a}</b> <span style={{ color: UI.faint }}>{b}</span></span><b>+{v}%</b></div>
                    <div style={{ height: 6, borderRadius: 4, background: UI.canvas, marginTop: 3 }}><motion.div initial={{ width: 0 }} animate={{ width: `${(v / 45) * 100}%` }} transition={{ duration: 0.8 }} style={{ height: "100%", borderRadius: 4, background: COL.insights }} /></div>
                  </div>
                ))}
                <div style={{ fontSize: 12, color: "#b23a26", background: "#fff3f0", padding: 8, borderRadius: 8 }}>Version A is tiring: click-through down 30% since day 6. Refresh due.</div>
              </div>
            </Panel>
          </div>
        </div>
      </AppShell>
    </Frame>
  );
}

export const WALK = [
  { id: "w-brief", label: "1 · Brief", C: WBrief, notes: ["Booking and brief: line items come from the booking; the brief is turned into a numbered campaign setup. Product shot and logo arrive locked."] },
  { id: "w-agents", label: "2 · Agents", C: WAgents, notes: ["The agents run in order: draft three concepts, check and fix the chosen one, score it."] },
  { id: "w-checks", label: "3 · Checks", C: WChecks, notes: ["Deep screen. Find, fix, re-check, with the rulebook behind every check: source, owner, version, what it may fix.", "Overrides need a reason and the rule owner’s OK; everything is in the audit log.", "If asked ‘who maintains the rules?’: brand guidelines by the brand manager, placement specs by ad ops, word lists by trust and safety, legal by legal."] },
  { id: "w-studio", label: "4 · Studio", C: WStudio, notes: ["Edit by describing a change; checks re-run; then comments with @mentions. The ops comment explains why the strip needs the brand’s OK."] },
  { id: "w-review", label: "5 · Review", C: WReview, notes: ["Compare versions, approval chain, comments. The brand approves the master and any exceptions; the other versions inherit that approval."] },
  { id: "w-versions", label: "6 · Versions", C: WVersions, notes: ["Every version for every placement and language, checked against its platform spec and exported in that platform’s format. Nothing is sent yet."] },
  { id: "w-traffic", label: "7 · Trafficking", C: WTrafficking, notes: ["Deep screen. Line items come from the booking; versions are matched, uploaded, reviewed by each platform, attached with a rotation rule, then go live.", "Watch the Instagram row: Meta rejects it (landing page didn’t load), the link is fixed, it is resubmitted and approved. On Meta, any change to a creative triggers a fresh review.", "Every version keeps our ID mapped to the platform’s own ID, which is what makes reporting join up."] },
  { id: "w-delivery", label: "8 · Delivery", C: WDelivery, notes: ["Deep screen. Pacing per line item, creative share, alerts with one-click fixes (make Concept B the lead; add Pune), pause and resume, all pushed to the ad server and logged."] },
  { id: "w-reports", label: "9 · Reports", C: WReports, notes: ["Type-aware numbers, creative leaderboard, element lift, fatigue."] },
];
