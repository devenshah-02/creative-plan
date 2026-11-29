import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Ad from "../components/Ad.jsx";
import { Frame, Icon, Reveal, useSteps, ease } from "../components/ui.jsx";
import { COL, CAPTURE } from "./story.jsx";

/* ---------- product UI kit (scoped to the walkthrough) ---------- */
const UI = {
  surface: "#ffffff", canvas: "#f4f5f8", line: "#e7e9ef", text: "#14161f", sub: "#5d6377", faint: "#9298aa", accent: "#4f46e5",
};
const RAIL = [["brief", "Brief"], ["creative", "Studio"], ["checker", "Review"], ["placement", "Delivery"], ["insights", "Reports"]];

function Lock({ small }) {
  return (
    <svg width={small ? 11 : 13} height={small ? 11 : 13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
  );
}
function Avatar({ ini, c, size = 24, ring = true }) {
  return <span style={{ width: size, height: size, borderRadius: "50%", background: c, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: size * 0.4, fontWeight: 700, boxShadow: ring ? "0 0 0 2px #fff" : "none", flex: "none" }}>{ini}</span>;
}
const TEAM = [["AR", COL.creative], ["MK", COL.placement], ["SV", COL.insights], ["PD", COL.people]];

function AppShell({ active, crumb, children }) {
  return (
    <div className="appwrap" style={{ height: "100%" }}>
    <div className="mobilehint">Swipe sideways to see the whole screen. Best viewed on a laptop.</div>
    <div className="appshell" style={{ height: "100%", display: "grid", gridTemplateRows: "44px 1fr", borderRadius: 16, overflow: "hidden", background: UI.surface, boxShadow: `0 0 0 1px ${UI.line}, 0 20px 50px rgba(30,35,70,.12)`, fontSize: 13, color: UI.text }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderBottom: `1px solid ${UI.line}` }}>
        <span style={{ width: 22, height: 22, borderRadius: 7, background: "conic-gradient(from 200deg,#0e9f8e,#2f6fde,#6c5ce7,#d6418f,#e0533d,#e08a10,#0e9f8e)" }} />
        <b style={{ fontSize: 13.5 }}>Affinity Creative</b>
        <span style={{ color: UI.faint }}>/</span><span style={{ color: UI.sub }}>Bombay Bun Co.</span>
        <span style={{ color: UI.faint }}>/</span><span style={{ color: UI.sub }}>Match-night combo</span>
        <span style={{ color: UI.faint }}>/</span><b>{crumb}</b>
        <span style={{ marginLeft: "auto", padding: "5px 12px", borderRadius: 8, background: UI.canvas, color: UI.faint, fontSize: 12.5 }}>Search assets, briefs, people</span>
        <span style={{ display: "flex" }}>{TEAM.map(([i, c], j) => <span key={i} style={{ marginLeft: j ? -6 : 0 }}><Avatar ini={i} c={c} size={24} /></span>)}</span>
        <span style={{ padding: "5px 12px", borderRadius: 8, background: UI.text, color: "#fff", fontWeight: 600, fontSize: 12.5 }}>Share</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "64px 1fr", minHeight: 0 }}>
        <div style={{ borderRight: `1px solid ${UI.line}`, padding: "10px 6px", display: "grid", gap: 4, alignContent: "start", background: "#fafbfc" }}>
          {RAIL.map(([ic, name], j) => (
            <div key={name} style={{ display: "grid", justifyItems: "center", gap: 3, padding: "8px 0", borderRadius: 10, background: j === active ? "#eceefe" : "transparent", color: j === active ? UI.accent : UI.faint }}>
              <span style={{ width: 18 }}><Icon name={ic} /></span>
              <span style={{ fontSize: 10.5, fontWeight: 600 }}>{name}</span>
            </div>
          ))}
        </div>
        <div style={{ minHeight: 0, overflow: "hidden", background: UI.canvas }}>{children}</div>
      </div>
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
  const n = useSteps([600, 1200, 1800, 2400, 3000, 3700, 4500]);
  const fields = [
    [1, "Campaign type", <><Chip tone="amber">Performance</Chip> <span style={{ color: UI.faint }}>detected from “order” and “₹199”</span></>],
    [2, "Objective", "Orders on match nights"],
    [3, "Audience", "App users in Mumbai, 18–30"],
    [4, "Offer", <>₹199 combo <Chip tone="blue">Menu feed · COMBO-199</Chip></>],
    [5, "Flight", "Match nights, 3 weeks"],
  ];
  const deliver = [["Affinity apps", "Full screen 320×480 · Article 300×250 · Homepage 320×50"], ["Instagram", "Story 1080×1920"], ["YouTube", "15s pre-roll"], ["Google display", "300×250 · 320×50"]];
  return (
    <Frame color={COL.insights} icon="brief" eyebrow="Walkthrough 1 · Brief"
      title={<>The brief turns into a <em>campaign setup</em>, line by line.</>}
      sub="The account manager drops in the brand’s email. Each detail is pulled into the setup and numbered back to the line it came from."
      sideTitle="What you’re seeing"
      side={["Every field links back to the line in the brief it came from.", "Campaign type is detected, and can be changed in one click.", <><b>Brand assets come in locked:</b> the product shot and logo can be placed and resized, never retouched.</>]}
      outcome="One clean setup that every agent and every person works from.">
      <AppShell active={0} crumb="Brief">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 12, padding: 12, height: "100%" }}>
          <Panel title="Email from Bombay Bun Co." right={<span style={{ color: UI.faint, fontSize: 11.5 }}>Mon, 10:04 am</span>}>
            <div style={{ padding: 12, fontSize: 13, lineHeight: 1.7, color: UI.sub }}>
              Hi team, we’re launching a <Hl n={4} on={n >= 4}>match-night combo at ₹199</Hl> in Mumbai. We want <Hl n={3} on={n >= 3}>app users aged 18–30</Hl> to <Hl n={2} on={n >= 2}>order on match nights</Hl> <Hl n={5} on={n >= 5}>for the next three weeks</Hl>. We need a full-screen app ad, an article box, a homepage strip and a 15-second video, plus Instagram and YouTube. Use our product photo and logo exactly as attached. Keep it family-safe and show the price with terms.
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>
                {[["product_shot.png", true], ["logo.svg", true], ["brand_guidelines_v3.pdf", false], ["legal_copy.docx", false]].map(([f, l]) => (
                  <span key={f} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 8px", border: `1px solid ${UI.line}`, borderRadius: 7, fontSize: 12, color: UI.text }}>
                    {f}{l && <Reveal show={n >= 6} style={{ display: "inline-flex" }}><Chip tone="red"><Lock small /> Locked</Chip></Reveal>}
                  </span>
                ))}
              </div>
            </div>
          </Panel>
          <Panel title="Campaign setup" right={<Chip tone="violet">Auto-filled · check and confirm</Chip>}>
            <div style={{ padding: "4px 12px", display: "grid" }}>
              {fields.map(([k, label, val]) => (
                <div key={label} style={{ display: "grid", gridTemplateColumns: "20px 110px 1fr", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: `1px solid ${UI.line}` }}>
                  <span style={{ color: UI.accent, fontWeight: 700, fontSize: 11 }}>{k}</span>
                  <span style={{ color: UI.faint, fontSize: 12 }}>{label}</span>
                  <Reveal show={n >= Math.min(k, 5)} y={4} style={{ fontSize: 13 }}>{val}</Reveal>
                </div>
              ))}
              <div style={{ padding: "8px 0 4px", color: UI.faint, fontSize: 12 }}>Deliverables</div>
              {deliver.map(([p, d], j) => (
                <Reveal key={p} show={n >= 6} y={4} style={{ display: "flex", gap: 8, alignItems: "baseline", padding: "3px 0", fontSize: 12.5, transitionDelay: `${j * 60}ms` }}>
                  <span style={{ width: 14, height: 14, borderRadius: 4, background: UI.accent, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 10 }}>✓</span>
                  <b style={{ minWidth: 100 }}>{p}</b><span style={{ color: UI.sub }}>{d}</span>
                </Reveal>
              ))}
              <Reveal show={n >= 7} style={{ display: "flex", justifyContent: "flex-end", paddingTop: 10 }}>
                <span style={{ padding: "7px 14px", borderRadius: 8, background: UI.text, color: "#fff", fontWeight: 600, fontSize: 12.5 }}>Create the master →</span>
              </Reveal>
            </div>
          </Panel>
        </div>
      </AppShell>
    </Frame>
  );
}

/* ================================================================ W2. Studio */
const LAYERS = [
  ["Background", "Stadium, night", [0, 0, 300, 250], null],
  ["Key visual", "Product shot", [146, 100, 152, 138], "brand"],
  ["Logo", "Bombay Bun Co.", [12, 16, 130, 30], "brand"],
  ["Kicker", "Match night?", [14, 60, 120, 22], null],
  ["Headline", "Dinner’s sorted.", [14, 82, 200, 30], null],
  ["Offer badge", "₹199 combo", [84, 134, 52, 52], "feed"],
  ["CTA", "Order now", [14, 186, 108, 38], null],
  ["Legal line", "From legal library", [12, 232, 200, 12], "library"],
];
function Inspector({ k }) {
  const [name, val, , lock] = LAYERS[k];
  const row = (a, b) => <div style={{ display: "grid", gridTemplateColumns: "78px 1fr", gap: 8, alignItems: "center", padding: "6px 0", fontSize: 12.5 }}><span style={{ color: UI.faint }}>{a}</span><span>{b}</span></div>;
  const swatches = <span style={{ display: "flex", gap: 5 }}>{["#2A1A12", "#F2B04A", "#B8432C", "#F7EBDD"].map((c, j) => <i key={c} style={{ width: 18, height: 18, borderRadius: 5, background: c, boxShadow: j === 3 ? `0 0 0 2px ${UI.accent}` : "inset 0 0 0 1px rgba(0,0,0,.1)" }} />)}</span>;
  return (
    <motion.div key={k} initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }} style={{ padding: 12, display: "grid", gap: 4 }}>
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
      {name === "Background" && <>
        {row("Source", "Studio edit, v3")}
        {row("Options", <span style={{ display: "flex", gap: 5 }}>{["#1E1412", "#F4E7D6", "#1B2747"].map((c, j) => <i key={c} style={{ width: 30, height: 22, borderRadius: 5, background: c, boxShadow: j === 0 ? `0 0 0 2px ${UI.accent}` : "inset 0 0 0 1px rgba(0,0,0,.1)" }} />)}</span>)}
      </>}
      {lock === "brand" && <>{row("Position", "Placement spec")}{row("Scale", "Free")}{row("Edit", <span style={{ color: UI.faint }}>Not allowed</span>)}</>}
      {name === "Offer badge" && <>{row("Price", "₹199")}{row("Label", "COMBO")}{row("Style", "Badge, from guidelines")}</>}
    </motion.div>
  );
}
function WStudio() {
  const [sel, setSel] = useState(-1);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (manual) return undefined;
    let k = 0; setSel(4);
    const order = [4, 1, 5, 2, 0, 6];
    const id = setInterval(() => { k = (k + 1) % order.length; setSel(order[k]); }, 2600);
    return () => clearInterval(id);
  }, [manual]);
  const k = sel < 0 ? 4 : sel;
  const [w, h] = [300, 250];
  const box = LAYERS[k][2];
  const boards = [["Master", "mrec", "300×250"], ["Full screen", "tall", "320×480"], ["Story", "story", "1080×1920"], ["Homepage", "strip", "320×50"], ["Pre-roll", "video", "16:9"]];
  return (
    <Frame color={COL.creative} icon="creative" eyebrow="Walkthrough 2 · Studio"
      title={<>The studio works on the master, <em>with the brand’s rules built in.</em></>}
      sub="Layers on the left, the artboard in the middle, settings on the right. Click a layer to see what can and can’t be changed."
      sideTitle="What you’re seeing"
      side={["Locked layers come from the brand: they can be placed, never retouched.", "Type and colour only offer what the brand guidelines allow.", "Every resize updates from the master, so changes are made once."]}
      outcome="The studio keeps full creative control, inside the brand’s guardrails.">
      <AppShell active={1} crumb="Studio">
        <div style={{ display: "grid", gridTemplateRows: "40px 1fr 96px", height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 12px", background: UI.surface, borderBottom: `1px solid ${UI.line}` }}>
            <Chip tone="green">v4 · approved</Chip><span style={{ color: UI.faint }}>100%</span>
            <span style={{ flex: 1, margin: "0 8px", padding: "5px 10px", borderRadius: 8, border: `1px solid ${UI.line}`, color: UI.faint, fontSize: 12.5 }}>Describe a change, e.g. “make the price bigger”</span>
            <Chip tone="violet">2 comments</Chip>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "180px 1fr 230px", minHeight: 0 }}>
            <div style={{ background: UI.surface, borderRight: `1px solid ${UI.line}`, padding: 8, display: "grid", gap: 2, alignContent: "start" }}>
              <span style={{ color: UI.faint, fontSize: 11.5, padding: "2px 6px 6px" }}>Layers</span>
              {LAYERS.map(([name, v, , lock], j) => (
                <button key={name} onClick={() => { setManual(true); setSel(j); }} style={{ display: "flex", alignItems: "center", gap: 6, border: 0, textAlign: "left", padding: "5px 8px", borderRadius: 7, cursor: "pointer", background: k === j ? "#eceefe" : "transparent", color: k === j ? UI.accent : UI.text }}>
                  <span style={{ flex: 1, minWidth: 0 }}><span style={{ display: "block", fontSize: 12.5, fontWeight: 600 }}>{name}</span>{k === j && <span style={{ display: "block", fontSize: 11, color: UI.faint, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v}</span>}</span>
                  {lock === "brand" && <span style={{ color: "#c2412d" }}><Lock small /></span>}
                  {lock === "feed" && <span style={{ fontSize: 10, color: "#2558c6", fontWeight: 700 }}>FEED</span>}
                </button>
              ))}
            </div>
            <div style={{ display: "grid", placeItems: "center", backgroundImage: "radial-gradient(rgba(20,22,31,.07) 1px, transparent 1px)", backgroundSize: "16px 16px" }}>
              <div style={{ width: 330, position: "relative" }}>
                <div style={{ fontSize: 11, color: UI.faint, marginBottom: 4 }}>Master · 300×250</div>
                <div style={{ position: "relative" }}>
                  <Ad size="mrec" state="final" style={{ borderRadius: 2 }} />
                  <motion.div layout transition={{ duration: 0.35, ease }} style={{ position: "absolute", left: `${(box[0] / w) * 100}%`, top: `${(box[1] / h) * 100}%`, width: `${(box[2] / w) * 100}%`, height: `${(box[3] / h) * 100}%`, border: `1.5px solid ${UI.accent}`, borderRadius: 2, pointerEvents: "none" }}>
                    {[[0, 0], [100, 0], [0, 100], [100, 100]].map(([x, y]) => <i key={`${x}${y}`} style={{ position: "absolute", left: `calc(${x}% - 4px)`, top: `calc(${y}% - 4px)`, width: 8, height: 8, background: "#fff", border: `1.5px solid ${UI.accent}`, borderRadius: 2 }} />)}
                    <span style={{ position: "absolute", left: 0, top: -20, background: UI.accent, color: "#fff", fontSize: 10.5, fontWeight: 600, padding: "1px 6px", borderRadius: 4, whiteSpace: "nowrap" }}>{LAYERS[k][0]}</span>
                  </motion.div>
                </div>
              </div>
            </div>
            <div style={{ background: UI.surface, borderLeft: `1px solid ${UI.line}`, minHeight: 0 }}>
              <AnimatePresence mode="wait"><Inspector k={k} /></AnimatePresence>
            </div>
          </div>
          <div style={{ background: UI.surface, borderTop: `1px solid ${UI.line}`, display: "flex", gap: 12, alignItems: "center", padding: "8px 12px", overflow: "hidden" }}>
            <span style={{ color: UI.faint, fontSize: 11.5, writingMode: "horizontal-tb", minWidth: 62 }}>Resizes</span>
            {boards.map(([label, size, dim], j) => (
              <div key={label} style={{ display: "grid", gap: 3, justifyItems: "center" }}>
                <div style={{ height: 56, display: "grid", placeItems: "center", padding: 3, borderRadius: 6, boxShadow: j === 0 ? `0 0 0 2px ${UI.accent}` : `0 0 0 1px ${UI.line}` }}>
                  <div style={{ width: { mrec: 62, tall: 33, story: 28, strip: 110, video: 88 }[size] }}><Ad size={size} state="final" style={{ boxShadow: "none", borderRadius: 2 }} /></div>
                </div>
                <span style={{ fontSize: 10.5, color: UI.sub }}>{label} · {dim} {j > 0 && <span style={{ color: "#14804f" }}>●</span>}</span>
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
    <Frame color={COL.people} icon="checker" eyebrow="Walkthrough 3 · Review and approval"
      title={<>The brand reviews a proof <em>with the reasons beside it.</em></>}
      sub="Checks and scores sit at the top. The two versions are compared side by side, and the approval chain shows exactly who is next."
      sideTitle="What you’re seeing"
      side={["Checks and both scores come with every proof.", "Compare versions side by side, with what changed called out.", "A clear approval chain: studio, brand, then legal if needed."]}
      outcome="Sign-off in one round, with every decision on record.">
      <AppShell active={2} crumb="Review">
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

/* ================================================================ W4. Delivery */
const ROWS = [
  ["tall", "Full screen", "Affinity apps", "320×480", "AD-0042-IN320", "Affinity ad server", "Live"],
  ["mrec", "Article box", "Affinity apps", "300×250", "AD-0042-MR300", "Affinity ad server", "Live"],
  ["strip", "Homepage", "Affinity apps", "320×50", "AD-0042-BN320", "Affinity ad server", "Live"],
  ["story", "Story", "Instagram", "1080×1920", "AD-0042-IG916", "Meta Ads", "Scheduled"],
  ["video", "Pre-roll", "YouTube", "15s", "AD-0042-YT15", "Google Ads", "Live"],
  ["mrec", "DCO template", "Affinity apps", "24 combinations", "TPL-0042", "Affinity ad server", "Live"],
];
function WDelivery() {
  const [sel, setSel] = useState(0);
  const r = ROWS[sel];
  return (
    <Frame color={COL.placement} icon="placement" eyebrow="Walkthrough 4 · Delivery"
      title={<>Trafficking without the spreadsheet: <em>every version, spec-checked and live.</em></>}
      sub="Each row is one placement. Click a row to see its spec check and where it was sent."
      sideTitle="What you’re seeing"
      side={["Every placement on every platform in one list.", "Spec checks run per placement before anything is sent.", "Each version keeps its ad ID on the ad server, so results come back clean."]}
      outcome="Ad ops stops resizing and re-uploading by hand.">
      <AppShell active={3} crumb="Delivery">
        <div style={{ display: "grid", gridTemplateColumns: "1.55fr 1fr", gap: 10, padding: 12, height: "100%" }}>
          <Panel title="Placements" right={<Chip tone="green">5 live · 1 scheduled</Chip>}>
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "44px 1.2fr 0.9fr 1.2fr 0.8fr", gap: 8, padding: "7px 12px", fontSize: 11, color: UI.faint, borderBottom: `1px solid ${UI.line}` }}>
                <span /><span>Placement</span><span>Size</span><span>Ad ID</span><span>Status</span>
              </div>
              {ROWS.map(([size, pl, platform, dim, id, , st], j) => (
                <button key={id} onClick={() => setSel(j)} style={{ display: "grid", gridTemplateColumns: "44px 1.2fr 0.9fr 1.2fr 0.8fr", gap: 8, alignItems: "center", width: "100%", border: 0, textAlign: "left", padding: "7px 12px", cursor: "pointer", background: sel === j ? "#f3f2ff" : "transparent", borderBottom: `1px solid ${UI.line}` }}>
                  <span style={{ width: 36, height: 30, display: "grid", placeItems: "center", overflow: "hidden" }}><span style={{ width: { tall: 20, story: 17, strip: 36, video: 36, mrec: 36 }[size] }}><Ad size={size} state="final" style={{ boxShadow: "none", borderRadius: 2 }} /></span></span>
                  <span><b style={{ display: "block", fontSize: 12.5 }}>{pl}</b><span style={{ fontSize: 11, color: UI.faint }}>{platform}</span></span>
                  <span style={{ fontSize: 12 }}>{dim}</span>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 11 }}>{id}</span>
                  <span><Chip tone={st === "Live" ? "green" : "amber"}>{st}</Chip></span>
                </button>
              ))}
            </div>
          </Panel>
          <AnimatePresence mode="wait">
            <motion.div key={sel} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} style={{ display: "grid", gap: 10, alignContent: "start" }}>
              <Panel title={`${r[1]} · ${r[2]}`}>
                <div style={{ padding: 12, display: "grid", gap: 10 }}>
                  <div style={{ display: "grid", placeItems: "center", background: UI.canvas, borderRadius: 8, padding: 10, minHeight: 130 }}>
                    <div style={{ width: { tall: 80, story: 70, strip: 240, video: 220, mrec: 180 }[r[0]] }}><Ad size={r[0]} state="final" /></div>
                  </div>
                  {(r[1] === "DCO template"
                    ? ["4 headlines × 3 backgrounds × 2 CTAs", "Offers bound to the menu feed", "Every part approved; every combination fit-checked"]
                    : ["Size and file weight within spec", "Logo inside this placement’s logo zone", "Click tracking carries the ad ID", "Product shot unchanged from the original"]
                  ).map((x) => <div key={x} style={{ fontSize: 12.5, display: "flex", gap: 6 }}><span style={{ color: "#14804f", fontWeight: 700 }}>✓</span>{x}</div>)}
                  <div style={{ fontSize: 12, color: UI.sub, borderTop: `1px solid ${UI.line}`, paddingTop: 8 }}>Sent to <b>{r[5]}</b> via API · ID <span style={{ fontFamily: "var(--mono)" }}>{r[4]}</span></div>
                </div>
              </Panel>
            </motion.div>
          </AnimatePresence>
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
    <Frame color={COL.insights} icon="insights" eyebrow="Walkthrough 5 · Reports"
      title={<>The report speaks the <em>campaign’s language.</em></>}
      sub="Performance and branding campaigns show different numbers. Below them, every creative is ranked, with its trend and what made it work."
      sideTitle="What you’re seeing"
      side={["Numbers chosen for the campaign type.", "A creative leaderboard with trend lines, so fatigue is easy to spot.", "One click sends the learnings into the next brief."]}
      outcome="Results that go straight into the next brief.">
      <AppShell active={4} crumb="Reports">
        <div style={{ display: "grid", gridTemplateRows: "auto auto 1fr", gap: 10, padding: 12, height: "100%" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div className="switch2" style={{ transform: "scale(.85)", transformOrigin: "left center" }}>
              <span className="knob" style={{ transform: type === "branding" ? "translateX(100%)" : "translateX(0)" }} />
              <button className={type === "performance" ? "on" : ""} onClick={() => setType("performance")}>Performance</button>
              <button className={type === "branding" ? "on" : ""} onClick={() => setType("branding")}>Branding</button>
            </div>
            <span style={{ marginLeft: "auto", fontSize: 12, color: UI.faint }}>Last 7 days · all platforms</span>
            <span style={{ padding: "6px 12px", borderRadius: 8, background: UI.text, color: "#fff", fontWeight: 600, fontSize: 12.5 }}>Add learnings to next brief</span>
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
  { id: "w-brief", label: "1 · Brief", C: WBrief, notes: ["Each field is numbered back to the line in the brief. Campaign type is detected but confirmed by a person.", "Product shot and logo arrive locked."] },
  { id: "w-studio", label: "2 · Studio", C: WStudio, notes: ["This is where the studio works: layers, artboard, inspector, resizes.", "Locked layers can be placed but never retouched. The offer badge is bound to the menu feed, which is also what DCO uses."] },
  { id: "w-review", label: "3 · Review", C: WReview, notes: ["The brand sees a proof with checks and scores, compares versions, and approves in one place. Legal is automatic when copy comes from the library."] },
  { id: "w-delivery", label: "4 · Delivery", C: WDelivery, notes: ["Trafficking view: every placement, its spec check, its ad ID and where it was sent. The DCO template is one row with its combinations."] },
  { id: "w-reports", label: "5 · Reports", C: WReports, notes: ["Switch between performance and branding to show different metrics. The leaderboard shows fatigue early."] },
];
