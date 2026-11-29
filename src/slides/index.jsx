import React from "react";
import { motion } from "framer-motion";
import Ad from "../components/Ad.jsx";
import { Slide, Reveal, Count, useSteps, rise, stagger, ease } from "../components/ui.jsx";
import { Workflows, Canvas, Formats, Personalise, Results, Build, Roadmap, First90, Cost, SelfServe } from "./more.jsx";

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
  const promises = [
    ["Fewer platform rejections", "Checks run before ops ever sees an ad", "#ef6b4f"],
    ["Fewer brand rejections", "Every ad arrives with the reasons it should work", "#a99bff"],
    ["A smarter next campaign", "Results come back to the same ad ID", "#7fb4ff"],
  ];
  return (
    <div className="slide" style={{ "--c": C.plan }}>
      <motion.div className="copy" variants={stagger(0.1, 0.1)} initial="hidden" animate="show" style={{ maxWidth: 600 }}>
        <motion.div variants={rise}><span className="glass pill chip"><i />A plan for Affinity’s creative platform</span></motion.div>
        <motion.h1 variants={rise} className="head" style={{ fontSize: "clamp(38px, 4.2vw, 62px)" }}>
          A brief comes in. <em>Approved ads go live the next day.</em>
        </motion.h1>
        <motion.p variants={rise} style={{ margin: 0, color: "var(--muted)", fontSize: 19, maxWidth: "46ch" }}>
          Told through one campaign: Bombay Bun Co.’s ₹199 match-night combo, running on mCanvas.
        </motion.p>
        <motion.div variants={stagger(0.12, 0)} style={{ display: "grid", gap: 10, marginTop: 4 }}>
          {promises.map(([t, d, c]) => (
            <motion.div key={t} variants={rise} className="glass thin" style={{ padding: "12px 16px", display: "flex", gap: 14, alignItems: "center", borderLeft: `3px solid ${c}` }}>
              <div>
                <div className="lbl" style={{ fontSize: 16 }}>{t}</div>
                <div className="cap">{d}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        <motion.div variants={rise} className="hint">Fictional brand. Figures are illustrative and would be validated in discovery.</motion.div>
      </motion.div>
      <div style={{ position: "relative", height: "min(600px, 100%)", minHeight: 480 }}>
        <motion.div className="glass" style={{ position: "absolute", left: "0%", top: "16%", width: "38%", padding: "16px 18px", zIndex: 2 }}
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease, delay: 0.3 }}>
          <div className="cap">Monday, 10:04 am</div>
          <div className="lbl" style={{ margin: "4px 0 8px" }}>From: Bombay Bun Co.</div>
          <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.5 }}>
            Match-night combo, ₹199. App users in Mumbai, 18–30. Full screen, article box, homepage strip and a 15s pre-roll. Logo bottom-left. Family-safe. Live by Tuesday?
          </div>
        </motion.div>
        <motion.svg viewBox="0 0 80 20" style={{ position: "absolute", left: "39%", top: "33%", width: "8%" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} aria-hidden="true">
          <path d="M2 10 H74 M66 3 L74 10 L66 17" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
        <motion.div className="glass" style={{ position: "absolute", left: "47%", top: "0%", width: "29%", padding: 10, zIndex: 2 }}
          initial={{ opacity: 0, y: 40, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: -3 }} transition={{ duration: 1, ease, delay: 1.2 }}>
          <Ad size="tall" state="final" />
        </motion.div>
        <motion.div className="glass" style={{ position: "absolute", right: "0%", top: "24%", width: "38%", padding: 10, zIndex: 3 }}
          initial={{ opacity: 0, y: 40, rotate: 3 }} animate={{ opacity: 1, y: 0, rotate: 3 }} transition={{ duration: 1, ease, delay: 1.4 }}>
          <Ad size="mrec" state="final" />
        </motion.div>
        <motion.div className="glass" style={{ position: "absolute", right: "0%", bottom: "6%", width: "60%", padding: 8, zIndex: 4 }}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 1.6 }}>
          <Ad size="strip" state="final" />
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="cap"
          style={{ position: "absolute", left: "0%", bottom: "8%", width: "36%" }}>
          Tuesday: four placements, approved by the studio and the brand, each with its own ad ID.
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 2 */
function TimeBar({ label, parts, total, delay, legend }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span className="lbl">{label}</span>
        <span className="cap">{total}</span>
      </div>
      <div style={{ display: "flex", gap: 3, height: 46 }}>
        {parts.map(([name, w, c], i) => (
          <motion.div key={name} initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, ease, delay: delay + i * 0.12 }}
            style={{ width: `${w}%`, transformOrigin: "left", borderRadius: 8, background: c, display: "flex", alignItems: "center", padding: "0 8px", overflow: "hidden" }}>
            {!legend && <span style={{ fontSize: 12, fontWeight: 600, color: "#fff", whiteSpace: "nowrap", textShadow: "0 1px 2px rgba(0,0,0,.4)" }}>{name}</span>}
          </motion.div>
        ))}
      </div>
      {legend && (
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 10 }}>
          {parts.map(([name, , c]) => (
            <span key={name} className="cap" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
              <i style={{ width: 10, height: 10, borderRadius: 3, background: c, display: "inline-block" }} />{name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
function Brief() {
  const red = "rgba(239,107,79,.6)", teal = "linear-gradient(160deg,#35c2b0,#1f8a80)", violet = "rgba(169,155,255,.55)", gold = "rgba(244,166,42,.6)";
  const n = useSteps([1800, 3200]);
  return (
    <Slide agent="The brief" color={C.compliance}
      title={<>Monday, 10 am. A brief arrives. Today it takes <em>most of the week.</em></>}
      points={[
        <>Bombay Bun Co. wants its <b>₹199 combo</b> in four placements: app full screen, article box, homepage strip and pre-roll.</>,
        <>Its rules: logo bottom-left, family-safe copy, price shown with terms.</>,
        <>Today that takes about <b>four days</b>. Only one of them goes into the idea; the rest is resizing, rework and approvals by email.</>,
      ]}
      outcome="Same brief, live by Tuesday, with the studio’s time spent on the idea.">
      <div style={{ display: "grid", gap: 26, height: "100%", alignContent: "center" }}>
        <TimeBar label="Today" total="about 4 days" delay={0.3}
          parts={[["Brief", 12, red], ["Concept", 25, teal], ["Resizing", 19, red], ["Rework", 12, red], ["Brand approval by email", 25, red], ["Live", 7, red]]} />
        <Reveal show={n >= 1}>
          <TimeBar label="With the platform" total="about 1 day" delay={1.9}
            legend parts={[["Agents draft, check and resize", 4, gold], ["Studio: idea and edit", 12, teal], ["One brand review", 6, violet], ["Live", 3, gold]]} />
        </Reveal>
        <Reveal show={n >= 2} className="glass thin" style={{ padding: "16px 18px", display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
          {[["Resizing", "done by the placement agent"], ["Rework", "caught by checks before review"], ["Approval", "one round, in one place"]].map(([k, v]) => (
            <div key={k}><div className="lbl">{k}</div><div className="cap">{v}</div></div>
          ))}
        </Reveal>
        <Reveal show={n >= 2} className="hint">Illustrative. My first step would be measuring the real split with the studio.</Reveal>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ 3 */
const FLOW_INFO = {
  "Brief": ["Rules become checks", "#9aa4b2"],
  "Creative agent": ["Better first drafts", "#35c2b0"],
  "Compliance agent": ["Fewer platform rejections", "#ef6b4f"],
  "Studio and brand": ["Fewer brand rejections", "#a99bff"],
  "Placement agent": ["The right ad in every slot", "#f4a62a"],
  "Live on mCanvas": ["Results by ad ID", "#9aa4b2"],
  "Insights agent": ["A smarter next campaign", "#7fb4ff"],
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
      title={<>With the platform, every step has <em>one job and one outcome.</em></>}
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
  const pats = [["Match-moment headline", 138, "click index"], ["Visible price badge", 124, "+24% clicks"], ["Large food shot", 115, "+15% clicks"], ["“Order now” button", 109, "+9% clicks"]];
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
          <div className="cap" style={{ marginBottom: 10 }}>Food delivery and QSR, 18–30, app full screen</div>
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
            <ConceptCard title="Two burgers. One price." tone="#5a2a1c" />
            <ConceptCard title="Hot at your door in 30." tone="#1f4c5c" />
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
  const rows = [["Headline type", 30, 90, "Match-moment: indexed 138"], ["Price visibility", 25, 40, "Small text; price badges did 24% better"], ["Food shot", 20, 80, "Burger large and clear"], ["Button text", 15, 85, "Beat “View menu” by 9%"], ["Contrast", 10, 75, "Sub-line is faint"]];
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
          <b>Suggested fix:</b> show ₹199 as a visible badge. Estimated creative score <b>73 → 86</b>. The studio sees this before the brand does.
        </Reveal>
      </div>
    </Slide>
  );
}

/* ------------------------------------------------------------------ registry */
export const SLIDES = [
  { id: "plan", label: "Plan", C: Title, notes: ["I’ll tell this as one campaign, end to end: a burger chain’s match-night combo on mCanvas.", "It’s a starting hypothesis. Discovery with the studio would change parts of it.", "Three outcomes to listen for: fewer platform rejections, fewer brand rejections, a smarter next campaign."] },
  { id: "brief", label: "Brief", C: Brief, notes: ["The time split is illustrative. My first step would be measuring the real one with the studio.", "The idea itself takes about a day. The platform goes after the other three."] },
  { id: "flow", label: "Flow", C: Flow, notes: ["Each step maps to one outcome. Agents take the repeatable work; people keep quality and sign-off.", "The loop closes: learnings feed the next brief."] },
  { id: "workflows", label: "Workflows", C: Workflows,
    notes: ["The JD asks for separate branding and performance workflows. I’d build one engine with settings per workflow, so we maintain one platform.", "Branding leans on rich media and people; performance leans on feeds, rules and sampling."] },
  { id: "create", label: "Create", C: Creative, notes: ["Generating ads is easy now. Our advantage is our own performance data on our formats.", "Past patterns guide the draft. We still try ideas that break them, and test those."] },
  { id: "check", label: "Check", C: Compliance, notes: ["Order matters: technical checks first, because a broken file can’t be read. Judgment checks last.", "Batch the fixes: one new version, one full re-run. Later edits re-run only what they touch.", "Legal text comes from an approved library, never generated."] },
  { id: "score", label: "Score", C: Scores, notes: ["Two scores answer two questions. Must-pass rules aren’t averaged, so a legal failure can’t hide behind a 92.", "Calibration is what makes a score trustworthy: publish how often 90+ actually passed.", "With little data, confidence is low, and we say so. A precise-looking score on thin data misleads."] },
  { id: "canvas", label: "Canvas", C: Canvas,
    notes: ["This is the collaboration piece of the JD: creative, ops, account and brand in one place.", "Roles decide who can edit, package, comment or approve. Comments pin to the ad, and every change is a version.", "Scoping call: start with roles, comments and version locks. Live co-editing is expensive and rarely needed for ad work."] },
  { id: "formats", label: "Formats", C: Formats,
    notes: ["Invite him to try the scratch card. Rich media is what mCanvas sells, and it reports interactions like scratches and taps.", "All seven output types in the JD come from one approved master: rich media, image sets, video, product ads, text copy and logos.", "Rule: auto-approve simple resizes; material layout changes go back to the brand."] },
  { id: "personalise", label: "Personalise", C: Personalise,
    notes: ["The JD talks about going from a handful of creatives to thousands. Generating them is easy; approving them is the hard part.", "Approve the template and rules once, check every variant automatically, sample a few for people.", "Opinary poll answers are a clean, consented signal for picking variants."] },
  { id: "results", label: "Results", C: Results,
    notes: ["Video has a standard for keeping IDs: a registered ID in VAST’s UniversalAdId. Display doesn’t, so the ID lives in the ad’s own links, uploads go by API, and files are matched.", "Caveat I’d call out: concept A also differed in background and badge, so a headline-only test confirms the learning."] },
  { id: "build", label: "Build", C: Build,
    notes: ["Buy models behind a router; build the library, rules engine, approvals and learning loop.", "The library answers the JD’s governance asks: catalogue, tags, search, versions and full provenance per asset."] },
  { id: "roadmap", label: "Roadmap", C: Roadmap,
    notes: ["Phase 1 earns trust on existing work before we generate anything.", "Self-serve comes last, with three design partners first. I shut down a self-serve product before; this is what I’d do differently.", "Close: in my first 30 days I’d sit with the studio and ops and pick the first metric together."] },
  { id: "first-90", label: "First 90 days", C: First90, backup: true,
    notes: ["Use if asked how I’d start or how I’d lead the team."] },
  { id: "cost", label: "Cost", C: Cost, backup: true,
    notes: ["Use if asked about model cost. The metric is cost per approved asset, because most drafts are discarded."] },
  { id: "self-serve", label: "Self-serve", C: SelfServe, backup: true,
    notes: ["Use if asked about the external product. Tie it to the Brand Center story."] },
];
