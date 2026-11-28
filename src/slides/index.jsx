import React from "react";
import { motion } from "framer-motion";
import Ad from "../components/Ad.jsx";
import { Slide, Reveal, Count, useSteps, rise, stagger, ease } from "../components/ui.jsx";

const C = {
  creative: "#35c2b0",
  compliance: "#ef6b4f",
  people: "#a99bff",
  placement: "#f4a62a",
  insights: "#7fb4ff",
  plan: "#f4a62a",
};

/* ------------------------------------------------------------------ 1 */
function Title() {
  return (
    <div className="slide" style={{ "--c": C.plan }}>
      <motion.div className="copy" variants={stagger(0.1, 0.1)} initial="hidden" animate="show" style={{ maxWidth: 600 }}>
        <motion.div variants={rise}><span className="glass pill chip"><i />Creative Platform, a working plan</span></motion.div>
        <motion.h1 variants={rise} className="head" style={{ fontSize: "clamp(40px, 4.6vw, 68px)" }}>
          From brief to learning, <em>in one flow.</em>
        </motion.h1>
        <motion.p variants={rise} style={{ margin: 0, color: "var(--muted)", fontSize: 19, maxWidth: "46ch" }}>
          Four agents do the repeatable work. People make the judgment calls. One ID connects every ad to its brief, its checks and its results.
        </motion.p>
        <motion.div variants={rise} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginTop: 6 }}>
          {[["1–2 days", "brief to live"], ["90%+", "pass review first time"], ["1 round", "of brand sign-off"]].map(([a, b]) => (
            <div key={a} className="glass thin" style={{ padding: "14px 16px" }}>
              <div className="num" style={{ fontSize: 24 }}>{a}</div>
              <div className="cap">{b}</div>
            </div>
          ))}
        </motion.div>
        <motion.div variants={rise} className="hint">Targets to validate in discovery. Fictional brand, illustrative figures.</motion.div>
      </motion.div>
      <div style={{ position: "relative", height: "min(600px, 100%)", minHeight: 480 }}>
        <motion.div className="glass" style={{ position: "absolute", left: "4%", top: "2%", width: "40%", padding: 12, zIndex: 2 }}
          initial={{ opacity: 0, y: 40, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -4 }} transition={{ duration: 1, ease, delay: 0.3 }}>
          <Ad size="tall" state="final" />
        </motion.div>
        <motion.div className="glass" style={{ position: "absolute", right: "2%", top: "6%", width: "50%", padding: 12, zIndex: 1 }}
          initial={{ opacity: 0, y: 40, rotate: 3 }} animate={{ opacity: 1, y: 0, rotate: 3 }} transition={{ duration: 1, ease, delay: 0.5 }}>
          <Ad size="mrec" state="final" />
        </motion.div>
        <motion.div className="glass" style={{ position: "absolute", right: "4%", top: "58%", width: "48%", padding: 10, zIndex: 3 }}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.7 }}>
          <Ad size="video" state="final" />
        </motion.div>
        <motion.div className="glass" style={{ position: "absolute", left: "2%", bottom: "2%", width: "50%", padding: 8, zIndex: 4 }}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.9 }}>
          <Ad size="strip" state="final" />
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 2 */
function Problem() {
  const parts = [
    ["Clarifying the brief", 0.5, false],
    ["Concept and design", 1, true],
    ["Resizing for each slot", 0.75, false],
    ["Rejections and rework", 0.5, false],
    ["Brand approval by email", 1, false],
    ["Trafficking", 0.25, false],
  ];
  const total = parts.reduce((a, p) => a + p[1], 0);
  const n = useSteps([500, 1600, 2600]);
  return (
    <Slide agent="Why change" color={C.compliance}
      title={<>Most of a campaign’s time goes into <em>handoffs.</em></>}
      points={[
        <>In a typical 4-day campaign, only about <b>1 day</b> goes into the creative itself.</>,
        <>At each handoff the brief gets re-read, rules get checked by hand, and ads get sent back.</>,
        <>What one campaign learns rarely reaches the next one.</>,
      ]}
      outcome="Take on the handoff work, so the studio gets that time back.">
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", height: "100%", gap: 26 }}>
        <div>
          <div className="lbl" style={{ marginBottom: 12 }}>Where a typical 4-day campaign’s time goes</div>
          <div style={{ display: "flex", height: 64, borderRadius: 14, overflow: "hidden", gap: 3 }}>
            {parts.map(([name, d, creative], i) => (
              <motion.div key={name} title={name}
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: `${(d / total) * 100}%`, opacity: 1 }}
                transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.12 }}
                style={{ background: creative ? "linear-gradient(160deg,#35c2b0,#1f8a80)" : n >= 2 ? "rgba(239,107,79,.55)" : "rgba(255,255,255,.18)", transition: "background .6s" }} />
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px 18px", marginTop: 16 }}>
            {parts.map(([name, d, creative]) => (
              <div key={name} className="cap" style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: creative ? "#35c2b0" : "rgba(239,107,79,.8)" }} />
                {name}, {d}d
              </div>
            ))}
          </div>
        </div>
        <Reveal show={n >= 2} className="glass thin" style={{ padding: "18px 20px", display: "flex", gap: 22, alignItems: "center" }}>
          <div className="num" style={{ fontSize: 54, color: "var(--coral)", lineHeight: 1, whiteSpace: "nowrap" }}>3 of 4</div>
          <div className="cap" style={{ fontSize: 15 }}>days go to resizing, rework and approvals. This is the work agents can take on.</div>
        </Reveal>
        <Reveal show={n >= 3} className="hint">Illustrative. My first step would be measuring the real split with the studio.</Reveal>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ 3 */
const FLOW_INFO = {
  "Brief": ["Email, deck or form", "#9aa4b2"],
  "Creative agent": ["Drafts from past winners", "#35c2b0"],
  "Compliance agent": ["Six checks and fixes", "#ef6b4f"],
  "Studio and brand": ["Edit, then approve", "#a99bff"],
  "Placement agent": ["A version per slot", "#f4a62a"],
  "Live on mCanvas": ["Results by ad ID", "#9aa4b2"],
  "Insights agent": ["Scores and learnings", "#7fb4ff"],
};
function FlowNode({ name, delay, on }) {
  const [sub, c] = FLOW_INFO[name];
  return (
    <motion.div className="glass thin"
      initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: on ? 1.05 : 1 }} transition={{ duration: 0.5, ease, delay: on ? 0 : delay }}
      style={{ padding: "12px 14px", borderTop: `3px solid ${c}`, boxShadow: on ? `0 0 0 1px ${c}, 0 0 28px ${c}55, inset 0 1px 0 rgba(255,255,255,.3)` : undefined, transition: "box-shadow .4s" }}>
      <div className="lbl">{name}</div>
      <div className="cap" style={{ fontSize: 12.5 }}>{sub}</div>
    </motion.div>
  );
}
const ROT = { "→": 0, "↓": 90, "←": 180, "↑": 270 };
function FlowArrow({ ch, delay }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay }} style={{ display: "grid", placeItems: "center" }}>
      <svg width="22" height="22" viewBox="0 0 22 22" style={{ transform: `rotate(${ROT[ch]}deg)` }} aria-hidden="true">
        <path d="M3 11 H17 M12 6 L17 11 L12 16" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.div>
  );
}

function Flow() {
  const order = ["Brief", "Creative agent", "Compliance agent", "Studio and brand", "Placement agent", "Live on mCanvas", "Insights agent"];
  const [active, setActive] = React.useState(-1);
  React.useEffect(() => {
    let k = -1;
    let id;
    const start = setTimeout(() => {
      id = setInterval(() => { k = (k + 1) % order.length; setActive(k); }, 1100);
    }, 1500);
    return () => { clearTimeout(start); clearInterval(id); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Slide agent="The plan" color={C.plan}
      title={<>Four agents, two human checkpoints, <em>one loop.</em></>}
      points={[
        <><b>Agents</b> generate, check, adapt to each placement and learn from results.</>,
        <><b>People</b> make the calls machines shouldn’t: the studio on quality, the brand on sign-off.</>,
        <><b>One ID</b> follows every ad from creation to report, so results trace back to the brief.</>,
      ]}
      outcome="Each campaign makes the next one faster and better.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 30px 1fr 30px 1fr", gridTemplateRows: "auto 44px auto 44px auto", height: "100%", alignContent: "center", rowGap: 4 }}>
        <FlowNode name="Brief" delay={0.2} on={order[active] === "Brief"} /><FlowArrow ch="→" delay={0.4} /><FlowNode name="Creative agent" delay={0.4} on={order[active] === "Creative agent"} /><FlowArrow ch="→" delay={0.6} /><FlowNode name="Compliance agent" delay={0.6} on={order[active] === "Compliance agent"} />
        <FlowArrow ch="↑" delay={1.6} /><div /><div /><div /><FlowArrow ch="↓" delay={0.8} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} className="cap" style={{ alignSelf: "center", color: C.creative, fontWeight: 600 }}>Learnings feed the next brief</motion.div>
        <div />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} style={{ textAlign: "center", alignSelf: "center" }}>
          <span className="tag" style={{ fontSize: 14 }}>AD-0042</span>
          <div className="cap" style={{ marginTop: 8 }}>one ID, the whole way round</div>
        </motion.div>
        <div />
        <FlowNode name="Studio and brand" delay={0.8} on={order[active] === "Studio and brand"} />
        <FlowArrow ch="↑" delay={1.6} /><div /><div /><div /><FlowArrow ch="↓" delay={1} />
        <FlowNode name="Insights agent" delay={1.4} on={order[active] === "Insights agent"} /><FlowArrow ch="←" delay={1.4} /><FlowNode name="Live on mCanvas" delay={1.2} on={order[active] === "Live on mCanvas"} /><FlowArrow ch="←" delay={1.2} /><FlowNode name="Placement agent" delay={1} on={order[active] === "Placement agent"} />
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ 4 */
function Creative() {
  const pats = [["Time-of-day headline", 138, "click index"], ["Visible offer badge", 124, "+24% clicks"], ["Large pack shot", 115, "+15% clicks"], ["“Order now” button", 109, "+9% clicks"]];
  const n = useSteps([2400, 3600]);
  return (
    <Slide agent="Creative agent" color={C.creative}
      title={<>Ads start from <em>what already worked</em> on our inventory.</>}
      points={[
        <>Before drafting, it looks at <b>similar past campaigns in our own data</b>: same category, audience and format.</>,
        <>It makes <b>three concepts</b>, so we can compare them.</>,
        <>Generating an ad is easy now. Our advantage is our own performance data on our own formats.</>,
      ]}
      outcome="Better first drafts, and fewer rounds before launch.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 22, height: "100%", alignItems: "center" }}>
        <div className="glass thin" style={{ padding: "18px 18px 10px" }}>
          <div className="lbl">What worked before</div>
          <div className="cap" style={{ marginBottom: 10 }}>Beverages, office goers, app full screen</div>
          {pats.map(([name, v, note], i) => (
            <div key={name} style={{ padding: "8px 0" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}><span>{name}</span><span className="cap">{note}</span></div>
              <div style={{ height: 6, borderRadius: 4, background: "rgba(255,255,255,.1)", marginTop: 6, overflow: "hidden" }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${((v - 90) / 50) * 100}%` }} transition={{ duration: 1, ease, delay: 0.5 + i * 0.2 }}
                  style={{ height: "100%", background: "linear-gradient(90deg,#1f8a80,#35c2b0)", borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gap: 12 }}>
          <Reveal show={n >= 1}><Ad size="mrec" state="draft" /></Reveal>
          <Reveal show={n >= 1} className="cap">Concept A, first draft. It has problems; the next agent catches them.</Reveal>
          <Reveal show={n >= 2} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <ConceptCard title="Cold brew. Zero bitterness." tone="#2b3a55" />
            <ConceptCard title="Slow-steeped, 18 hours." tone="#1f5c57" />
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}
function ConceptCard({ title, tone }) {
  return (
    <div style={{ borderRadius: 10, padding: 12, background: `linear-gradient(150deg, ${tone}, #10141f)`, minHeight: 78, boxShadow: "0 12px 30px rgba(0,0,0,.3)" }}>
      <div style={{ fontFamily: "var(--display)", fontWeight: 700, fontSize: 14, lineHeight: 1.15 }}>{title}</div>
      <div className="cap" style={{ fontSize: 11.5, marginTop: 6 }}>Concepts B and C</div>
    </div>
  );
}

/* ------------------------------------------------------------------ 5 */
function Compliance() {
  const checks = [
    ["Technical", "Click link hard-coded", "Auto-fixed"],
    ["Language", "“Damn” on a family-safe app", "Rewritten"],
    ["Originality", "8% similar to nearest competitor ad", null],
    ["Brand", "Logo clear space too tight", "Auto-fixed"],
    ["Platform", "Logo in the publisher’s zone", "Auto-fixed"],
    ["Legal", "Offer has no terms line", "Added from library"],
  ];
  const n = useSteps([700, 1200, 1700, 2200, 2700, 3200, 4600]);
  const fixed = n >= 7;
  return (
    <Slide agent="Compliance agent" color={C.compliance}
      title={<>Fewer platform rejections: <em>fixed before ops ever sees it.</em></>}
      points={[
        <>Six checks in a fixed order: <b>technical, language, originality, brand, platform, legal</b>. Simple checks run first, judgment checks last.</>,
        <>Clear issues are fixed and re-checked automatically. Judgment calls go to a reviewer. Copied ads are rejected.</>,
        <>Legal wording comes from the brand’s approved library. The AI doesn’t write it.</>,
      ]}
      outcome="More ads pass review first time, and fewer go back to the studio.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 22, height: "100%", alignItems: "center" }}>
        <div style={{ position: "relative" }}>
          <motion.div animate={{ opacity: fixed ? 0 : 1 }} transition={{ duration: 0.6 }}>
            <Ad size="mrec" state="draft" showZone pins />
          </motion.div>
          <motion.div style={{ position: "absolute", inset: 0 }} initial={{ opacity: 0 }} animate={{ opacity: fixed ? 1 : 0 }} transition={{ duration: 0.6 }}>
            <Ad size="mrec" state="fixed" />
          </motion.div>
          <div className="cap" style={{ marginTop: 12 }}>{fixed ? <span className="ok">Version 2: all six checks pass</span> : "Version 1, as drafted"}</div>
        </div>
        <div className="glass thin" style={{ padding: "6px 16px" }}>
          {checks.map(([name, issue, fix], i) => (
            <Reveal key={name} show={n >= i + 1} className="row" style={{ "--c": "var(--coral)" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", minWidth: 0 }}>
                <span className="badge-n">{i + 1}</span>
                <div style={{ minWidth: 0 }}>
                  <div className="lbl">{name}</div>
                  <div className="cap" style={{ fontSize: 12.5 }}>{issue}</div>
                </div>
              </div>
              <span className={fix && !fixed ? "bad" : "ok"} style={{ fontSize: 13, whiteSpace: "nowrap" }}>
                {fix ? (fixed ? `✓ ${fix}` : "✗") : "✓ Pass"}
              </span>
            </Reveal>
          ))}
          <Reveal show={fixed} style={{ padding: "10px 0 8px", fontSize: 14 }}>
            <b>5 fixes, 1 re-run, 0 people.</b> <span className="cap">Later edits re-run only the checks they touch.</span>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ 6 */
function Gauge({ value, color, label, sub }) {
  const r = 52, c = 2 * Math.PI * r;
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <svg width="128" height="128" viewBox="0 0 128 128" style={{ flex: "none" }}>
        <circle cx="64" cy="64" r={r} stroke="rgba(255,255,255,.12)" strokeWidth="10" fill="none" />
        <motion.circle cx="64" cy="64" r={r} stroke={color} strokeWidth="10" fill="none" strokeLinecap="round"
          transform="rotate(-90 64 64)" strokeDasharray={c}
          initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - value / 100) }} transition={{ duration: 1.3, ease, delay: 0.4 }} />
        <text x="64" y="72" textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight="700" fontSize="34" fill="#fff"><Count to={value} /></text>
      </svg>
      <div>
        <div className="lbl" style={{ fontSize: 16 }}>{label}</div>
        <div className="cap">{sub}</div>
      </div>
    </div>
  );
}
function Scores() {
  const rows = [["Headline type", 30, 90, "Time-of-day: indexed 138"], ["Offer visibility", 25, 40, "Small text; badges did 24% better"], ["Product prominence", 20, 80, "Pack shot large and clear"], ["Button text", 15, 85, "Beat “Try it” by 9%"], ["Contrast", 10, 75, "Sub-line is faint"]];
  const n = useSteps([1800, 4200]);
  return (
    <Slide agent="Insights agent" color={C.insights}
      title={<>Fewer brand rejections: <em>every ad shows why it should work.</em></>}
      points={[
        <><b>Compliance score:</b> how likely it passes review. Must-pass rules are pass or fail, so a high score can’t hide a failure.</>,
        <><b>Creative score:</b> how closely it matches past winners, each element weighted, with a reason and a confidence level.</>,
        <>Neither score guarantees clicks. We check both against real results after each campaign.</>,
      ]}
      outcome="Brands see the reasons behind each ad, so there are fewer rounds of changes.">
      <div style={{ display: "grid", gap: 16, height: "100%", alignContent: "center" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div className="glass thin" style={{ padding: 16 }}><Gauge value={95} color="#ef6b4f" label="Compliance score" sub="Very likely to pass review. Gates 4 of 4." /></div>
          <div className="glass thin" style={{ padding: 16 }}><Gauge value={73} color="#7fb4ff" label="Creative score" sub="Medium potential, medium confidence." /></div>
        </div>
        <Reveal show={n >= 1} className="glass thin" style={{ padding: "6px 16px" }}>
          <div className="row cap" style={{ fontSize: 12 }}><span style={{ width: 150 }}>Element</span><span style={{ width: 54 }}>Weight</span><span style={{ width: 46 }}>Score</span><span style={{ flex: 1 }}>Why</span></div>
          {rows.map(([e, w, s, why]) => (
            <div key={e} className="row" style={{ fontSize: 14, color: s < 50 ? "var(--fail)" : undefined }}>
              <b style={{ width: 150 }}>{e}</b><span style={{ width: 54 }}>{w}%</span><b style={{ width: 46 }}>{s}</b><span style={{ flex: 1 }} className={s < 50 ? "" : "cap"}>{why}</span>
            </div>
          ))}
        </Reveal>
        <Reveal show={n >= 2} className="glass thin" style={{ padding: "12px 16px", borderLeft: "3px solid #7fb4ff", fontSize: 15 }}>
          <b>Suggested fix:</b> make the offer a visible badge. Estimated creative score <b>73 → 86</b>. The studio sees this before the brand does.
        </Reveal>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ 7 */
function Approve() {
  const text = "Add a visible 20% off badge. Try a Mumbai skyline at dusk.";
  const n = useSteps([400, 2400, 3400, 4400, 5400, 6400]);
  const [typed, setTyped] = React.useState("");
  React.useEffect(() => {
    if (n < 1) return;
    let i = 0;
    const id = setInterval(() => { i += 2; setTyped(text.slice(0, i)); if (i >= text.length) clearInterval(id); }, 30);
    return () => clearInterval(id);
  }, [n >= 1]); // eslint-disable-line react-hooks/exhaustive-deps
  const done = n >= 2;
  return (
    <Slide agent="Studio and brand" color={C.people}
      title={<>Faster sign-off: <em>edit in plain words, approve in one round.</em></>}
      points={[
        <>The studio lead <b>describes the change</b>; the creative agent applies it and re-runs only the checks it touches.</>,
        <>The brand reviews <b>in the same place</b>, with the scores next to the ad.</>,
        <>Kesari approves first time: the offer is visible, the terms are there, brand rules were measured.</>,
      ]}
      outcome="One review round, and sign-off in hours.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, height: "100%", alignContent: "center" }}>
        <div style={{ gridColumn: "1 / -1" }} className="glass pill">
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 12px 12px 20px" }}>
            <span style={{ color: "#a99bff", fontSize: 18 }}>✦</span>
            <span style={{ flex: 1, fontSize: 15, minHeight: 22 }}>{typed}<span style={{ opacity: typed.length < text.length ? 1 : 0 }}>|</span></span>
            <span className="glass pill" style={{ padding: "7px 16px", fontWeight: 600, fontSize: 14, background: done ? "rgba(169,155,255,.35)" : undefined }}>Apply</span>
          </div>
        </div>
        <div style={{ position: "relative" }}>
          <motion.div animate={{ opacity: done ? 0 : 1 }} transition={{ duration: 0.6 }}><Ad size="mrec" state="fixed" /></motion.div>
          <motion.div style={{ position: "absolute", inset: 0 }} initial={{ opacity: 0 }} animate={{ opacity: done ? 1 : 0 }} transition={{ duration: 0.8 }}><Ad size="mrec" state="final" /></motion.div>
          <Reveal show={done} className="cap" style={{ marginTop: 12 }}>Version 3. Re-ran 4 checks, all pass. Creative score <b style={{ color: "#fff" }}>73 → 86</b>.</Reveal>
        </div>
        <div style={{ display: "grid", gap: 10, alignContent: "start" }}>
          <Reveal show={n >= 3} className="glass thin" style={{ padding: "12px 14px" }}>
            <div className="cap">Studio team</div>
            <div className="row" style={{ border: 0, padding: "4px 0 0" }}><b>Studio lead</b><span className={n >= 4 ? "ok" : "cap"}>{n >= 4 ? "✓ Approved" : "Reviewing"}</span></div>
          </Reveal>
          <Reveal show={n >= 4} className="glass thin" style={{ padding: "12px 14px" }}>
            <div className="cap">Kesari marketing</div>
            <div className="row" style={{ border: 0, padding: "4px 0 0" }}><b>Brand manager</b><span className={n >= 5 ? "ok" : "cap"}>{n >= 5 ? "✓ Approved, first round" : "Reviewing"}</span></div>
          </Reveal>
          <Reveal show={n >= 6} className="glass thin" style={{ padding: "14px", borderLeft: "3px solid var(--pass)" }}>
            <div className="num" style={{ fontSize: 30 }}>2 h 22 m</div>
            <div className="cap">from studio approval to brand sign-off</div>
          </Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ 8 */
function Placement() {
  const plan = [["Homepage strip", "320×50", "BN320", "Product dropped: sent to brand, approved in 20 min", true], ["Article box", "300×250", "MR300", "Simple resize: auto-approved"], ["App full screen", "320×480", "IN320", "Simple resize: auto-approved"], ["Pre-roll video", "15 sec", "VD15", "Simple resize: auto-approved"]];
  const n = useSteps([500, 1100, 1700, 2300, 3300]);
  return (
    <Slide agent="Placement agent" color={C.placement}
      title={<>Every booked slot gets <em>the right version</em>, without manual resizing.</>}
      points={[
        <>Reads the <b>media plan</b> and adapts the master to each placement, checked against that slot’s rules.</>,
        <><b>Simple resizes</b> are approved automatically. Material changes, like dropping the product, go back to the brand.</>,
        <>Each version gets a <b>child ID</b> and is pushed to the ad server by API, so nothing is uploaded by hand.</>,
      ]}
      outcome="No manual resizing, and each slot gets the right ad.">
      <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 20, height: "100%", alignItems: "center" }}>
        <div className="glass thin" style={{ padding: "6px 16px" }}>
          <div className="lbl" style={{ padding: "10px 0 4px" }}>Media plan</div>
          {plan.map(([name, size, code, note, flag], i) => (
            <Reveal key={code} show={n >= i + 1} className="row" style={{ display: "block" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}><b style={{ fontSize: 14 }}>{name}</b><span className="cap">{size}</span></div>
              <div style={{ margin: "6px 0 4px" }}><span className="tag">AD-0042-{code}</span></div>
              <div style={{ fontSize: 12.5, color: flag ? "#c9bfff" : "var(--pass)" }}>{note}</div>
            </Reveal>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "0.85fr 1fr", gap: 12, alignItems: "start" }}>
          <Reveal show={n >= 3} style={{ gridRow: "span 2" }}><Ad size="tall" state="final" /></Reveal>
          <Reveal show={n >= 2}><Ad size="mrec" state="final" /></Reveal>
          <Reveal show={n >= 4}><Ad size="video" state="final" /></Reveal>
          <Reveal show={n >= 1} style={{ gridColumn: "1 / -1" }}><Ad size="strip" state="final" /></Reveal>
          <Reveal show={n >= 5} className="cap" style={{ gridColumn: "1 / -1" }}>Pushed to the mCanvas ad server by API, each slot pointing to its own ID.</Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ 9 */
function Live() {
  const n = useSteps([900, 2000, 3200, 4400]);
  return (
    <Slide agent="Insights agent" color={C.insights}
      title={<>Once live, results come back <em>to the same ID.</em></>}
      points={[
        <>Views, clicks and conversions return <b>per ad and per placement</b>, joined to the brief and the ad’s tags.</>,
        <>Week one is a <b>fair split</b> between concepts with a small holdout; then DCO shows the winner more.</>,
        <>If ad ops re-uploads an ad by hand, it’s <b>re-linked automatically</b>: the ID lives in the ad’s own tracking links and files are matched.</>,
      ]}
      outcome="Clean data from day one, even when someone re-uploads by hand.">
      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 26, height: "100%", alignItems: "center" }}>
        <div className="phone">
          <div className="notch" />
          <div className="screen">
            <div style={{ height: 40, background: "#1b2030" }} />
            {[...Array(4)].map((_, i) => <div key={i} style={{ height: 10, margin: "10px 14px", borderRadius: 5, background: "#d3d9e1" }} />)}
            <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, duration: 0.7, ease }}
              style={{ position: "absolute", inset: "40px 0 0", background: "rgba(10,14,20,.55)", display: "grid", placeItems: "center", padding: 12 }}>
              <div style={{ width: "100%" }}><Ad size="tall" state="final" style={{ boxShadow: "none" }} /></div>
            </motion.div>
          </div>
        </div>
        <div style={{ display: "grid", gap: 12 }}>
          <Reveal show={n >= 1} className="glass thin" style={{ padding: "12px 16px" }}>
            <div className="lbl" style={{ marginBottom: 8 }}>Delivery events</div>
            <div className="mono" style={{ display: "grid", gap: 6, color: "var(--muted)" }}>
              <span>view  ?ad=<span className="tag">AD-0042-IN320</span></span>
              <span>click ?ad=<span className="tag">AD-0042-IN320</span></span>
            </div>
          </Reveal>
          <Reveal show={n >= 2} className="glass thin" style={{ padding: "12px 16px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, textAlign: "center" }}>
            {[["A", "30%"], ["B", "30%"], ["C", "30%"], ["Holdout", "10%"]].map(([g, p]) => (
              <div key={g}><div className="num" style={{ fontSize: 20 }}>{p}</div><div className="cap">{g}</div></div>
            ))}
          </Reveal>
          <Reveal show={n >= 3} className="glass thin" style={{ padding: "12px 16px", borderLeft: "3px solid var(--fail)" }}>
            <b>Re-upload detected.</b> <span className="cap">New ad server ID</span> <span className="mono">gam_139912007</span> <span className="cap">matched by file, re-linked to</span> <span className="tag">AD-0042-IN320</span>
          </Reveal>
          <Reveal show={n >= 4} className="cap">Unmatched views today: <b style={{ color: "var(--pass)" }}>0.2%</b>, sent to a daily review.</Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ 10 */
function Report() {
  const cols = [
    ["Make", C.creative, [["Brief to live", "2 days"], ["Check findings auto-fixed", "5 of 5"]]],
    ["Approve", C.people, [["Brand review rounds", "1"], ["Time to sign-off", "2 h 22 m"]]],
    ["Deliver", C.placement, [["Click rate", "1.17%"], ["Extra sales vs holdout", "+35%"]]],
    ["Learn", C.insights, [["Winning concept", "A, +45%"], ["Score said 86; result", "Top 15%"]]],
  ];
  const recs = ["Lead with time-of-day headlines for office goers; confirm with a headline-only test.", "Add “visible offer badge” to Kesari’s brand kit, so the first draft gets it right.", "Refresh concepts every two weeks; the winner started to tire on day six.", "Add this campaign’s results to the data behind both scores."];
  const n = useSteps([1600]);
  return (
    <Slide agent="Insights agent" color={C.insights}
      title={<>Every campaign <em>makes the next one better.</em></>}
      points={[
        <>One report covers the <b>whole journey</b>: how fast, how many rounds, how it delivered, what won.</>,
        <>Recommendations go straight into the <b>next brief and the brand kit</b>.</>,
        <>Scores are <b>re-trained on results</b>, so they get more accurate every campaign.</>,
      ]}
      outcome="Each campaign starts with what the last one learned.">
      <div style={{ display: "grid", gap: 16, height: "100%", alignContent: "center" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
          {cols.map(([t, c, ms], i) => (
            <motion.div key={t} className="glass thin" style={{ padding: "14px 14px", borderTop: `3px solid ${c}` }}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.3 + i * 0.15 }}>
              <div className="lbl" style={{ marginBottom: 6 }}>{t}</div>
              {ms.map(([k, v]) => (
                <div key={k} style={{ marginTop: 8 }}>
                  <div className="cap" style={{ fontSize: 12 }}>{k}</div>
                  <div className="num" style={{ fontSize: 20 }}>{v}</div>
                </div>
              ))}
            </motion.div>
          ))}
        </div>
        <Reveal show={n >= 1} className="glass thin" style={{ padding: "16px 18px", borderLeft: "3px solid #35c2b0" }}>
          <div className="lbl" style={{ marginBottom: 8 }}>We recommend, for the next campaign</div>
          <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6, color: "var(--muted)", fontSize: 15 }}>
            {recs.map((r) => <li key={r}>{r}</li>)}
          </ol>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ 11 */
function Architecture() {
  const layers = [
    ["Inputs", "#9aa4b2", ["Brief", "Brand kit as data", "Media plan", "Past performance"]],
    ["Agents", C.creative, ["Creative", "Compliance", "Placement", "Insights"]],
    ["Core services", C.placement, ["Asset registry and IDs", "Rules engine", "Model router", "Approval workflow"]],
    ["Delivery", C.compliance, ["mCanvas ad server", "Other ad servers via API", "Content credentials"]],
    ["Data", C.insights, ["Events by ad ID", "Warehouse", "Score training"]],
  ];
  return (
    <Slide agent="How it’s built" color={C.placement}
      title={<>Buy the models. <em>Build what’s ours.</em></>}
      points={[
        <><b>Buy:</b> image, video and copy models behind a router, so we can switch as quality and prices change.</>,
        <><b>Build:</b> the rules engine, brand kits as data, the ID registry, approvals and the learning loop. They’re specific to our formats.</>,
        <>The one non-negotiable: <b>a stable ad ID</b> that survives every system, or the learning loop breaks.</>,
      ]}
      outcome="Our advantage is the checks, the IDs and our performance history.">
      <div style={{ display: "grid", gap: 10, height: "100%", alignContent: "center" }}>
        {layers.map(([name, c, items], i) => (
          <motion.div key={name} style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 12, alignItems: "center" }}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease, delay: 0.25 + i * 0.15 }}>
            <div className="lbl" style={{ color: c }}>{name}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {items.map((it) => (
                <span key={it} className="glass thin" style={{ padding: "9px 14px", fontSize: 14, borderTop: `2px solid ${c}`, flex: "1 1 auto", textAlign: "center" }}>{it}</span>
              ))}
            </div>
          </motion.div>
        ))}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="cap" style={{ marginTop: 6, paddingLeft: 132 }}>
          People sit between Agents and Delivery: studio edits and brand approval.
        </motion.div>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ 12 */
function Roadmap() {
  const phases = [
    ["0–3 months", "Check and place", C.compliance, ["Compliance agent on what the studio already makes", "Placement agent and IDs to the ad server", "Measure: hours per campaign, first-time pass rate"]],
    ["3–6 months", "Create and approve", C.creative, ["Creative agent with past-winner patterns", "Studio edits and one-thread brand approval", "Measure: review rounds, time to sign-off"]],
    ["6–12 months", "Learn and open up", C.insights, ["Insights agent, scores trained on results", "DCO with holdouts on mCanvas", "Self-serve pilot with a few brands"]],
  ];
  return (
    <Slide agent="Roadmap" color={C.plan}
      title={<>Start where the hours are. <em>Value in the first quarter.</em></>}
      points={[
        <>Phase 1 checks and places what the studio <b>already makes</b>, so value lands before any generation.</>,
        <>Each phase has one measure that decides whether the next one starts.</>,
        <>First 30 days: sit with the studio and ops, map the real workflow, and confirm the first metric.</>,
      ]}
      outcome="A platform the studio relies on first, and brands could use themselves later.">
      <div style={{ display: "grid", gap: 14, height: "100%", alignContent: "center" }}>
        <div style={{ position: "relative", height: 6, borderRadius: 4, background: "rgba(255,255,255,.1)", margin: "0 6px 6px" }}>
          <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.6, ease, delay: 0.3 }}
            style={{ height: "100%", borderRadius: 4, background: "linear-gradient(90deg,#ef6b4f,#35c2b0,#7fb4ff)" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
          {phases.map(([when, name, c, items], i) => (
            <motion.div key={name} className="glass thin" style={{ padding: "16px 16px", borderTop: `3px solid ${c}`, minHeight: 280 }}
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.5 + i * 0.25 }}>
              <div className="cap">{when}</div>
              <div className="num" style={{ fontSize: 22, margin: "2px 0 10px" }}>{name}</div>
              <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8, fontSize: 14.5, color: "var(--muted)" }}>
                {items.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ registry */
export const SLIDES = [
  { id: "plan", label: "Plan", C: Title,
    notes: ["This is how I’d approach the creative platform. It’s a starting hypothesis; discovery with the studio would change parts of it.", "One thread through everything: an ad ID that never changes."] },
  { id: "why", label: "Why", C: Problem,
    notes: ["The time split is illustrative. My first step would be measuring the real one with the studio.", "Most of the lost time is in handoffs, and agents handle that kind of work well."] },
  { id: "flow", label: "Flow", C: Flow,
    notes: ["Four agents, two human checkpoints. People keep the judgment calls: quality and brand sign-off.", "The loop closes: learnings feed the next brief."] },
  { id: "create", label: "Create", C: Creative,
    notes: ["Generating ads is easy now. Our advantage is our own performance data on our formats.", "Past patterns guide the draft. We still try ideas that break them, and test those."] },
  { id: "check", label: "Check", C: Compliance,
    notes: ["Order matters: technical checks first, because a broken file can’t be read. Judgment checks last.", "Batch the fixes: one new version, one full re-run. Later edits re-run only what they touch.", "Legal text comes from an approved library, never generated."] },
  { id: "score", label: "Score", C: Scores,
    notes: ["Two scores answer two questions. Must-pass rules aren’t averaged, so a legal failure can’t hide behind a 92.", "Calibration is what makes a score trustworthy: publish how often 90+ actually passed.", "With little data, confidence is low, and we say so. A precise-looking score on thin data misleads."] },
  { id: "approve", label: "Approve", C: Approve,
    notes: ["The score flagged the small offer; the studio fixed it before the brand saw it. That’s why brand approved first time.", "Approval speed is a product metric. Repeated brand comments become brand-kit rules."] },
  { id: "place", label: "Place", C: Placement,
    notes: ["Rule: auto-approve simple resizes; send material changes back to the brand. The strip drops the product, so it goes back.", "Ads go to the ad server by API, so the ID mapping is recorded from the start."] },
  { id: "live", label: "Live", C: Live,
    notes: ["Video has a standard for this: a registered ID in VAST’s UniversalAdId. Display doesn’t, so we put the ID in the ad’s own links, upload by API, and match files.", "Week one is a fair test; otherwise DCO chases early luck."] },
  { id: "learn", label: "Learn", C: Report,
    notes: ["The report covers production and approval as well as delivery.", "Caveat I’d call out: concept A also differed in background and badge, so a headline-only test confirms the learning."] },
  { id: "build", label: "Build", C: Architecture,
    notes: ["Buy models behind a router; build the rules engine, registry, approvals and learning loop.", "The stable ID is the one thing I wouldn’t compromise on."] },
  { id: "roadmap", label: "Roadmap", C: Roadmap,
    notes: ["Phase 1 earns trust on existing work before we generate anything.", "Close: in my first 30 days I’d sit with the studio and ops and pick the first metric together."] },
];
