import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Ad from "../components/Ad.jsx";
import { Frame, Icon, Reveal, useSteps, ease } from "../components/ui.jsx";
import { COL } from "./story.jsx";

/* ---------- the product window ---------- */
const NAV = [["brief", "Briefs"], ["creative", "Agents"], ["people", "Workspace"], ["placement", "Platforms"], ["insights", "Library"]];

function AppWindow({ active, children }) {
  return (
    <div style={{ height: "100%", display: "grid", gridTemplateRows: "36px 1fr", borderRadius: 14, overflow: "hidden", border: "1px solid rgba(20,22,31,.08)", background: "rgba(255,255,255,.85)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 14px", borderBottom: "1px solid rgba(20,22,31,.07)", background: "rgba(248,249,252,.9)" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => <i key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c, display: "inline-block" }} />)}
        <span className="cap" style={{ marginLeft: 10, fontSize: 12 }}>Creative Platform · Bombay Bun Co. · Match-night combo</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "150px 1fr", minHeight: 0 }}>
        <div style={{ borderRight: "1px solid rgba(20,22,31,.07)", padding: "12px 8px", display: "grid", gap: 4, alignContent: "start", background: "rgba(248,249,252,.7)" }}>
          {NAV.map(([ic, name], j) => (
            <div key={name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 9, fontSize: 13.5, fontWeight: 600, color: j === active ? "#fff" : "var(--muted)", background: j === active ? "var(--ink)" : "transparent" }}>
              <span style={{ width: 16 }}><Icon name={ic} /></span>{name}
            </div>
          ))}
        </div>
        <div style={{ padding: 16, minHeight: 0, overflow: "hidden" }}>{children}</div>
      </div>
    </div>
  );
}

const Field = ({ label, children, show = true }) => (
  <Reveal show={show} style={{ display: "grid", gap: 4 }}>
    <span className="cap" style={{ fontSize: 12, fontWeight: 600 }}>{label}</span>
    <div style={{ fontSize: 14, padding: "8px 10px", borderRadius: 9, border: "1px solid rgba(20,22,31,.1)", background: "#fff", minHeight: 36 }}>{children}</div>
  </Reveal>
);
const Lock = () => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11.5, fontWeight: 700, color: COL.checker, background: "#fff1ee", border: "1px solid #f7d0c8", padding: "2px 7px", borderRadius: 999 }}>
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
    Locked: use as-is
  </span>
);

/* ================================================================ W1. Brief */
function WBrief() {
  const n = useSteps([300, 700, 1100, 1500, 2100, 2700, 3300, 4000]);
  return (
    <Frame color={COL.insights} icon="brief" eyebrow="Walkthrough 1 · A new brief"
      title={<>Everything an agent needs is <em>captured once.</em></>}
      sub="The account manager fills this in from the brand’s email, or the brand fills it in itself."
      sideTitle="What you’re seeing"
      side={["The brief, the audience and the platforms the ads will run on.", <><b>Product photo and logo are locked:</b> agents can place and resize them, never change them.</>, "The brand kit and approved legal lines come from the library."]}
      outcome="No re-reading emails. Every rule is written down where the agents can test it.">
      <AppWindow active={0}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Brand" show={n >= 1}>Bombay Bun Co.</Field>
          <Field label="Campaign" show={n >= 1}>Match-night combo, ₹199</Field>
          <Field label="Goal" show={n >= 2}>Orders on match nights</Field>
          <Field label="Audience" show={n >= 2}>App users in Mumbai, 18–30</Field>
          <Field label="Platforms" show={n >= 3}>
            <span style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["Affinity apps", "Instagram", "YouTube", "Google display"].map((p) => <span key={p} className="pill" style={{ background: "#eef6ff", color: COL.insights }}>✓ {p}</span>)}
            </span>
          </Field>
          <Field label="Rules from the brand" show={n >= 4}>Logo top-left · family-safe · price with terms</Field>
          <Reveal show={n >= 5} style={{ gridColumn: "1 / -1" }}>
            <span className="cap" style={{ fontSize: 12, fontWeight: 600 }}>Uploaded by the brand</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginTop: 4 }}>
              <div className="card flat" style={{ padding: 10, display: "grid", gap: 6 }}>
                <div style={{ height: 62, borderRadius: 8, background: "#f4ece1", display: "grid", placeItems: "center", overflow: "hidden" }}>
                  <svg viewBox="0 0 100 86" width="84"><ellipse cx="50" cy="80" rx="46" ry="5" fill="#000" opacity=".2" /><path d="M6 64 H94 Q94 80 78 80 H22 Q6 80 6 64 Z" fill="#c47a35" /><rect x="4" y="50" width="92" height="16" rx="8" fill="#4e2814" /><path d="M6 48 H94 L80 60 L50 54 L20 58 Z" fill="#f5b52e" /><path d="M2 42 Q26 34 50 41 Q74 34 98 42 L98 45 L2 45 Z" fill="#5fa83c" /><path d="M4 40 Q4 6 50 4 Q96 6 96 40 Z" fill="#e39a4c" /></svg>
                </div>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Product photo</span>
                <Reveal show={n >= 6}><Lock /></Reveal>
              </div>
              <div className="card flat" style={{ padding: 10, display: "grid", gap: 6 }}>
                <div style={{ height: 62, borderRadius: 8, background: "#f4ece1", display: "grid", placeItems: "center" }}>
                  <span style={{ width: 40, height: 40, borderRadius: "50%", background: "#2A1A12", color: "#F6E7D3", display: "grid", placeItems: "center", fontWeight: 700 }}>BB</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Logo</span>
                <Reveal show={n >= 6}><Lock /></Reveal>
              </div>
              <div className="card flat" style={{ padding: 10, display: "grid", gap: 6 }}>
                <div style={{ height: 62, borderRadius: 8, display: "grid", gridTemplateColumns: "repeat(4,1fr)", overflow: "hidden" }}>
                  {["#2A1A12", "#F2B04A", "#B8432C", "#F6E7D3"].map((c) => <i key={c} style={{ background: c }} />)}
                </div>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Brand kit</span>
                <span className="cap" style={{ fontSize: 12 }}>From the library</span>
              </div>
              <div className="card flat" style={{ padding: 10, display: "grid", gap: 6 }}>
                <div style={{ height: 62, borderRadius: 8, background: "#f7f8fb", padding: 8, fontSize: 10.5, color: "var(--muted)" }}>*₹199 combo. Taxes extra. T&amp;Cs apply.</div>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Legal lines</span>
                <span className="cap" style={{ fontSize: 12 }}>2 approved lines</span>
              </div>
            </div>
          </Reveal>
          <Reveal show={n >= 8} style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-end" }}>
            <span className="navbtn primary" style={{ padding: "9px 18px" }}>Start the agents →</span>
          </Reveal>
        </div>
      </AppWindow>
    </Frame>
  );
}

/* ================================================================ W2. Agents at work */
function WAgents() {
  const n = useSteps([400, 1400, 2400, 3200, 4000, 4800, 5600, 6400]);
  const agents = [
    ["creative", "Creative agent", COL.creative, n >= 2 ? "✓ 3 versions drafted, 1m 12s" : "Drafting…"],
    ["checker", "Checker agent", COL.checker, n >= 3 ? "✓ 7 checks, 6 fixed, 18s" : n >= 2 ? "Checking…" : "Waiting"],
    ["scoring", "Scoring agent", COL.scoring, n >= 4 ? "✓ Compliance 95 · creative 73, one suggestion" : n >= 3 ? "Scoring…" : "Waiting"],
    ["placement", "Placement agent", COL.placement, n >= 8 ? "✓ 5 versions ready" : n >= 4 ? `Making versions… ${Math.min(5, Math.max(0, n - 3))} of 5` : "Waiting"],
  ];
  const versions = [["tall", "Full screen"], ["mrec", "Article box"], ["story", "Instagram"], ["video", "YouTube"], ["strip", "Google"]];
  const log = ["Creative agent read the brief: performance campaign", "Product photo and logo placed as-is (locked)", "Checker: headline rewritten, terms line added", "Checker: product colours restored to the original", "Scoring: suggests showing ₹199 as a badge"];
  return (
    <Frame color={COL.creative} icon="creative" eyebrow="Walkthrough 2 · Agents at work"
      title={<>Watch the agents work, <em>step by step.</em></>}
      sub="Each agent shows what it is doing and what it changed. People are only asked when a decision needs them."
      sideTitle="What you’re seeing"
      side={["Each agent’s progress and time taken.", "Every version as it is made, for every platform.", "A plain-language log of every change, including fixes."]}
      outcome="The team watches the repetitive work happen, and steps in only for decisions.">
      <AppWindow active={1}>
        <div style={{ display: "grid", gridTemplateColumns: "230px 1fr", gap: 14, height: "100%" }}>
          <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
            {agents.map(([ic, name, c, st]) => (
              <div key={name} className="card flat" style={{ padding: "10px 12px", borderLeft: `4px solid ${c}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ width: 18, color: c }}><Icon name={ic} /></span><b style={{ fontSize: 14 }}>{name}</b></div>
                <div className="cap" style={{ fontSize: 12.5, marginTop: 4, color: st.startsWith("✓") ? "#148a5b" : undefined, fontWeight: st.startsWith("✓") ? 600 : 400 }}>{st}</div>
              </div>
            ))}
            <div className="card flat" style={{ padding: "10px 12px" }}>
              <div className="cap" style={{ fontWeight: 600, marginBottom: 6 }}>Log</div>
              {log.slice(2).map((l, j) => <Reveal key={l} show={n >= j + 2} className="cap" style={{ fontSize: 11.5, padding: "2px 0", lineHeight: 1.35 }}>• {l}</Reveal>)}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, alignItems: "center" }}>
            {versions.map(([sz, label], j) => (
              <Reveal key={sz} show={n >= Math.min(8, 4 + j)} style={{ display: "grid", gap: 6 }}>
                <div style={{ width: "100%" }}><Ad size={sz} state="final" /></div>
                <span className="cap" style={{ fontSize: 12, textAlign: "center" }}>{label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </AppWindow>
    </Frame>
  );
}

/* ================================================================ W3. Workspace */
const TAB_NAMES = ["Comments", "Versions", "Activity"];
function WWorkspace() {
  const [tab, setTab] = useState(0);
  const n = useSteps([500, 1300, 2100, 2900, 3700]);
  const people = [["AR", "Designer", COL.creative], ["MK", "Ops", COL.placement], ["SV", "Account", COL.insights], ["PD", "Brand", COL.people]];
  return (
    <Frame color={COL.people} icon="people" eyebrow="Walkthrough 3 · The shared workspace"
      title={<>Everyone works on the same ad, <em>in one place.</em></>}
      sub="Designers, ops, account managers and the brand comment, edit and approve here. Click the tabs on the right."
      sideTitle="What you’re seeing"
      side={["Who is in the ad right now, and what each role can do.", "Comments pinned to the exact spot, with @mentions.", "Every change saved as a version you can compare or restore."]}
      outcome="No email or WhatsApp threads; every decision is recorded next to the ad.">
      <AppWindow active={2}>
        <div style={{ display: "grid", gridTemplateRows: "auto 1fr auto", gap: 10, height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <b style={{ fontSize: 14 }}>Concept A · Article box</b><span className="pill">v4</span>
            <div style={{ display: "flex", marginLeft: "auto" }}>
              {people.map(([ini, role, c], j) => (
                <span key={ini} title={role} style={{ width: 28, height: 28, borderRadius: "50%", background: c, color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700, marginLeft: j ? -8 : 0, boxShadow: "0 0 0 2px #fff" }}>{ini}</span>
              ))}
            </div>
            <span className="navbtn primary" style={{ padding: "6px 12px", fontSize: 13 }}>Request approval</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 290px", gap: 14, minHeight: 0 }}>
            <div style={{ position: "relative", alignSelf: "center" }}>
              <Ad size="mrec" state="final" />
              {[[1, "34%", "58%", COL.people, 1], [2, "62%", "44%", COL.placement, 2]].map(([num, l, t, c, at]) => (
                <Reveal key={num} show={n >= at} style={{ position: "absolute", left: l, top: t }}>
                  <span style={{ width: 26, height: 26, borderRadius: "50%", background: c, color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, boxShadow: "0 0 0 3px #fff" }}>{num}</span>
                </Reveal>
              ))}
            </div>
            <div className="card flat" style={{ padding: 10, display: "grid", gridTemplateRows: "auto 1fr", gap: 8, minHeight: 0 }}>
              <div style={{ display: "flex", gap: 4 }}>
                {TAB_NAMES.map((t, j) => (
                  <button key={t} onClick={() => setTab(j)} style={{ flex: 1, border: 0, borderRadius: 8, padding: "6px 0", fontSize: 13, fontWeight: 600, cursor: "pointer", background: tab === j ? "var(--ink)" : "var(--soft)", color: tab === j ? "#fff" : "var(--muted)" }}>{t}</button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} style={{ display: "grid", gap: 8, alignContent: "start", fontSize: 13.5 }}>
                  {tab === 0 && [
                    ["PD", COL.people, "Brand · pin 1", "Can ₹199 be bigger? @AR"],
                    ["AR", COL.creative, "Designer", "Done in v4: price badge added. @PD"],
                    ["MK", COL.placement, "Ops · pin 2", "Google banner drops the burger. @PD please approve."],
                    ["PD", COL.people, "Brand", "Approved, banner included."],
                  ].map(([ini, c, who, t], j) => (
                    <Reveal key={j} show={n >= j + 1} style={{ display: "grid", gridTemplateColumns: "24px 1fr", gap: 8 }}>
                      <span style={{ width: 24, height: 24, borderRadius: "50%", background: c, color: "#fff", display: "grid", placeItems: "center", fontSize: 10, fontWeight: 700 }}>{ini}</span>
                      <span><span className="cap" style={{ fontSize: 11.5 }}>{who}</span><span style={{ display: "block" }}>{t}</span></span>
                    </Reveal>
                  ))}
                  {tab === 1 && [["v1", "Drafted by the Creative agent"], ["v2", "7 checks: 6 fixes applied"], ["v3", "Studio: new background"], ["v4", "Studio: price badge, approved by brand"]].map(([v, t]) => (
                    <div key={v} className="row"><span className="pill">{v}</span><span style={{ flex: 1 }}>{t}</span><span className="cap" style={{ fontSize: 12 }}>Restore</span></div>
                  ))}
                  {tab === 2 && ["Checker re-ran 4 checks after v3: all pass", "Creative score went from 73 to 86", "Ops sent 4 versions to the ad servers", "Brand manager approved in one round"].map((t) => (
                    <div key={t} className="row"><span className="ok">✓</span><span style={{ flex: 1 }}>{t}</span></div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[["Designer", "can edit"], ["Ops", "can send to ad servers"], ["Account manager", "can comment"], ["Brand", "can approve"]].map(([r, c]) => (
              <span key={r} className="pill">{r}: <b style={{ color: "var(--ink)" }}>{c}</b></span>
            ))}
            <Reveal show={n >= 5} style={{ marginLeft: "auto" }}><span className="pill" style={{ background: "#e9f7f0", color: "#148a5b" }}>✓ Approved by studio and brand</span></Reveal>
          </div>
        </div>
      </AppWindow>
    </Frame>
  );
}

/* ================================================================ W4. Platforms */
const DEST_ROWS = [
  ["Affinity apps", "Full screen", "tall", "3 of 3", "Sent", ["Logo clear of the app’s own corner", "Space kept for the close button", "File under the size limit"]],
  ["Affinity apps", "Article box", "mrec", "3 of 3", "Sent", ["Text covers under a quarter of the ad", "Terms line readable", "File under the size limit"]],
  ["Instagram", "Stories", "story", "3 of 3", "Sent", ["Vertical 9:16 shape", "Text clear of the top and bottom edges", "Product photo unchanged"]],
  ["YouTube", "Before a video, 15 s", "video", "3 of 3", "Sent", ["15 seconds long", "Brand and offer in the first 5 seconds", "Works with the sound off"]],
  ["Google display", "Small banner", "strip", "2 of 3", "Brand approved", ["Fits a 320×50 banner", "Product photo dropped: brand asked", "Brand approved the change"]],
];
function WPlatforms() {
  const [sel, setSel] = useState(0);
  const r = DEST_ROWS[sel];
  return (
    <Frame color={COL.placement} icon="placement" eyebrow="Walkthrough 4 · Platforms"
      title={<>One approved ad, <em>checked against every platform’s rules.</em></>}
      sub="Each row is one destination. Click a row to see the version that was picked and the rules it passed."
      sideTitle="What you’re seeing"
      side={["Every destination for this campaign, in one list.", "The version picked for each, and which rules it passed.", "Anything that changed the ad was approved by the brand first."]}
      outcome="One campaign, many platforms, and no platform rule broken.">
      <AppWindow active={3}>
        <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 14, height: "100%" }}>
          <div className="card flat" style={{ padding: "4px 12px", alignSelf: "start" }}>
            <div className="row cap" style={{ fontSize: 12, fontWeight: 600 }}><span style={{ width: 150 }}>Platform</span><span style={{ width: 70 }}>Rules</span><span style={{ flex: 1, textAlign: "right" }}>Status</span></div>
            {DEST_ROWS.map(([p, f, , rules, st], j) => (
              <button key={p + f} onClick={() => setSel(j)} className="row" style={{ width: "100%", border: 0, background: sel === j ? "#fff6e6" : "transparent", cursor: "pointer", borderRadius: 8, padding: "9px 6px", textAlign: "left" }}>
                <span style={{ width: 150 }}><b style={{ fontSize: 13.5, display: "block" }}>{p}</b><span className="cap" style={{ fontSize: 12 }}>{f}</span></span>
                <span style={{ width: 70, fontSize: 13 }}>{rules}</span>
                <span style={{ flex: 1, textAlign: "right", fontSize: 12.5, fontWeight: 600, color: st === "Sent" ? "#148a5b" : COL.people }}>{st === "Sent" ? "✓ Sent" : "✓ Brand approved"}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={sel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }} style={{ display: "grid", gap: 10, alignContent: "start" }}>
              <div style={{ display: "grid", placeItems: "center", minHeight: 200 }}>
                <div style={{ width: { tall: 130, mrec: 240, story: 112, video: 260, strip: 280 }[r[2]] }}><Ad size={r[2]} state="final" /></div>
              </div>
              <div className="card flat" style={{ padding: "10px 12px", display: "grid", gap: 6 }}>
                {r[5].map((x) => <div key={x} style={{ fontSize: 13.5, display: "flex", gap: 8 }}><span className="ok">✓</span>{x}</div>)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </AppWindow>
    </Frame>
  );
}

/* ================================================================ W5. Library */
function WLibrary() {
  const n = useSteps([400, 900, 1400, 1900, 2600]);
  const assets = [
    ["AD-0042", "Concept A, v4", "final", "Live on 5 platforms", "#148a5b"],
    ["AD-0043", "Concept B, v2", "fixed", "Paused after the test", "var(--muted)"],
    ["Product photo", "From the brand", null, "Locked", COL.checker],
  ];
  return (
    <Frame color={COL.insights} icon="insights" eyebrow="Walkthrough 5 · Library and results"
      title={<>Every ad is <em>easy to find,</em> and shows how it did.</>}
      sub="Search by brand, campaign, platform, creator or date. Each ad keeps its full history and its results."
      sideTitle="What you’re seeing"
      side={["Every ad and brand asset, searchable.", "Where each ad ran, and how it performed there.", "Locked brand assets stored once and reused."]}
      outcome="Nothing gets lost, and the next brief starts from what worked.">
      <AppWindow active={4}>
        <div style={{ display: "grid", gridTemplateRows: "auto auto 1fr", gap: 12, height: "100%" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ flex: 1, padding: "8px 12px", borderRadius: 10, border: "1px solid rgba(20,22,31,.1)", background: "#fff", fontSize: 14 }}>match night ₹199</div>
            {["Bombay Bun Co.", "All platforms", "Last 90 days"].map((f) => <span key={f} className="pill">{f}</span>)}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
            {assets.map(([id, v, st, status, c], j) => (
              <Reveal key={id} show={n >= j + 1} className="card flat" style={{ padding: 10, display: "grid", gap: 6 }}>
                {st ? <Ad size="mrec" state={st} /> : (
                  <div style={{ aspectRatio: "300 / 250", borderRadius: 10, background: "#f4ece1", display: "grid", placeItems: "center" }}>
                    <svg viewBox="0 0 100 86" width="110"><ellipse cx="50" cy="80" rx="46" ry="5" fill="#000" opacity=".2" /><path d="M6 64 H94 Q94 80 78 80 H22 Q6 80 6 64 Z" fill="#c47a35" /><rect x="4" y="50" width="92" height="16" rx="8" fill="#4e2814" /><path d="M6 48 H94 L80 60 L50 54 L20 58 Z" fill="#f5b52e" /><path d="M2 42 Q26 34 50 41 Q74 34 98 42 L98 45 L2 45 Z" fill="#5fa83c" /><path d="M4 40 Q4 6 50 4 Q96 6 96 40 Z" fill="#e39a4c" /></svg>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", gap: 6 }}><span className="tag">{id}</span><span style={{ fontSize: 12, fontWeight: 600, color: c }}>{status}</span></div>
                <span className="cap" style={{ fontSize: 12 }}>{v}</span>
              </Reveal>
            ))}
          </div>
          <Reveal show={n >= 5} className="card flat" style={{ padding: "10px 14px" }}>
            <div className="lbl" style={{ marginBottom: 8 }}>AD-0042: orders by platform, first week</div>
            {[["Affinity apps", 100], ["Instagram", 72], ["YouTube", 48], ["Google display", 22]].map(([p, v], j) => (
              <div key={p} style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 10, alignItems: "center", fontSize: 13, marginBottom: 5 }}>
                <span>{p}</span>
                <div style={{ height: 8, borderRadius: 5, background: "var(--soft)", overflow: "hidden" }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.9, ease, delay: 0.2 + j * 0.12 }} style={{ height: "100%", background: COL.insights }} />
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </AppWindow>
    </Frame>
  );
}

export const WALK = [
  { id: "w-brief", label: "1 · Brief", C: WBrief, notes: ["Show the locked product photo and logo. That rule protects the brand’s own assets."] },
  { id: "w-agents", label: "2 · Agents", C: WAgents, notes: ["Each agent reports progress and what it changed. People only step in for decisions."] },
  { id: "w-workspace", label: "3 · Workspace", C: WWorkspace, notes: ["This is the collaboration layer: roles, pinned comments with @mentions, versions and approvals.", "Scope: start with roles, comments and versions; live co-editing can come later."] },
  { id: "w-platforms", label: "4 · Platforms", C: WPlatforms, notes: ["One approved ad, a rulebook per platform. Changes that alter the ad go to the brand first."] },
  { id: "w-library", label: "5 · Library", C: WLibrary, notes: ["Every asset is traceable and reusable. Results by platform feed the next brief. Figures are illustrative."] },
];
