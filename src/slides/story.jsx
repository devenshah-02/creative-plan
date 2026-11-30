import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Ad from "../components/Ad.jsx";
import ScratchCard from "../components/ScratchCard.jsx";
import { Frame, Icon, Reveal, Count, useSteps, rise, stagger, ease } from "../components/ui.jsx";

export const COL = { creative: "#0e9f8e", checker: "#e0533d", scoring: "#d6418f", people: "#6c5ce7", placement: "#e08a10", insights: "#2f6fde", ink: "#14161f", grey: "#8b91a3" };
const AD_SIZE = { mrec: [300, 250], tall: [320, 480] };

/* ---------- helpers ---------- */

/** Cycles through options automatically until the viewer clicks one. */
function useCycle(count, ms = 2800, delay = 900) {
  const [i, setI] = useState(-1);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (manual) return undefined;
    let id;
    const t = setTimeout(() => {
      setI(0);
      id = setInterval(() => setI((v) => (v + 1) % count), ms);
    }, delay);
    return () => { clearTimeout(t); clearInterval(id); };
  }, [manual, count, ms, delay]);
  return [i, (k) => { setManual(true); setI(k); }];
}

/** Ad with an optional highlight box, given in the ad's own coordinates. */
export function HotAd({ state, size = "mrec", box, color, showZone, style }) {
  const [w, h] = AD_SIZE[size];
  return (
    <div style={{ position: "relative", borderRadius: 10, overflow: "hidden", ...style }}>
      <Ad state={state} size={size} showZone={showZone} style={{ boxShadow: "none" }} />
      {box && (
        <motion.div key={`pos-${box.join(",")}`} className="hot" style={{ "--c": color, left: `${(box[0] / w) * 100}%`, top: `${(box[1] / h) * 100}%`, width: `${(box[2] / w) * 100}%`, height: `${(box[3] / h) * 100}%` }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }} />
      )}
    </div>
  );
}

export function Opt({ on, onClick, n, title, sub, color }) {
  return (
    <button className={`opt ${on ? "on" : ""}`} style={{ "--c": color }} onClick={onClick} aria-pressed={on}>
      <span className="ic">{n}</span>
      <span style={{ minWidth: 0 }}>
        <span className="lbl" style={{ display: "block" }}>{title}</span>
        {sub && <span className="cap" style={{ display: "block", fontSize: 12.5 }}>{sub}</span>}
      </span>
    </button>
  );
}

export function Note({ color, children }) {
  return (
    <motion.div key={String(children)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}
      className="card flat pad" style={{ borderLeft: `4px solid ${color}`, fontSize: 15 }}>
      {children}
    </motion.div>
  );
}

function Arrow({ dir = "right", color = "#b8bdcc" }) {
  const r = { right: 0, down: 90, left: 180, up: 270 }[dir];
  return (
    <svg width="26" height="26" viewBox="0 0 22 22" style={{ transform: `rotate(${r}deg)`, flex: "none" }} aria-hidden="true">
      <path d="M3 11 H17 M12 6 L17 11 L12 16" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ================================================================ 1. Intro */
function Intro({ walk }) {
  const agents = [["creative", "Creative agent", "makes the ad", COL.creative], ["checker", "Checker agent", "catches problems", COL.checker], ["scoring", "Scoring agent", "rates it", COL.scoring], ["people", "Studio and brand", "approve it", COL.people], ["placement", "Placement agent", "fits every slot", COL.placement], ["insights", "Insights agent", "learns what worked", COL.insights]];
  return (
    <div className="frame" style={{ "--c": COL.ink }}>
      <motion.div className="fhead" variants={stagger(0.08, 0.02)} initial="hidden" animate="show">
        <motion.span variants={rise} className="eyebrow" style={{ "--c": COL.insights }}><Icon name="plan" />A plan for Affinity’s creative team</motion.span>
        <motion.h1 variants={rise} className="title" style={{ fontSize: "clamp(32px, 3.6vw, 52px)" }}>
          A Creative Platform that turns a brand’s brief into <em style={{ color: COL.creative }}>ready-to-run ads.</em>
        </motion.h1>
        <motion.p variants={rise} className="sub">Agents do the repetitive work. The studio and the brand make the final calls. Every campaign teaches the next one.</motion.p>
      </motion.div>
      <motion.div className="card stagecard" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.15 }}
        style={{ display: "grid", gridTemplateRows: "1fr auto", gap: 18 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1.2fr auto 1.1fr", alignItems: "center", gap: 14 }}>
          <motion.div className="card flat pad" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.6, ease }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", color: COL.grey }}><span style={{ width: 20 }}><Icon name="brief" /></span><span className="cap">The brief</span></div>
            <div className="lbl" style={{ margin: "6px 0" }}>From: Bombay Bun Co.</div>
            <div className="cap" style={{ fontSize: 14 }}>Match-night combo, ₹199. App users in Mumbai, plus Instagram and YouTube. Product photo and logo attached. Live by Tuesday?</div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}><Arrow /></motion.div>
          <div style={{ display: "grid", gap: 8 }}>
            {agents.map(([ic, name, job, c], i) => (
              <motion.div key={name} className="card flat" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.12, duration: 0.5, ease }}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderLeft: `4px solid ${c}` }}>
                <span style={{ width: 22, color: c }}><Icon name={ic} /></span>
                <b style={{ fontSize: 14.5 }}>{name}</b><span className="cap">{job}</span>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}><Arrow /></motion.div>
          <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.7, duration: 0.7, ease }} style={{ display: "grid", gridTemplateColumns: "0.8fr 1fr", gap: 10, alignItems: "center" }}>
            <Ad size="tall" state="final" />
            <div style={{ display: "grid", gap: 10 }}><Ad size="mrec" state="final" /><Ad size="strip" state="final" /></div>
          </motion.div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr) auto", gap: 12, alignItems: "stretch" }}>
          {walk && <motion.button className="navbtn primary" onClick={walk} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }} style={{ order: 4, alignSelf: "center", padding: "14px 20px" }}>See the product →</motion.button>}
          {[["About 1 day", "from brief to live ads, down from about 4", COL.creative], ["Fewer rejections", "problems are fixed before anyone sees them", COL.checker], ["Smarter every time", "results feed straight into the next brief", COL.insights]].map(([a, b, c], i) => (
            <motion.div key={a} className="card flat pad" style={{ borderTop: `3px solid ${c}` }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.1 + i * 0.12 }}>
              <div className="num" style={{ fontSize: 22 }}>{a}</div><div className="cap">{b}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ================================================================ 2. Today */
function Today() {
  const email = "Hi team, we’re launching a match-night combo at ₹199 in Mumbai. We want app users aged 18–30 to order on match nights. We need a full-screen app ad, an article box, a homepage strip and a 15-second video. We also want it on Instagram and YouTube, in English and Hindi. Use our product photo and logo exactly as attached. Keep it family-safe and show the price with terms. Can it be live by Tuesday?";
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => { i += 3; setTyped(email.slice(0, i)); if (i >= email.length) clearInterval(id); }, 22);
    return () => clearInterval(id);
  }, []);
  const steps = [
    ["Account manager reads the brief and clarifies details by email", "half a day", false],
    ["Designer makes the ad", "1 day", false],
    ["Someone resizes it by hand for every slot", "most of a day", false],
    ["Rejected at upload: logo in the wrong place. Redo.", "half a day", true],
    ["Brand approves over email, after two or three rounds", "1 day", true],
    ["Ops uploads it to the ad server", "a few hours", false],
  ];
  const n = useSteps(steps.map((_, i) => 2200 + i * 650).concat([6600]));
  return (
    <Frame color={COL.checker} icon="brief" eyebrow="How it works today"
      title={<>A brand sends a brief. Then come <em>days of back-and-forth.</em></>}
      sub="A media brief tells us what the brand wants to say, to whom, and where the ads will run. Here is what happens next."
      sideTitle="What goes wrong"
      side={[<><b>Slow:</b> every step waits for a person or an email.</>, <><b>Rework:</b> ads get rejected for rules nobody checked early.</>, <><b>Nothing learned:</b> results rarely reach the next brief.</>]}
      outcomeLabel="The opportunity" outcome="Take out the waiting and rework, so the team spends its time on the idea.">
      <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 18, height: "100%" }}>
        <div className="card flat pad" style={{ alignSelf: "start" }}>
          <div className="cap">Monday, 10:04 am</div>
          <div className="lbl" style={{ margin: "4px 0 2px" }}>From: marketing@bombaybun.example</div>
          <div className="cap" style={{ marginBottom: 10 }}>Subject: Match-night combo ads</div>
          <div style={{ fontSize: 15, lineHeight: 1.6, minHeight: 190 }}>{typed}</div>
        </div>
        <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
          {steps.map(([t, d, loop], i) => (
            <Reveal key={t} show={n >= i + 1} className="card flat" style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 12, borderLeft: `4px solid ${loop ? COL.checker : "#d5d9e4"}` }}>
              <span className="pill" style={{ minWidth: 26, justifyContent: "center" }}>{i + 1}</span>
              <span style={{ flex: 1, fontSize: 14.5 }}>{t}</span>
              <span className="cap" style={{ whiteSpace: "nowrap", color: loop ? COL.checker : undefined, fontWeight: loop ? 600 : 400 }}>{loop ? "↻ " : ""}{d}</span>
            </Reveal>
          ))}
          <Reveal show={n >= 7} className="card flat pad" style={{ background: "#fff5f2", borderColor: "#f6d3ca" }}>
            <b>About 4 days in total.</b> <span className="cap" style={{ fontSize: 14 }}>Only about one of them is spent on the idea itself. (Illustrative; I’d measure the real split first.)</span>
          </Reveal>
        </div>
      </div>
    </Frame>
  );
}

/* ================================================================ North star and value */
function NorthStar() {
  const [camp, setCamp] = useState(60);
  const [hrs, setHrs] = useState(18);
  const [rework, setRework] = useState(6);
  const [rate, setRate] = useState(1000);
  const [run, setRun] = useState(300000);
  const BUILD = 5000000; // one-time build, illustrative
  const ADS_PER_CAMPAIGN = 14;
  const saved = camp * (hrs + rework);
  const gross = saved * rate;
  const net = gross - run;
  const perAd = run / (camp * ADS_PER_CAMPAIGN);
  const payback = net > 0 ? BUILD / net : null;
  const fmtL = (v) => {
    const a = Math.abs(v), sign = v < 0 ? "−" : "";
    if (a >= 10000000) return `${sign}₹${(a / 10000000).toFixed(2)} crore`;
    if (a >= 100000) return `${sign}₹${(a / 100000).toFixed(1)} lakh`;
    return `${sign}₹${Math.round(a).toLocaleString("en-IN")}`;
  };
  const pillars = [
    ["Save cost", COL.creative, "Studio and ops hours spent on resizing, rework, trafficking and email approvals come back to the team."],
    ["Grow revenue", COL.placement, "Campaigns go live sooner, the same studio handles more campaigns, and better results bring bigger renewals."],
    ["Reduce risk", COL.checker, "Fewer rejected ads, no changes to brand assets or legal copy, and a record of every decision."],
    ["Open a new business", COL.insights, "The same platform, opened to brands as self-serve once the studio relies on it."],
  ];
  const slider = (label, v, set, min, max, step, show) => (
    <label style={{ display: "grid", gap: 2, fontSize: 13 }}>
      <span style={{ display: "flex", justifyContent: "space-between" }}><span className="cap">{label}</span><b>{show}</b></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} />
    </label>
  );
  return (
    <Frame full color={COL.people} icon="plan" eyebrow="What we optimise for"
      title={<>One north star: <em>campaigns live within a day, right the first time.</em></>}
      sub="Every agent and every screen exists to move this number. Below it: the value it creates, the inputs we manage, and what must never get worse.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16, height: "100%" }}>
        <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
          <motion.div className="card flat" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}
            style={{ padding: "18px 20px", display: "grid", gridTemplateColumns: "1fr auto", gap: 16, alignItems: "center", background: "linear-gradient(120deg, rgba(108,92,231,.1), rgba(255,255,255,.9))" }}>
            <div>
              <div className="cap" style={{ fontWeight: 700, color: COL.people }}>North star</div>
              <div className="num" style={{ fontSize: 24, lineHeight: 1.2, marginTop: 4 }}>Share of campaigns live within one working day of the brief, with no ad rejected</div>
              <div className="cap" style={{ marginTop: 6, fontSize: 14 }}>It moves only if every part works: briefs are clear, drafts are good, checks catch problems, the brand approves in one round, and trafficking is automatic.</div>
            </div>
            <div style={{ display: "grid", gap: 6, textAlign: "center" }}>
              <div className="pill" style={{ justifyContent: "center" }}>Baseline: measured in month 1</div>
              <div className="num" style={{ fontSize: 34, color: COL.people }}>70%</div>
              <div className="cap" style={{ fontSize: 12 }}>illustrative target, month 12</div>
            </div>
          </motion.div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {pillars.map(([t, c, d], j) => (
              <motion.div key={t} className="card flat pad" style={{ borderTop: `4px solid ${c}` }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + j * 0.1, duration: 0.5, ease }}>
                <div className="lbl" style={{ fontSize: 15.5 }}>{t}</div>
                <div className="cap" style={{ fontSize: 13.5, marginTop: 4 }}>{d}</div>
              </motion.div>
            ))}
          </div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} style={{ display: "grid", gap: 8 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <b style={{ fontSize: 13.5, minWidth: 120 }}>Inputs we manage</b>
              {["Brief to live time", "First-time pass rate", "Brand review rounds", "Lift vs no-ad group", "Cost per approved ad", "Share of campaigns on the platform"].map((x) => <span key={x} className="pill" style={{ background: "#efedff", color: "#4a3fc4" }}>{x}</span>)}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              <b style={{ fontSize: 13.5, minWidth: 120 }}>Guardrails</b>
              {["Zero changes to locked brand assets", "Zero legal-copy errors", "Brand satisfaction holds or improves", "Creative quality score holds"].map((x) => <span key={x} className="pill" style={{ background: "#fff0ec", color: "#b23a26" }}>{x}</span>)}
            </div>
          </motion.div>
        </div>
        <motion.div className="card flat pad" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.5, ease }} style={{ display: "grid", gap: 8, alignContent: "start" }}>
          <div>
            <div className="lbl" style={{ fontSize: 15.5 }}>Is it worth it?</div>
            <div className="cap" style={{ fontSize: 12 }}>Net of what the platform costs to run. Defaults are illustrative; real ones set in month 1.</div>
          </div>
          {slider("Campaigns a month", camp, setCamp, 10, 200, 5, camp)}
          {slider("Hours saved per campaign", hrs, setHrs, 4, 40, 1, `${hrs} h`)}
          {slider("Rework hours avoided per campaign", rework, setRework, 0, 20, 1, `${rework} h`)}
          {slider("Cost of a studio or ops hour", rate, setRate, 300, 3000, 100, `₹${rate.toLocaleString("en-IN")}`)}
          {slider("Platform running cost a month", run, setRun, 100000, 1000000, 50000, fmtL(run))}
          <div style={{ display: "grid", gap: 6, borderTop: "1px solid var(--line)", paddingTop: 8 }}>
            {[["Net saving a month", fmtL(net), COL.people], ["Net saving a year", fmtL(net * 12)], ["Cost per approved ad", fmtL(perAd)], ["Payback on a ₹50 lakh build", payback ? `${payback.toFixed(1)} months` : "not yet"]].map(([k, v, c]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}><span className="cap">{k}</span><b className="num" style={{ fontSize: 18, color: c }}>{v}</b></div>
            ))}
          </div>
          <div className="cap" style={{ fontSize: 11.5 }}>{saved.toLocaleString("en-IN")} hours back a month · 14 ads per campaign · time only, revenue on top</div>
        </motion.div>
      </div>
    </Frame>
  );
}

/* ================================================================ 3. Platform at a glance */
function Platform({ go, walk }) {
  const nodes = [
    ["brief", "Brief", "The brand’s request", null, COL.grey],
    ["creative", "Creative agent", "Makes the first draft", 6, COL.creative],
    ["checker", "Checker agent", "Catches and fixes problems", 7, COL.checker],
    ["scoring", "Scoring agent", "Rates it before the brand sees it", 8, COL.scoring],
    ["people", "Studio and brand", "Polish and approve", 9, COL.people],
    ["placement", "Placement agent", "Fits every booked slot", 10, COL.placement],
    ["live", "Live", "Ads go live", null, COL.grey],
    ["insights", "Insights agent", "Learns what worked", 13, COL.insights],
  ];
  return (
    <Frame full color={COL.creative} icon="creative" eyebrow="The platform"
      title={<>One brief, <em>five agents</em> and two human checks.</>}
      sub="An agent is software that does one job on its own, like a junior on the team. People still make the creative calls. Click any agent to see its work.">
      <div style={{ display: "grid", gap: 26, height: "100%", alignContent: "center" }}>
        <div style={{ display: "flex", alignItems: "stretch", gap: 6 }}>
          {nodes.map(([ic, name, job, target, c], i) => (
            <React.Fragment key={name}>
              <motion.button onClick={() => target && go(target)} disabled={!target}
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.12, duration: 0.5, ease }}
                whileHover={target ? { y: -4 } : undefined}
                className="card" style={{ flex: 1, minWidth: 0, padding: "14px 10px", textAlign: "left", cursor: target ? "pointer" : "default", borderTop: `4px solid ${c}`, background: target ? "#fff" : "#f8f9fb", display: "grid", gap: 8, alignContent: "start" }}>
                <span style={{ width: 34, height: 34, borderRadius: 10, display: "grid", placeItems: "center", background: `color-mix(in srgb, ${c} 12%, white)`, color: c, padding: 6 }}><Icon name={ic} /></span>
                <span className="lbl" style={{ fontSize: 15 }}>{name}</span>
                <span className="cap">{job}</span>
                {target && <span style={{ fontSize: 12.5, fontWeight: 600, color: c }}>See it work →</span>}
                {ic === "people" && <span className="pill" style={{ justifySelf: "start" }}>People</span>}
              </motion.button>
              {i < nodes.length - 1 && <motion.div style={{ alignSelf: "center" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.12 }}><Arrow /></motion.div>}
            </React.Fragment>
          ))}
        </div>
        <motion.div className="card flat" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.5, ease }}
          style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", borderLeft: `4px solid ${COL.people}` }}>
          <span style={{ width: 26, color: COL.people }}><Icon name="people" /></span>
          <span style={{ flex: "1 1 320px" }}><b>Shared workspace underneath it all.</b> <span className="cap" style={{ fontSize: 14 }}>Designers, ops, account managers and the brand see the same brief, ads, comments and versions.</span></span>
          {walk && <button className="navbtn" onClick={walk}>See how the product looks →</button>}
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} style={{ position: "relative", height: 46 }}>
          <svg viewBox="0 0 1000 46" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden="true">
            <path d="M920 2 V30 Q920 40 910 40 H70 Q60 40 60 30 V8" fill="none" stroke={COL.insights} strokeWidth="2" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
            <path d="M54 14 L60 4 L66 14" fill="none" stroke={COL.insights} strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="cap" style={{ position: "absolute", left: "50%", top: 26, transform: "translateX(-50%)", background: "#fff", padding: "0 10px", color: COL.insights, fontWeight: 600 }}>What worked goes into the next brief</span>
        </motion.div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
          {[["Faster", "Brief to live ads in about a day", COL.creative], ["Fewer rejections", "From the publisher and from the brand", COL.checker], ["Smarter", "Each campaign learns from the last", COL.insights]].map(([a, b, c], i) => (
            <motion.div key={a} className="card flat pad" style={{ borderLeft: `4px solid ${c}` }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 + i * 0.12 }}>
              <div className="lbl" style={{ fontSize: 16 }}>{a}</div><div className="cap">{b}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ================================================================ 4. Creative agent */
const CREATIVE_PARAMS = [
  ["The brief", "Headline and price", [12, 58, 196, 76], "The headline and the ₹199 price come straight from the brief."],
  ["Brand kit", "Colours, font, logo", [254, 14, 32, 32], "Colours, fonts and logo come from Bombay Bun Co.’s brand guidelines. Where the logo sits is set by each placement’s spec."],
  ["Locked brand assets", "Product photo and logo", [146, 100, 152, 138], "The brand’s product photo and logo are locked. The agent can place and resize them, but never redraw or recolour them."],
  ["What worked before", "Past campaigns", [146, 100, 152, 138], "Similar past campaigns did best with a big food photo, so the burger leads."],
  ["Call to action", "The button", [14, 186, 108, 38], "“Order now” did better than “View menu” in past campaigns."],
  ["Languages", "English and Hindi", [12, 58, 196, 76], "It rewrites the line for each language so it sounds natural there, then the brand approves each language’s copy once."],
  ["Three versions", "To test against each other", null, "It makes three versions, so we can see which one people respond to."],
];
function CreativeAgent() {
  const [i, pick] = useCycle(CREATIVE_PARAMS.length, 2800, 1200);
  const cur = CREATIVE_PARAMS[i];
  return (
    <Frame color={COL.creative} icon="creative" eyebrow="Agent 1 · Creative agent"
      title={<>The Creative agent <em>makes the first draft.</em></>}
      sub="It reads the brief, the brand’s rules and what worked before, then designs the ad. Click each item to see where it shows up."
      side={["Reads the brief, the brand kit and past results.", "Designs a first draft and two other versions.", "Hands them to the Checker agent."]}
      outcome="A good first draft in minutes, so the studio starts from something solid.">
      <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: 18, height: "100%" }}>
        <div style={{ display: "grid", gap: 7, alignContent: "start" }}>
          <div className="cap" style={{ fontWeight: 600, marginBottom: 2 }}>What it takes care of</div>
          {CREATIVE_PARAMS.map(([t, s], k) => <Opt key={t} n={k + 1} title={t} sub={s} on={i === k} onClick={() => pick(k)} color={COL.creative} />)}
        </div>
        <div style={{ display: "grid", gap: 12, alignContent: "start", justifyItems: "center" }}>
          <div style={{ width: "min(100%, 420px)" }}>
            <HotAd state="draft" box={cur && cur[2]} color={COL.creative} />
          </div>
          <AnimatePresence mode="wait">
            {cur && cur[0] === "Three versions" ? (
              <motion.div key="v" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, width: "min(100%, 420px)" }}>
                {[["A", "Match night? Dinner’s sorted."], ["B", "Two burgers. One price."], ["C", "Hot at your door in 30."]].map(([k, t]) => (
                  <div key={k} className="card flat" style={{ padding: "8px 10px" }}><span className="pill">{k}</span><div style={{ fontSize: 13, fontWeight: 600, marginTop: 4 }}>{t}</div></div>
                ))}
              </motion.div>
            ) : null}
          </AnimatePresence>
          <div style={{ width: "min(100%, 420px)" }}>
            {cur ? <Note color={COL.creative}>{cur[3]}</Note> : <Note color={COL.creative}>Drafting the ad…</Note>}
          </div>
          <div className="cap" style={{ width: "min(100%, 420px)" }}>First drafts usually have a few problems. That’s what the next agent is for.</div>
        </div>
      </div>
    </Frame>
  );
}

/* ================================================================ Proposed architecture (strategic view) */
const LAYERS3 = [
  ["Experience", "Where creative, operations and brand teams work.", ["Creative Studio", "Campaign Workspace", "Review & Approval", "Asset Library"]],
  ["Workflow and agents", "Runs every task in order: state, retries and approvals.", null],
  ["Shared platform services", "Reusable capabilities behind every workflow.", ["Brand & Rulebook", "Asset & Version Management", "Creative QA & Validation", "Identity & Permissions"]],
  ["Integrations", "Proposed connections to the wider ad ecosystem.", ["Ad servers & DSPs", "Campaign & Order Systems", "Image, video and text models", "Performance Data Sources"]],
  ["Data and measurement", "What the platform learns from over time.", ["Asset & Campaign Data", "Performance Warehouse", "Experiments & Insights"]],
];
const PHILOSOPHY = [
  ["Build", "Own our differentiation", "Workflow orchestration, brand rules, creative QA, asset governance and performance learning.", "#14161f"],
  ["Integrate", "Connect the ecosystem", "Ad servers, DSPs, campaign systems and performance data sources.", "#2f6fde"],
  ["Buy", "Use outside innovation", "Foundation language models and image, video and embedding models, kept swappable.", "#8b91a3"],
];
function Architecture() {
  return (
    <Frame full color={COL.ink} icon="plan" eyebrow="Proposed production design"
      title={<>Own the workflow and the data. <em>Buy the models. Ship the smallest useful first release.</em></>}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 270px", gap: 16, height: "100%" }}>
        <div style={{ display: "grid", gap: 9, alignContent: "start" }}>
          {LAYERS3.map(([layer, desc, boxes], i) => (
            <motion.div key={layer} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.45, ease }}
              style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: 12, alignItems: "stretch" }}>
              <div style={{ display: "grid", alignContent: "center", gap: 2 }}>
                <span style={{ fontSize: 14, fontWeight: 700 }}>{i + 1}. {layer}</span>
                <span style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.35 }}>{desc}</span>
              </div>
              {boxes ? (
                <div className="archrow" style={{ display: "flex", gap: 8 }}>
                  {boxes.map((b) => (
                    <div key={b} style={{ flex: 1, minWidth: 0, padding: "11px 12px", borderRadius: 12, background: "#fff", border: "1px solid rgba(16,19,34,.1)", fontSize: 13.5, fontWeight: 600, display: "flex", alignItems: "center" }}>{b}</div>
                  ))}
                </div>
              ) : (
                <div style={{ padding: "10px 12px", borderRadius: 14, background: "linear-gradient(120deg, rgba(108,92,231,.08), rgba(255,255,255,.95))", border: "1.5px solid rgba(108,92,231,.35)", display: "grid", gap: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 700 }}>Workflow engine and agent orchestrator</span>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {[["Creative", COL.creative], ["Checker", COL.checker], ["Scoring", COL.scoring], ["Placement", COL.placement], ["Insights", COL.insights]].map(([n, c]) => (
                      <span key={n} className="pill" style={{ fontSize: 12.5, background: `color-mix(in srgb, ${c} 12%, white)`, color: c }}>{n} agent</span>
                    ))}
                    <span className="pill" style={{ fontSize: 12.5, background: "#efedff", color: "#4a3fc4" }}>◆ Human approval gates</span>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 700 }}>Across every layer</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{["Security", "Governance", "Monitoring", "Audit trail"].map((x) => <span key={x} className="pill" style={{ fontSize: 12.5 }}>{x}</span>)}</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="card flat" style={{ padding: "11px 14px", borderLeft: `4px solid ${COL.people}`, fontSize: 15 }}>
            Start with internal creative productivity and governance; expand into campaign intelligence and external self-service once the core workflow is proven.
          </motion.div>
        </div>
        <motion.div className="card flat pad" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.5, ease }} style={{ display: "grid", gap: 14, alignContent: "start" }}>
          <div className="lbl" style={{ fontSize: 15.5 }}>Our build philosophy</div>
          {PHILOSOPHY.map(([k, h, t, c]) => (
            <div key={k} style={{ display: "grid", gap: 3, paddingLeft: 10, borderLeft: `3px solid ${c}` }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: c }}>{k}</span>
              <span style={{ fontSize: 15, fontWeight: 700 }}>{h}</span>
              <span style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.4 }}>{t}</span>
            </div>
          ))}
          <span style={{ fontSize: 12.5, color: "var(--muted)", borderTop: "1px solid var(--line)", paddingTop: 10, lineHeight: 1.4 }}>What we build compounds over time: workflow knowledge, governed assets and performance data.</span>
        </motion.div>
      </div>
    </Frame>
  );
}

/* ================================================================ Branding or performance */
const TYPES = {
  performance: {
    label: "Performance", color: "#e08a10",
    rows: [["Goal", "Get people to order now"], ["What gets made", "Banners, product ads, short video"], ["How many versions", "Dozens to thousands"], ["Who reviews", "Rules check every version; people check a sample"], ["Success is", "Clicks, orders and return on spend"]],
  },
  branding: {
    label: "Branding", color: "#6c5ce7",
    rows: [["Goal", "Make people remember the brand"], ["What gets made", "Interactive ads, video, hero images"], ["How many versions", "A few, carefully made"], ["Who reviews", "People review every ad"], ["Success is", "Interaction, time spent, brand recall"]],
  },
};
function TypeSlide() {
  const words = [["match-night combo", null], ["₹199", "performance"], ["order", "performance"], ["on match nights", "performance"], ["launching", "branding"]];
  const n = useSteps([700, 1300, 1900, 2500, 3100, 3900]);
  const [t, setT] = useState("performance");
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (manual) return undefined;
    const a = setTimeout(() => setT("branding"), 7000);
    const b = setTimeout(() => setT("performance"), 11000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [manual]);
  const T = TYPES[t];
  const pick = (k) => { setManual(true); setT(k); };
  return (
    <Frame color={COL.people} icon="creative" eyebrow="Before drafting · Creative agent"
      title={<>First question: is this a <em>branding</em> ad or a <em>performance</em> ad?</>}
      sub="The Creative agent reads the brief and decides. The answer changes what gets made, how it’s reviewed and how success is measured."
      side={["Reads the goal in the brief: sales now, or remembering the brand.", "Picks the matching workflow before drafting anything.", "Asks a person when the brief is unclear."]}
      outcome="The right kind of ad from the first draft.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: 18, height: "100%" }}>
        <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
          <div className="card flat pad">
            <div className="cap" style={{ fontWeight: 600, marginBottom: 6 }}>Signals the agent found in the brief</div>
            <div style={{ fontSize: 15.5, lineHeight: 1.9 }}>
              We’re <Mark on={n >= 5} kind="branding">launching</Mark> a <Mark on={n >= 1}>match-night combo</Mark> at <Mark on={n >= 2} kind="performance">₹199</Mark>. We want app users to <Mark on={n >= 3} kind="performance">order</Mark> <Mark on={n >= 4} kind="performance">on match nights</Mark>.
            </div>
          </div>
          <Reveal show={n >= 6} className="card flat pad" style={{ borderLeft: `4px solid ${TYPES.performance.color}` }}>
            <div className="cap">The agent’s call</div>
            <div className="num" style={{ fontSize: 26 }}>Performance</div>
            <div className="cap" style={{ fontSize: 14 }}>Three signals point to orders now; one to awareness. A person confirms if the signals are close.</div>
          </Reveal>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <span className="pill" style={{ background: "#fff3dd", color: "#8a5300" }}>Performance signal</span>
            <span className="pill" style={{ background: "#efedff", color: "#5141c9" }}>Branding signal</span>
          </div>
        </div>
        <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
          <div className="switch2" style={{ justifySelf: "start" }}>
            <span className="knob" style={{ transform: t === "branding" ? "translateX(100%)" : "translateX(0)" }} />
            <button className={t === "performance" ? "on" : ""} onClick={() => pick("performance")}>Performance</button>
            <button className={t === "branding" ? "on" : ""} onClick={() => pick("branding")}>Branding</button>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease }} style={{ display: "grid", gap: 12 }}>
              <div className="card flat" style={{ padding: "4px 16px", borderTop: `4px solid ${T.color}` }}>
                {T.rows.map(([k, v]) => <div key={k} className="row" style={{ fontSize: 14.5 }}><span className="cap" style={{ fontWeight: 600, minWidth: 130 }}>{k}</span><span style={{ flex: 1 }}>{v}</span></div>)}
              </div>
              {t === "performance" ? (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 0.62fr", gap: 10, alignItems: "center", width: "min(100%, 400px)" }}>
                  <Ad size="mrec" state="final" /><Ad size="mrec" state="fixed" /><Ad size="story" state="final" />
                  <span className="cap" style={{ gridColumn: "1 / -1" }}>Many versions, plus product ads for 40 menu items</span>
                </div>
              ) : (
                <div style={{ display: "grid", gridTemplateColumns: "0.55fr 1fr", gap: 10, alignItems: "center", width: "min(100%, 400px)" }}>
                  <Ad size="tall" state="final" /><Ad size="video" state="final" />
                  <span className="cap" style={{ gridColumn: "1 / -1" }}>A few rich pieces, each reviewed by people</span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Frame>
  );
}
function Mark({ on, kind, children }) {
  const bg = kind === "performance" ? "#ffe2b0" : kind === "branding" ? "#e2ddff" : "#e6e8ef";
  return <motion.span animate={{ backgroundColor: on ? bg : "rgba(0,0,0,0)" }} transition={{ duration: 0.4 }} style={{ padding: "2px 6px", borderRadius: 7, fontWeight: on ? 600 : 400 }}>{children}</motion.span>;
}

/* ================================================================ 5. Checker agent */
export const CHECKS = [
  ["File works", "Opening the file, measuring its size and testing the click link", "The click link was typed into the code, so clicks wouldn’t be counted.", "Link fixed, so every click is counted.", [14, 186, 108, 38], [14, 186, 108, 38], "fixed"],
  ["Words", "Reading every word, including text inside the image", "“Damn” isn’t allowed on family apps.", "Headline rewritten.", [12, 58, 200, 52], [12, 58, 200, 52], "fixed"],
  ["Copying", "Comparing with competitor ads and stock images", "Closest match is 8% similar: original.", "Nothing to fix.", [0, 0, 300, 250], [0, 0, 300, 250], "pass"],
  ["Locked assets", "Comparing the product photo with the brand’s original", "The draft recoloured the brand’s product photo.", "Original photo restored, exactly as supplied.", [146, 100, 152, 138], [146, 100, 152, 138], "fixed"],
  ["Brand rules", "Measuring colours, fonts and clear space around the logo", "The logo didn’t have the clear space the brand guidelines ask for.", "Clear space restored.", [254, 14, 32, 32], [12, 16, 130, 30], "fixed"],
  ["Publisher rules", "Checking this placement’s spec: safe zones, logo zone, size", "The logo sat in the app’s reserved corner. Each placement’s spec decides where the logo can go.", "Logo moved into this placement’s logo zone.", [228, 0, 72, 56], [12, 16, 130, 30], "fixed"],
  ["Legal", "Looking for terms next to every price", "The price was shown without terms.", "Terms line added.", [10, 230, 280, 16], [10, 230, 280, 16], "fixed"],
];
const STEP_MS = 3000;
export function BurgerThumb({ tint }) {
  return (
    <svg viewBox="0 0 100 86" width="78" style={{ filter: tint ? "hue-rotate(-40deg) saturate(1.5)" : undefined }}>
      <ellipse cx="50" cy="80" rx="46" ry="5" fill="#000" opacity=".2" /><path d="M6 64 H94 Q94 80 78 80 H22 Q6 80 6 64 Z" fill="#c47a35" />
      <rect x="4" y="50" width="92" height="16" rx="8" fill="#4e2814" /><path d="M6 48 H94 L80 60 L50 54 L20 58 Z" fill="#f5b52e" />
      <path d="M2 42 Q26 34 50 41 Q74 34 98 42 L98 45 L2 45 Z" fill="#5fa83c" /><path d="M4 40 Q4 6 50 4 Q96 6 96 40 Z" fill="#e39a4c" />
    </svg>
  );
}
export function ScanViz({ k, done }) {
  const box = { position: "relative", overflow: "hidden", borderRadius: 14, background: "rgba(255,255,255,.9)", boxShadow: "inset 0 0 0 1px rgba(16,19,34,.08)", padding: 12, minHeight: 116, "--c": COL.checker };
  const res = (t, bad = true) => <motion.span initial={{ opacity: 0 }} animate={{ opacity: done ? 1 : 0 }} style={{ fontWeight: 700, fontSize: 13, color: bad ? COL.checker : "#148a5b" }}>{t}</motion.span>;
  let inner = null;
  if (k === 0) inner = (
    <div style={{ display: "grid", gap: 8 }}>
      <div className="mono" style={{ fontSize: 12, lineHeight: 1.7, color: "var(--muted)" }}>
        <div>&lt;div id="ad"&gt; … &lt;/div&gt;</div>
        <div style={{ color: done ? COL.checker : undefined, fontWeight: done ? 700 : 400 }}>window.open("bombaybun.example/order")</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12.5 }}>
        <span className="cap" style={{ minWidth: 70 }}>File size</span>
        <div style={{ flex: 1, height: 8, borderRadius: 5, background: "var(--soft)", overflow: "hidden" }}><motion.div initial={{ width: 0 }} animate={{ width: "79%" }} transition={{ duration: 1 }} style={{ height: "100%", background: "#148a5b" }} /></div>
        <span className="cap">118 / 150 KB</span>
      </div>
      {res("Click link hard-coded")}
    </div>
  );
  if (k === 1) {
    const w = ["Damn,", "match", "night?", "Dinner’s", "sorted.", "Burger,", "fries", "drink,", "₹199", "Order", "now"];
    inner = (
      <div style={{ display: "grid", gap: 8 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {w.map((x, j) => (
            <motion.span key={x} initial={{ backgroundColor: "#eef0f5", color: "#535a70" }}
              animate={{ backgroundColor: j === 0 ? "#ffe1dc" : "#e3f5ec", color: j === 0 ? COL.checker : "#148a5b" }}
              transition={{ delay: 0.1 + j * 0.09, duration: 0.2 }} style={{ padding: "3px 8px", borderRadius: 7, fontSize: 13, fontWeight: 600 }}>{x}</motion.span>
          ))}
        </div>
        <span className="cap">Checked against English and Hindi word lists and common misspellings</span>
        {res("Blocked word found: “Damn”")}
      </div>
    );
  }
  if (k === 2) inner = (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 4 }}>
        {[...Array(20)].map((_, j) => (
          <motion.span key={j} initial={{ opacity: 0.25 }} animate={{ opacity: [0.25, 1, 0.35] }} transition={{ delay: j * 0.05, duration: 0.5 }}
            style={{ height: 22, borderRadius: 5, background: j % 3 === 0 ? "#d9cfc2" : j % 3 === 1 ? "#c9d4e6" : "#e3d2dd" }} />
        ))}
      </div>
      <span className="cap">Compared with 12,400 competitor ads and stock images</span>
      {res("Closest match 8% similar: original", false)}
    </div>
  );
  if (k === 3) inner = (
    <div style={{ display: "grid", gridTemplateColumns: "auto auto 1fr", gap: 12, alignItems: "center" }}>
      <div style={{ textAlign: "center" }}><BurgerThumb /><div className="cap" style={{ fontSize: 11.5 }}>Brand’s original</div></div>
      <div style={{ textAlign: "center" }}><BurgerThumb tint /><div className="cap" style={{ fontSize: 11.5 }}>In the ad</div></div>
      <div style={{ display: "grid", gap: 6 }}>
        <span className="cap">Colour difference</span>
        <div style={{ height: 8, borderRadius: 5, background: "var(--soft)", overflow: "hidden" }}><motion.div initial={{ width: 0 }} animate={{ width: "38%" }} transition={{ duration: 1 }} style={{ height: "100%", background: COL.checker }} /></div>
        {res("Product photo was changed")}
      </div>
    </div>
  );
  if (k === 4) inner = (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        {["#2A1A12", "#F2B04A", "#B8432C", "#F6E7D3"].map((c, j) => (
          <motion.span key={c} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: j * 0.12 }} style={{ width: 26, height: 26, borderRadius: 8, background: c, boxShadow: "inset 0 0 0 1px rgba(0,0,0,.1)" }} />
        ))}
        <span className="ok" style={{ fontSize: 13 }}>✓ colours</span><span className="ok" style={{ fontSize: 13 }}>✓ font</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12.5 }}>
        <span className="cap" style={{ minWidth: 90 }}>Space by logo</span>
        <div style={{ flex: 1, height: 8, borderRadius: 5, background: "var(--soft)", overflow: "hidden" }}><motion.div initial={{ width: 0 }} animate={{ width: "50%" }} transition={{ duration: 1 }} style={{ height: "100%", background: COL.checker }} /></div>
        <span className="cap">6 of 12 px</span>
      </div>
      {res("Logo too close to the edge")}
    </div>
  );
  if (k === 5) inner = (
    <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "center" }}>
      <div style={{ position: "relative", width: 120, height: 96, borderRadius: 10, background: "#f1f3f8", boxShadow: "inset 0 0 0 1px rgba(16,19,34,.08)" }}>
        <div style={{ position: "absolute", right: 0, top: 0, width: 36, height: 26, borderRadius: "0 10px 0 8px", background: "repeating-linear-gradient(45deg, #ffd9d2, #ffd9d2 4px, #fff 4px, #fff 8px)" }} />
        <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ repeat: Infinity, duration: 1 }} style={{ position: "absolute", right: 10, top: 6, width: 12, height: 12, borderRadius: "50%", background: COL.checker }} />
        <span className="cap" style={{ position: "absolute", left: 8, bottom: 6, fontSize: 10.5 }}>App screen</span>
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        <span className="cap">This placement’s spec reserves the top-right corner for the app’s own logo. The logo zone is top-left.</span>
        {res("Ad logo sits inside it")}
      </div>
    </div>
  );
  if (k === 6) inner = (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 14 }}>
        <span style={{ padding: "4px 10px", borderRadius: 8, background: "#fff3dd", fontWeight: 700 }}>₹199</span>
        <span className="cap">price found →</span>
        <span style={{ padding: "4px 10px", borderRadius: 8, border: `1.5px dashed ${COL.checker}`, color: COL.checker, fontSize: 12.5 }}>terms line?</span>
      </div>
      <span className="cap">Approved wording comes from the brand’s legal library</span>
      {res("No terms next to the price")}
    </div>
  );
  return (
    <motion.div key={k} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} style={box}>
      {!done && <div className="scanline" />}
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <b style={{ fontSize: 13.5 }}>{k + 1}. {CHECKS[k][0]}</b>
        <span className="cap" style={{ fontSize: 12, animation: done ? "none" : "blink 1s infinite" }}>{done ? "Done" : "Checking…"}</span>
      </div>
      <div className="cap" style={{ fontSize: 12.5, marginBottom: 8 }}>{CHECKS[k][1]}</div>
      {inner}
    </motion.div>
  );
}
/* ---------- the checker run: one timeline shared by the story slide and the walkthrough ---------- */
export const FIXED = [0, 1, 3, 4, 5, 6];
const SCAN_MS = 3000, FIX_MS = 2400, RECHECK_MS = 380, LEAD_MS = 600;
const SCAN_END = LEAD_MS + 7 * SCAN_MS;
const FIX_END = SCAN_END + FIXED.length * FIX_MS;
const DONE_AT = FIX_END + 7 * RECHECK_MS + 500;
export function useCheckerRun(run) {
  const [e, setE] = useState(0);
  useEffect(() => {
    const start = Date.now();
    setE(0);
    const id = setInterval(() => {
      const x = Date.now() - start;
      setE(x);
      if (x > DONE_AT + 200) clearInterval(id);
    }, 100);
    return () => clearInterval(id);
  }, [run]);
  const phase = e < SCAN_END ? "scan" : e < FIX_END ? "fix" : e < DONE_AT ? "recheck" : "done";
  const scanIdx = phase === "scan" ? Math.max(-1, Math.floor((e - LEAD_MS) / SCAN_MS)) : -1;
  const found = (k) => e >= LEAD_MS + k * SCAN_MS + SCAN_MS * 0.5;
  const fixPos = phase === "fix" ? Math.floor((e - SCAN_END) / FIX_MS) : -1;
  const fixIdx = fixPos >= 0 ? FIXED[fixPos] : -1;
  const fixedK = (k) => FIXED.includes(k) && e >= SCAN_END + (FIXED.indexOf(k) + 1) * FIX_MS;
  const rechecked = (k) => e >= FIX_END + (k + 1) * RECHECK_MS;
  const status = (k) => {
    if (rechecked(k)) return FIXED.includes(k) ? "Fixed ✓" : "Pass ✓";
    if (phase === "recheck") return "Re-checking…";
    if (fixIdx === k) return "Fixing…";
    if (fixedK(k)) return "Fixed";
    if (found(k)) return FIXED.includes(k) ? "Problem found" : "Pass";
    if (scanIdx === k) return "Checking…";
    return "Waiting";
  };
  return { e, phase, scanIdx, found, fixIdx, fixedK, rechecked, status, adFixed: e >= FIX_END };
}
export const statusColor = (st) => (st.startsWith("Problem") ? COL.checker : st === "Waiting" ? COL.grey : st.endsWith("…") ? COL.insights : st === "Fixed" ? COL.creative : "#148a5b");

/* What each fix looks like while it happens. */
export function FixViz({ k }) {
  const box = { position: "relative", overflow: "hidden", borderRadius: 14, background: "rgba(255,255,255,.92)", boxShadow: "inset 0 0 0 1px rgba(16,19,34,.08)", padding: 12, minHeight: 116 };
  const ok = (t, d = 1.5) => <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: d }} style={{ fontWeight: 700, fontSize: 13, color: "#148a5b" }}>✓ {t}</motion.div>;
  let inner = null;
  if (k === 0) inner = (
    <div className="mono" style={{ fontSize: 12, lineHeight: 1.8, display: "grid" }}>
      <motion.span initial={{ opacity: 1 }} animate={{ opacity: 0.45, textDecoration: "line-through" }} transition={{ delay: 0.4, duration: 0.4 }} style={{ color: COL.checker }}>window.open("bombaybun.example/order")</motion.span>
      <motion.span initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} style={{ color: "#148a5b", fontWeight: 700 }}>window.open(clickTag)  // ad server click macro</motion.span>
      {ok("Every click is now counted against the ad ID")}
    </div>
  );
  if (k === 1) inner = (
    <div style={{ display: "grid", gap: 6 }}>
      <div style={{ fontSize: 18, fontWeight: 600 }}>
        <motion.span initial={{ opacity: 1 }} animate={{ opacity: 0, width: 0 }} transition={{ delay: 0.6, duration: 0.5 }} style={{ display: "inline-block", overflow: "hidden", whiteSpace: "nowrap", color: COL.checker, textDecoration: "line-through", verticalAlign: "bottom" }}>Damn,&nbsp;</motion.span>
        <motion.span initial={{ textTransform: "none" }}>{"match night?"}</motion.span>
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} style={{ color: "#148a5b", marginLeft: 10, fontSize: 13 }}>→ “Match night?”</motion.span>
      </div>
      <span className="cap">Rewritten from the brand’s approved alternatives</span>
      {ok("Family-safe on every app")}
    </div>
  );
  if (k === 3) inner = (
    <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "center" }}>
      <motion.div initial={{ filter: "hue-rotate(-40deg) saturate(1.5)" }} animate={{ filter: "hue-rotate(0deg) saturate(1)" }} transition={{ delay: 0.5, duration: 1.2 }}><BurgerThumb /></motion.div>
      <div style={{ display: "grid", gap: 4 }}>
        <span className="cap">Swapping in the brand’s original file, pixel for pixel</span>
        {ok("Matches the original exactly", 1.8)}
      </div>
    </div>
  );
  if (k === 4) inner = (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <motion.div initial={{ padding: 3 }} animate={{ padding: 10 }} transition={{ delay: 0.5, duration: 0.9 }} style={{ border: `1.5px dashed ${COL.creative}`, borderRadius: 10 }}>
          <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#2A1A12", color: "#F6E7D3", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>BB</span>
        </motion.div>
        <span className="cap">Clear space around the logo: <motion.b initial={{ opacity: 1 }}>6 px → 12 px</motion.b></span>
      </div>
      {ok("Meets the brand guidelines")}
    </div>
  );
  if (k === 5) inner = (
    <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "center" }}>
      <div style={{ position: "relative", width: 120, height: 90, borderRadius: 10, background: "#f1f3f8", boxShadow: "inset 0 0 0 1px rgba(16,19,34,.08)" }}>
        <div style={{ position: "absolute", right: 0, top: 0, width: 36, height: 26, borderRadius: "0 10px 0 8px", background: "repeating-linear-gradient(45deg, #ffd9d2, #ffd9d2 4px, #fff 4px, #fff 8px)" }} />
        <div style={{ position: "absolute", left: 4, top: 4, width: 40, height: 22, borderRadius: 6, border: `1.5px dashed ${COL.creative}` }} />
        <motion.span initial={{ left: 96 }} animate={{ left: 16 }} transition={{ delay: 0.5, duration: 1, ease }} style={{ position: "absolute", top: 9, width: 12, height: 12, borderRadius: "50%", background: COL.creative }} />
      </div>
      <div style={{ display: "grid", gap: 4 }}><span className="cap">Moving the logo into this placement’s logo zone</span>{ok("Reserved corner is clear", 1.7)}</div>
    </div>
  );
  if (k === 6) inner = (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ fontSize: 13, padding: "6px 10px", borderRadius: 8, background: "#f7f8fb", overflow: "hidden", whiteSpace: "nowrap" }}>
        <motion.span initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ delay: 0.4, duration: 1.2, ease: "linear" }} style={{ display: "inline-block" }}>*₹199 combo. Taxes extra. T&amp;Cs apply.</motion.span>
      </div>
      <span className="cap">Wording taken from the brand’s legal library (v2). The agent never writes legal copy.</span>
      {ok("Terms sit next to the price", 1.8)}
    </div>
  );
  return (
    <motion.div key={`fix-${k}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} style={box}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <b style={{ fontSize: 13.5 }}>Fixing: {CHECKS[k][0]}</b>
        <span className="cap" style={{ fontSize: 12, color: COL.creative, fontWeight: 700, animation: "blink 1s infinite" }}>Fixing…</span>
      </div>
      {inner}
    </motion.div>
  );
}

function CheckerAgent() {
  const [run, setRun] = useState(0);
  const [sel, setSel] = useState(-1);
  const R = useCheckerRun(run);
  useEffect(() => setSel(-1), [run]);
  const show = sel >= 0 ? sel : R.phase === "scan" ? R.scanIdx : R.phase === "fix" ? R.fixIdx : -1;
  const c = CHECKS[show];
  return (
    <Frame color={COL.checker} icon="checker" eyebrow="Agent 2 · Checker agent"
      title={<>The Checker agent <em>finds problems, fixes them, and checks again.</em></>}
      sub="Seven checks, one after another. It finds everything first, then fixes each problem, then re-runs all seven checks before anyone sees the ad."
      side={["Runs the same seven checks on every ad.", "Fixes simple problems itself, one at a time, in plain view.", "Re-runs every check after fixing; never changes the brand’s product shot or logo."]}
      outcome="Fewer ads rejected by the publisher, and fewer sent back to the studio.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 310px", gap: 18, height: "100%" }}>
        <div style={{ display: "grid", gap: 12, alignContent: "start", justifyItems: "center" }}>
          <div style={{ width: "min(100%, 300px)", position: "relative" }}>
            <motion.div animate={{ opacity: R.adFixed ? 0 : 1 }} transition={{ duration: 0.6 }}>
              <HotAd state="draft" showZone={show === 5 && !R.adFixed} box={!R.adFixed && c ? c[4] : null} color={R.phase === "fix" ? COL.creative : COL.checker} />
            </motion.div>
            <motion.div style={{ position: "absolute", inset: 0 }} initial={{ opacity: 0 }} animate={{ opacity: R.adFixed ? 1 : 0 }} transition={{ duration: 0.6 }}>
              <HotAd state="fixed" box={R.adFixed && sel >= 0 ? c[5] : null} color="#148a5b" />
            </motion.div>
          </div>
          <div style={{ width: "min(100%, 460px)" }}>
            {sel < 0 && R.phase === "scan" && R.scanIdx >= 0 && <ScanViz k={R.scanIdx} done={R.found(R.scanIdx)} />}
            {sel < 0 && R.phase === "fix" && <FixViz k={R.fixIdx} />}
            {sel < 0 && R.phase === "recheck" && <Note color={COL.insights}><b>Fixes applied.</b> Re-running all seven checks on the new version…</Note>}
            {sel < 0 && R.phase === "done" && <Note color="#148a5b"><b>All clear.</b> Six problems fixed, all seven checks passed on the new version. Click a check to see what it found.</Note>}
            {sel >= 0 && <Note color={R.fixedK(sel) || R.phase === "done" ? "#148a5b" : COL.checker}><b>{c[0]}:</b> {c[2]} {(R.fixedK(sel) || R.phase === "done") && <span className="ok">{c[3]}</span>}</Note>}
          </div>
        </div>
        <div style={{ display: "grid", gap: 7, alignContent: "start" }}>
          <div style={{ display: "flex", gap: 6, marginBottom: 2 }}>
            {[["scan", "1 Find"], ["fix", "2 Fix"], ["recheck", "3 Re-check"]].map(([p, l]) => {
              const order = ["scan", "fix", "recheck", "done"];
              const on = R.phase === p, past = order.indexOf(R.phase) > order.indexOf(p);
              return <span key={p} className="pill" style={{ flex: 1, justifyContent: "center", background: on ? COL.checker : past ? "#e3f5ec" : undefined, color: on ? "#fff" : past ? "#148a5b" : undefined }}>{past ? "✓ " : ""}{l}</span>;
            })}
          </div>
          {CHECKS.map(([t], k) => {
            const st = R.status(k);
            return (
              <button key={t} className={`opt ${show === k ? "on" : ""}`} style={{ "--c": COL.checker, padding: "8px 10px" }} onClick={() => R.found(k) && setSel(k)}>
                <span className="ic">{k + 1}</span>
                <span style={{ flex: 1 }} className="lbl">{t}</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: statusColor(st), whiteSpace: "nowrap", animation: st.endsWith("…") ? "blink 1s infinite" : "none" }}>{st}</span>
              </button>
            );
          })}
          <button className="navbtn" style={{ justifySelf: "start", marginTop: 4 }} onClick={() => setRun((r) => r + 1)}>Run the checks again</button>
        </div>
      </div>
    </Frame>
  );
}

/* ================================================================ Scoring agent */
function Gauge({ value, color, size = 96 }) {
  const r = size / 2 - 10, c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ flex: "none" }}>
      <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(16,19,34,.08)" strokeWidth="10" fill="none" />
      <motion.circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth="10" fill="none" strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`} strokeDasharray={c}
        initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - value / 100) }} transition={{ duration: 1.3, ease, delay: 0.3 }} />
      <text x={size / 2} y={size / 2 + 11} textAnchor="middle" fontFamily="Bricolage Grotesque, Figtree" fontWeight="700" fontSize={size * 0.27} fill="#101322"><Count to={value} /></text>
    </svg>
  );
}
function ScoreCard({ title, value, color, verdict, rows, note }) {
  return (
    <div className="card flat" style={{ padding: "14px 16px", display: "grid", gap: 8, alignContent: "start" }}>
      <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        <Gauge value={value} color={color} />
        <div><div className="lbl" style={{ fontSize: 17 }}>{title}</div><div className="cap" style={{ fontSize: 14 }}>{verdict}</div></div>
      </div>
      <div>
        <div className="row cap" style={{ fontSize: 11.5, fontWeight: 700, padding: "4px 0" }}><span style={{ flex: 1 }}>Part</span><span style={{ width: 52 }}>Weight</span><span style={{ width: 40 }}>Score</span></div>
        {rows.map(([k, w, v, why], j) => (
          <motion.div key={k} className="row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + j * 0.12 }} style={{ fontSize: 13, padding: "4px 0", alignItems: "flex-start" }}>
            <span style={{ flex: 1 }}><b style={{ color: v < 50 ? COL.checker : undefined }}>{k}</b><span className="cap" style={{ display: "block", fontSize: 11.5, lineHeight: 1.3 }}>{why}</span></span>
            <span style={{ width: 52 }}>{w}%</span><b style={{ width: 40, color: v < 50 ? COL.checker : undefined }}>{v}</b>
          </motion.div>
        ))}
      </div>
      {note && <div className="cap" style={{ fontSize: 12.5 }}>{note}</div>}
    </div>
  );
}
function ScoringAgent() {
  const n = useSteps([2600]);
  return (
    <Frame color={COL.scoring} icon="scoring" eyebrow="Agent 3 · Scoring agent"
      title={<>The Scoring agent <em>rates every ad</em> before the brand sees it.</>}
      sub="Two scores, each with its reasons. They show how likely the ad is to pass review, and how closely it matches what worked before. Neither promises clicks."
      side={["Scores how likely the ad is to pass review, part by part.", "Scores how closely it matches past winners, weighted by what mattered before.", "Suggests the biggest improvement before the brand sees it."]}
      outcome="Brands see the reasons behind each ad, so there are fewer rounds of changes.">
      <div style={{ display: "grid", gap: 14, height: "100%", alignContent: "start" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <ScoreCard title="Compliance score" value={95} color={COL.checker} verdict="Very likely to pass review"
            rows={[["Brand fit", 30, 98, "Colours, font and logo match the kit"], ["Copy and claims", 25, 95, "No claims that need proof"], ["Text coverage", 15, 90, "Text covers 22% of the ad"], ["Readable at every size", 15, 92, "Sub-line is small on the banner"], ["Placement fit", 15, 96, "Clear of every reserved area"]]}
            note="Must-pass rules are pass or fail on their own: 7 of 7 passed." />
          <ScoreCard title="Creative score" value={73} color={COL.scoring} verdict="Medium potential, medium confidence"
            rows={[["Headline type", 30, 90, "Match-night headlines did well before"], ["Price visibility", 25, 40, "Price is small text; badges did 24% better"], ["Food photo", 20, 80, "Burger is large and clear"], ["Button text", 15, 85, "“Order now” beat “View menu”"], ["Contrast", 10, 75, "Sub-line is a little faint"]]}
            note="Based on similar past campaigns in our own data." />
        </div>
        <Reveal show={n >= 1} className="card flat pad" style={{ borderLeft: `4px solid ${COL.scoring}`, display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ flex: "1 1 300px", fontSize: 15 }}><b>Suggestion before it goes to the brand:</b> show ₹199 as a badge. Estimated creative score <b>73 → 86</b>.</span>
          <span className="pill" style={{ background: "#efedff", color: "#5141c9" }}>Sent to the studio</span>
        </Reveal>
      </div>
    </Frame>
  );
}

/* ================================================================ 6. People approve */
function Approve() {
  const text = "Show ₹199 as a badge, and try a stadium at night behind the burger.";
  const n = useSteps([700, 3200, 4200, 5400, 6600, 7600]);
  const [typed, setTyped] = useState("");
  useEffect(() => {
    if (n < 1) return undefined;
    let i = 0;
    const id = setInterval(() => { i += 2; setTyped(text.slice(0, i)); if (i >= text.length) clearInterval(id); }, 30);
    return () => clearInterval(id);
  }, [n >= 1]); // eslint-disable-line react-hooks/exhaustive-deps
  const done = n >= 2;
  const roles = [["AR", "Designer", "edits", COL.creative], ["MK", "Ops", "sends to ad server", COL.placement], ["SV", "Account manager", "comments", COL.insights], ["PD", "Brand manager", "approves", COL.people]];
  const feed = [
    [3, "AR", COL.creative, "Designer", "Applied the change. Checks re-ran: all pass."],
    [4, "", COL.scoring, "Scoring agent", "Creative score went from 73 to 86: the price is now easy to see."],
    [5, "PD", COL.people, "Brand manager", "Approved. No changes needed."],
  ];
  return (
    <Frame color={COL.people} icon="people" eyebrow="People · Studio and brand"
      title={<>People make the final call, <em>in one shared space.</em></>}
      sub="The studio polishes the ad by describing the change. The brand approves it in the same place, with the reasons shown next to the ad."
      side={["The studio makes final touches in plain words.", "The brand reviews and approves in the same place.", "Each person can only do what their role allows."]}
      outcome="Brand sign-off in one round, in hours.">
      <div style={{ display: "grid", gridTemplateRows: "auto auto 1fr", gap: 12, height: "100%" }}>
        <div className="card flat" style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <b style={{ marginRight: "auto" }}>Match night, ₹199 combo</b>
          {roles.map(([ini, r, can, c]) => (
            <span key={ini} className="pill" style={{ background: `color-mix(in srgb, ${c} 10%, white)`, color: "var(--ink)" }}>
              <span style={{ width: 20, height: 20, borderRadius: "50%", background: c, color: "#fff", display: "grid", placeItems: "center", fontSize: 10, fontWeight: 700 }}>{ini}</span>{r}: <b>{can}</b>
            </span>
          ))}
        </div>
        <div className="card flat" style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px" }}>
          <span style={{ color: COL.people, width: 20 }}><Icon name="creative" /></span>
          <span style={{ flex: 1, fontSize: 15, minHeight: 22 }}>{typed}<span style={{ opacity: typed.length < text.length ? 1 : 0 }}>|</span></span>
          <span className="navbtn primary" style={{ padding: "6px 14px", background: done ? COL.people : undefined, borderColor: done ? COL.people : undefined }}>Apply</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, minHeight: 0 }}>
          <div style={{ position: "relative", alignSelf: "start" }}>
            <motion.div animate={{ opacity: done ? 0 : 1 }} transition={{ duration: 0.6 }}><Ad size="mrec" state="fixed" /></motion.div>
            <motion.div style={{ position: "absolute", inset: 0 }} initial={{ opacity: 0 }} animate={{ opacity: done ? 1 : 0 }} transition={{ duration: 0.8 }}><Ad size="mrec" state="final" /></motion.div>
          </div>
          <div style={{ display: "grid", gap: 8, alignContent: "start" }}>
            {feed.map(([at, ini, c, who, t]) => (
              <Reveal key={who} show={n >= at} className="card flat" style={{ padding: "10px 12px", display: "grid", gridTemplateColumns: "28px 1fr", gap: 10 }}>
                <span style={{ width: 26, height: 26, borderRadius: "50%", background: c, color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>{ini || <span style={{ width: 14 }}><Icon name="scoring" /></span>}</span>
                <span><span className="cap" style={{ fontSize: 12 }}>{who}</span><span style={{ display: "block", fontSize: 14.5 }}>{t}</span></span>
              </Reveal>
            ))}
            <Reveal show={n >= 6} className="card flat pad" style={{ borderLeft: `4px solid ${COL.people}` }}>
              <div className="num" style={{ fontSize: 26 }}>About 2 hours</div>
              <div className="cap">from studio approval to brand sign-off, in one round</div>
            </Reveal>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ================================================================ 7. Placement agent: every slot, every platform */
function PhoneShell({ children, title = "Daily News" }) {
  return (
    <div className="phone">
      <div className="notch" />
      <div className="screen">
        <div className="appbar">{title}</div>
        {children}
      </div>
    </div>
  );
}
function SlotPreview({ k, onEvent }) {
  if (k === "full") return (
    <PhoneShell>
      <div className="ln" /><div className="ln s" /><div className="ln" />
      <div style={{ position: "absolute", inset: "64px 0 0", background: "rgba(20,22,31,.55)", display: "grid", placeItems: "center", padding: 10 }}>
        <div style={{ position: "relative", width: "100%" }}>
          <Ad size="tall" state="final" style={{ boxShadow: "none" }} />
          <span style={{ position: "absolute", right: 6, top: 6, width: 24, height: 24, borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 13 }}>×</span>
        </div>
      </div>
    </PhoneShell>
  );
  if (k === "article") return (
    <PhoneShell>
      <div style={{ padding: "10px 14px 0", fontFamily: "var(--display)", fontWeight: 700, fontSize: 14 }}>City gets ready for tonight’s big match</div>
      <div className="ln" /><div className="ln" /><div className="ln s" />
      <div style={{ padding: "8px 14px" }}><div className="cap" style={{ fontSize: 10 }}>Advertisement</div><Ad size="mrec" state="final" style={{ boxShadow: "none" }} /></div>
      <div className="ln" /><div className="ln s" />
    </PhoneShell>
  );
  if (k === "strip") return (
    <PhoneShell title="Home">
      {[...Array(10)].map((_, i) => <div key={i} className={`ln ${i % 3 === 2 ? "s" : ""}`} />)}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 6, background: "#fff", borderTop: "1px solid var(--line)" }}><Ad size="strip" state="final" style={{ boxShadow: "none", borderRadius: 4 }} /></div>
    </PhoneShell>
  );
  if (k === "story") return (
    <PhoneShell title="Stories">
      <div style={{ flex: 1, background: "#111", padding: "8px 8px 12px", display: "grid", alignContent: "start", gap: 6 }}>
        <div style={{ height: 3, borderRadius: 2, background: "rgba(255,255,255,.35)" }}><div style={{ width: "40%", height: "100%", background: "#fff", borderRadius: 2 }} /></div>
        <span style={{ color: "#fff", fontSize: 10.5 }}>Sponsored</span>
        <Ad size="story" state="final" style={{ boxShadow: "none" }} />
      </div>
    </PhoneShell>
  );
  if (k === "video") return (
    <div className="card" style={{ width: "min(100%, 400px)", padding: 10, background: "#17181f" }}>
      <div style={{ position: "relative" }}>
        <Ad size="video" state="final" style={{ boxShadow: "none" }} />
        <span style={{ position: "absolute", left: 8, top: 8, background: "rgba(0,0,0,.6)", color: "#fff", fontSize: 11, padding: "2px 8px", borderRadius: 6 }}>Ad · 0:15</span>
        <span style={{ position: "absolute", right: 8, bottom: 14, background: "rgba(0,0,0,.6)", color: "#fff", fontSize: 11, padding: "3px 10px", borderRadius: 6 }}>Skip in 5</span>
      </div>
      <div style={{ color: "#aab", fontSize: 12, padding: "8px 4px 0" }}>Match highlights · next video</div>
    </div>
  );
  return <div style={{ width: "min(100%, 300px)" }}><ScratchCard onEvent={onEvent} /></div>;
}
const DESTS = [
  ["Affinity apps", "Full screen", "full", "IN320", ["Logo inside this placement’s logo zone", "Space kept for the close button", "File under the size limit"], "Sent"],
  ["Affinity apps", "Article box", "article", "MR300", ["Text covers under a quarter of the ad", "Terms line readable", "File under the size limit"], "Sent"],
  ["Affinity apps", "Homepage strip", "strip", "BN320", ["Fits a 320×50 strip", "Too small for the product shot", "The brand approved the change"], "Brand approved"],
  ["Affinity apps", "Scratch card", "scratch", "RM300", ["Scratches and taps are tracked", "The reveal shows the full offer", "Works by touch and by mouse"], "Sent"],
  ["Instagram", "Stories", "story", "IG916", ["Vertical 9:16 shape", "Text clear of the top and bottom edges", "Product shot unchanged"], "Sent"],
  ["YouTube", "Before a video, 15 s", "video", "YT15", ["15 seconds long", "Brand and offer in the first 5 seconds", "Works with the sound off"], "Sent"],
];
function PlacementAgent() {
  const [i, pick] = useCycle(DESTS.length, 3600, 900);
  const [events, setEvents] = useState([]);
  const onEvent = (ev) => { pick(3); setEvents((l) => (ev === null ? [] : [...l, ev].slice(-3))); };
  const k = Math.max(i, 0);
  const d = DESTS[k];
  return (
    <Frame color={COL.placement} icon="placement" eyebrow="Agent 4 · Placement agent"
      title={<>Every slot, every platform: <em>the right version, checked against its spec.</em></>}
      sub="A placement is where the ad appears. The agent makes a version for each booked placement, checks it against that platform’s spec and sends it. Click a placement."
      side={["Keeps a spec for every placement and platform we publish to.", "Makes the resize for each one from the approved master.", "Simple resizes go out automatically; real layout changes go back to the brand."]}
      outcome="Every booked placement gets the right ad, with no manual resizing.">
      <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: 18, height: "100%" }}>
        <div style={{ display: "grid", gap: 6, alignContent: "start" }}>
          <div className="cap" style={{ fontWeight: 600, marginBottom: 2 }}>Booked placements</div>
          {DESTS.map(([p, f, , , , st], j) => (
            <button key={p + f} className={`opt ${i === j ? "on" : ""}`} style={{ "--c": COL.placement, padding: "8px 10px" }} onClick={() => pick(j)}>
              <span className="ic">{j + 1}</span>
              <span style={{ flex: 1, minWidth: 0 }}><span className="lbl" style={{ display: "block", fontSize: 14 }}>{f}</span><span className="cap" style={{ fontSize: 12 }}>{p}</span></span>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: st === "Sent" ? "#148a5b" : COL.people }}>{st === "Sent" ? "✓" : "Brand ✓"}</span>
            </button>
          ))}
          <div className="cap" style={{ fontSize: 12, marginTop: 2 }}>Specs shown are examples of what each platform asks for.</div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}
            style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 20, alignItems: "center" }}>
            <div style={{ display: "grid", placeItems: "center" }}><SlotPreview k={d[2]} onEvent={onEvent} /></div>
            <div style={{ display: "grid", gap: 10 }}>
              <div><div className="lbl" style={{ fontSize: 18 }}>{d[1]}</div><div className="cap">{d[0]}</div></div>
              <div className="card flat pad" style={{ display: "grid", gap: 8 }}>
                <div className="cap" style={{ fontWeight: 600 }}>This placement’s spec</div>
                {d[4].map((r, j) => (
                  <motion.div key={r} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + j * 0.18 }} style={{ display: "flex", gap: 8, fontSize: 14.5 }}>
                    <span className="ok">✓</span>{r}
                  </motion.div>
                ))}
              </div>
              <div className="card flat" style={{ padding: "10px 14px", display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
                <span className="tag">AD-0042-{d[3]}</span>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: d[5] === "Sent" ? "#148a5b" : COL.people }}>{d[5] === "Sent" ? "✓ Sent to the ad server" : "✓ Brand approved, sent"}</span>
                {d[2] === "scratch" && events.length > 0 && <span className="mono" style={{ width: "100%", color: COL.placement }}>{events.join("  ·  ")}</span>}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

/* ================================================================ Line items */
const C_B = { headline: "Two burgers. One price.", badge: false };
/* Hindi versions (brand-approved copy in the story). Keep short: Devanagari runs wider. */
export const HI_A = { lang: "hi", kicker: "मैच की रात?", headline: "डिनर तैयार है।", sub: "बर्गर, फ्राइज़ और ड्रिंक।", cta: "अभी ऑर्डर करें", priceLabel: "कॉम्बो", legal: "*₹199 कॉम्बो। टैक्स अलग। नियम व शर्तें लागू।" };
export const HI_B = { ...HI_A, headline: "दो बर्गर, एक दाम।", sub: "बर्गर, फ्राइज़ और ड्रिंक, ₹199।", badge: false };
const C_C = { kicker: "Hungry?", headline: "Hot in 30.", light: true, badge: false };
const C_LUNCH = { kicker: "Lunch break?", headline: "Lunch, sorted.", price: "₹149", priceLabel: "LUNCH", light: true, badge: true };
export const LINE_ITEMS = [
  { id: "LI-01", name: "Full screen · match nights", where: "Affinity apps · 320×480", target: ["Mumbai", "18–30", "Match live"], flight: "Fri–Sun, 7–11 pm", rotation: "Even in week 1, then optimised",
    creatives: [["AD-0042-IN320", "Concept A", {}, 50, "Night background on match days only"], ["AD-0043-IN320", "Concept B", C_B, 25, null], ["AD-0044-IN320", "Concept C", C_C, 25, null]] },
  { id: "LI-02", name: "Article box · all week", where: "Affinity apps · 300×250", target: ["Mumbai", "18–30"], flight: "Every day, 3 weeks", rotation: "DCO template picks per viewer",
    creatives: [["TPL-0042", "DCO template · 24 combinations", C_LUNCH, 100, "Builds the ad per viewer: see the next slide"]] },
  { id: "LI-03", name: "Full screen · Hindi-language apps", where: "Affinity apps · 320×480", target: ["App language: Hindi", "Mumbai", "18–30"], flight: "Fri–Sun, 7–11 pm", rotation: "Even", lang: true,
    creatives: [["AD-0042-IN320-HI", "Concept A · Hindi", HI_A, 50, "Hindi copy approved by the brand"], ["AD-0043-IN320-HI", "Concept B · Hindi", HI_B, 50, "Hindi copy approved by the brand"]] },
  { id: "LI-04", name: "Homepage strip", where: "Affinity apps · 320×50", target: ["Mumbai"], flight: "Match days", rotation: "Single creative",
    creatives: [["AD-0042-BN320", "Concept A · strip", {}, 100, "Brand approved: no product shot"]] },
];
function LineItems() {
  const [i, pick] = useCycle(LINE_ITEMS.length, 4800, 900);
  const k = Math.max(i, 0);
  const L = LINE_ITEMS[k];
  return (
    <Frame color={COL.placement} icon="placement" eyebrow="Agent 4 · Placement agent · Trafficking"
      title={<>From booking to line items: <em>the right creative on the right line item.</em></>}
      sub="Every booked placement becomes a line item on the ad server: who sees it, when, and at what size. The agent attaches the matching creatives and sets how they rotate. Click a line item."
      side={["Turns each booking into a line item: targeting, dates, size.", "Attaches creatives that match the size and spec, with a rotation rule.", "Keeps the ad server in sync when a creative changes or is paused."]}
      outcome="The right creative on the right line item, with no manual trafficking.">
      <div style={{ display: "grid", gridTemplateColumns: "270px 1fr", gap: 18, height: "100%" }}>
        <div style={{ display: "grid", gap: 6, alignContent: "start" }}>
          <div className="card flat" style={{ padding: "10px 12px" }}>
            <div className="cap" style={{ fontSize: 12 }}>Order</div>
            <div className="lbl">Bombay Bun Co. · Match-night combo</div>
            <div className="cap" style={{ fontSize: 12 }}>3 weeks · 4 line items · 7 creatives</div>
          </div>
          {LINE_ITEMS.map((x, j) => (
            <button key={x.id} className={`opt ${i === j ? "on" : ""}`} style={{ "--c": COL.placement, padding: "8px 10px" }} onClick={() => pick(j)}>
              <span className="ic" style={{ width: 40, fontSize: 11 }}>{x.id}</span>
              <span style={{ flex: 1, minWidth: 0 }}><span className="lbl" style={{ display: "block", fontSize: 13.5 }}>{x.name}</span><span className="cap" style={{ fontSize: 12 }}>{x.where}</span></span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} style={{ display: "grid", gap: 10, alignContent: "start" }}>
            <div className="card flat pad" style={{ display: "grid", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
                <div><span className="tag">{L.id}</span> <b style={{ fontSize: 16, marginLeft: 6 }}>{L.name}</b></div>
                <span className="pill" style={{ background: "#e7f6ee", color: "#148a5b" }}>✓ Synced to the ad server</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "90px 1fr", gap: "6px 10px", fontSize: 14 }}>
                <span className="cap" style={{ fontWeight: 600 }}>Targeting</span><span style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{L.target.map((t) => <span key={t} className="pill" style={L.lang && t.startsWith("App language") ? { background: "#efedff", color: "#5141c9" } : undefined}>{t}</span>)}</span>
                <span className="cap" style={{ fontWeight: 600 }}>Flight</span><span>{L.flight}</span>
                <span className="cap" style={{ fontWeight: 600 }}>Rotation</span><span><b>{L.rotation}</b></span>
              </div>
            </div>
            <div className="card flat" style={{ padding: "6px 14px" }}>
              <div className="cap" style={{ fontWeight: 600, padding: "6px 0" }}>Creatives on this line item</div>
              {L.creatives.map(([id, label, copy, w, note], j) => (
                <motion.div key={id} className="row" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + j * 0.12 }} style={{ gap: 12 }}>
                  <div style={{ width: 66, flex: "none" }}><Ad size="mrec" state="final" copy={copy} style={{ boxShadow: "none", borderRadius: 4 }} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14 }}><b>{label}</b> <span className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>{id}</span></div>
                    {note && <div className="cap" style={{ fontSize: 12.5 }}>{note}</div>}
                  </div>
                  <div style={{ width: 120, flex: "none" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5 }}><span className="cap">Weight</span><b>{w}%</b></div>
                    <div style={{ height: 6, borderRadius: 4, background: "var(--soft)", overflow: "hidden" }}><motion.div initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ duration: 0.8, delay: 0.3 }} style={{ height: "100%", background: COL.placement }} /></div>
                  </div>
                </motion.div>
              ))}
            </div>
            {L.lang ? (
              <Note color={COL.people}><b>Two ways to run a second language.</b> As its own line item (shown): clean reporting and its own budget. Or one line item with the Hindi creative targeted to Hindi apps: less trafficking, mixed reporting.</Note>
            ) : (
              <div className="cap">Creatives are matched to line items by size and spec, so a 320×480 creative can only go on a 320×480 line item.</div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

/* ================================================================ DCO */
const VIEWERS = [
  {
    who: "Office worker", when: "Tuesday, 1:10 pm", sig: ["Weekday lunch hour", "Ordered before: no", "Match live: no"],
    copy: { kicker: "Lunch break?", headline: "Lunch, sorted.", price: "₹149", priceLabel: "LUNCH", light: true, badge: true },
    slots: [["Kicker", "Lunch break?", "Time-of-day rule"], ["Headline", "Lunch, sorted.", "Variant H2"], ["Offer", "₹149 lunch combo", "Menu feed, lunch items"], ["Background", "Daylight", "No live match"], ["CTA", "Order now", "Test winner"], ["Language", "English", "App language"]],
  },
  {
    who: "Student", when: "Saturday, 9:40 pm", sig: ["Match live: yes", "Age band: 18–24", "Ordered before: yes"],
    copy: {},
    slots: [["Kicker", "Match night?", "Live-match rule"], ["Headline", "Dinner’s sorted.", "Variant H1"], ["Offer", "₹199 combo", "Menu feed, combos"], ["Background", "Stadium at night", "Live-match rule"], ["CTA", "Order now", "Test winner"], ["Language", "English", "App language"]],
  },
  {
    who: "Family", when: "Sunday, 7:00 pm", sig: ["Weekend dinner", "Basket size: large", "App language: Hindi"],
    copy: { lang: "hi", kicker: "फैमिली डिनर?", headline: "चार लोगों का खाना।", sub: "पूरे परिवार के लिए।", price: "₹699", priceLabel: "फैमिली", light: true, badge: true, cta: "ऑर्डर करें", legal: "*₹699 फैमिली बॉक्स। टैक्स अलग। नियम व शर्तें लागू।" },
    slots: [["Kicker", "फैमिली डिनर?", "Weekend rule"], ["Headline", "चार लोगों का खाना।", "Variant H3, Hindi"], ["Offer", "₹699 family box", "Menu feed, family items"], ["Background", "Daylight", "No live match"], ["CTA", "ऑर्डर करें", "Audience rule"], ["Language", "Hindi", "App language"]],
  },
  {
    who: "Lapsed customer", when: "Thursday, 8:15 pm", sig: ["Last order: 35 days ago", "Match live: no", "Saved offers: none"],
    copy: { kicker: "Miss us?", headline: "Your combo’s back.", price: "₹199", priceLabel: "+FRIES", badge: true, cta: "Reorder" },
    slots: [["Kicker", "Miss us?", "Win-back rule"], ["Headline", "Your combo’s back.", "Variant H4"], ["Offer", "₹199 + free fries", "Win-back offer"], ["Background", "Evening", "Time-of-day rule"], ["CTA", "Reorder", "Audience rule"], ["Language", "English", "App language"]],
  },
];
function DCO() {
  const [i, pick] = useCycle(VIEWERS.length, 4200, 900);
  const k = Math.max(i, 0);
  const v = VIEWERS[k];
  return (
    <Frame color={COL.placement} icon="placement" eyebrow="Placement agent · Inside line item LI-02"
      title={<>Inside one line item, DCO <em>picks the right version for each viewer.</em></>}
      sub="LI-02 holds a DCO (dynamic creative) template. When the ad is served, it puts together approved parts (headline, visual, offer, CTA and language) to suit the person seeing it. Pick a viewer."
      side={["Builds each ad from approved parts only, never new copy or images.", "Picks parts by rules (time, live match, audience) and by what’s winning.", "Gives every combination its own ID, so results stay traceable."]}
      outcome="The right message for each viewer, without making thousands of ads by hand.">
      <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 12, height: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 13 }}>
        <span className="pill">Order · Bombay Bun Co.</span><span className="cap">›</span>
        <span className="pill" style={{ background: "#fff3dd", color: "#8a5300" }}>LI-02 · Article box · all week</span><span className="cap">›</span>
        <span className="pill" style={{ background: "#efedff", color: "#4a3fc4" }}>TPL-0042 · DCO template · 24 combinations</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "210px 1fr 270px", gap: 16, minHeight: 0 }}>
        <div style={{ display: "grid", gap: 7, alignContent: "start" }}>
          <div className="cap" style={{ fontWeight: 600, marginBottom: 2 }}>Who is seeing the ad</div>
          {VIEWERS.map((x, j) => <Opt key={x.who} n={j + 1} title={x.who} sub={x.when} on={i === j} onClick={() => pick(j)} color={COL.placement} />)}
          <div className="card flat" style={{ padding: "10px 12px", marginTop: 4 }}>
            <div className="cap" style={{ fontWeight: 600, marginBottom: 6 }}>Signals at serve time</div>
            <AnimatePresence mode="wait">
              <motion.div key={k} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ display: "grid", gap: 4 }}>
                {v.sig.map((s2) => <span key={s2} style={{ fontSize: 13 }}>• {s2}</span>)}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div style={{ display: "grid", gap: 10, alignContent: "start", justifyItems: "center" }}>
          <AnimatePresence mode="wait">
            <motion.div key={k} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} style={{ width: "min(100%, 215px)" }}>
              <Ad size="mrec" state="final" copy={v.copy} />
            </motion.div>
          </AnimatePresence>
          <div className="card flat" style={{ padding: "6px 14px", width: "min(100%, 400px)" }}>
            {v.slots.map(([slot, val, why], j) => (
              <motion.div key={k + slot} className="row" initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + j * 0.1 }} style={{ fontSize: 12.5, padding: "3px 0" }}>
                <span className="cap" style={{ width: 78, fontWeight: 600 }}>{slot}</span>
                <span style={{ flex: 1 }}>{val}</span>
                <span className="pill" style={{ fontSize: 11.5 }}>{why}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gap: 10, alignContent: "start" }}>
          <div className="card flat pad">
            <div className="lbl" style={{ marginBottom: 6 }}>Parts library <span className="cap" style={{ fontWeight: 400 }}>· each approved once</span></div>
            {[["Headlines", 4], ["Kickers", 5], ["Backgrounds", 3], ["Offers (from the menu feed)", 12], ["CTAs", 3], ["Languages", 2]].map(([a, b]) => (
              <div key={a} className="row" style={{ fontSize: 12.5, padding: "3px 0" }}><span>{a}</span><b>{b}</b></div>
            ))}
          </div>
          <div className="card flat pad">
            <div className="lbl" style={{ marginBottom: 8 }}>Headline share, week 1</div>
            {[["H1 Dinner’s sorted.", 44], ["H2 Lunch, sorted.", 26], ["H3 Feeds four.", 18], ["H4 Your combo’s back.", 12]].map(([h, w], j) => (
              <div key={h} style={{ marginBottom: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5 }}><span>{h}</span><b>{w}%</b></div>
                <div style={{ height: 6, borderRadius: 4, background: "var(--soft)", overflow: "hidden" }}>
                  <motion.div initial={{ width: "25%" }} animate={{ width: `${w}%` }} transition={{ duration: 1.6, ease, delay: 0.6 + j * 0.1 }} style={{ height: "100%", background: COL.placement }} />
                </div>
              </div>
            ))}
            <div className="cap" style={{ fontSize: 12 }}>Traffic moves towards what works, with some kept for testing.</div>
          </div>
        </div>
      </div>
      </div>
    </Frame>
  );
}

/* ================================================================ Insights agent */
export const CAPTURE = {
  performance: [["Impressions", "42 lakh", "how often the ads were shown"], ["Click-through rate", "1.2%", "share of views that were tapped"], ["Conversion rate", "6.3%", "share of clicks that became orders"], ["Orders", "3,180", "orders traced back to an ad"], ["Cost per order", "₹62", "spend divided by orders"], ["Return on ad spend", "3.4×", "order value for every rupee spent"]],
  branding: [["Reach", "2.1 lakh", "different people who saw it"], ["Viewability", "72%", "ads actually on screen long enough"], ["Video completion", "68%", "people who watched to the end"], ["Interaction rate", "9.4%", "people who scratched, swiped or tapped"], ["Time spent", "6.2 s", "average time with the ad"], ["Ad recall", "+11 pts", "from a short survey vs people who saw no ad"]],
};
const INS_TABS = ["What we capture", "What worked", "What we do next"];
function InsightsAgent() {
  const [i, pick] = useCycle(INS_TABS.length, 6500, 900);
  const [type, setType] = useState("performance");
  const k = Math.max(i, 0);
  return (
    <Frame color={COL.insights} icon="insights" eyebrow="Agent 5 · Insights agent"
      title={<>The Insights agent <em>reads the results</em> and feeds the next brief.</>}
      sub="What we measure depends on the campaign type. Every number is tied to the ad ID, the placement and the platform it came from."
      side={["Captures the numbers that matter for the campaign type.", "Breaks results down by creative element: headline, visual, offer, CTA, format.", "Writes what worked into the next brief and the DCO rules."]}
      outcome="Each campaign starts from what the last one learned.">
      <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 14, height: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
          {INS_TABS.map((t, j) => <Opt key={t} n={j + 1} title={t} on={i === j} onClick={() => pick(j)} color={COL.insights} />)}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} style={{ minHeight: 0 }}>
            {k === 0 && (
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  <div className="switch2">
                    <span className="knob" style={{ transform: type === "branding" ? "translateX(100%)" : "translateX(0)" }} />
                    <button className={type === "performance" ? "on" : ""} onClick={() => { pick(0); setType("performance"); }}>Performance</button>
                    <button className={type === "branding" ? "on" : ""} onClick={() => { pick(0); setType("branding"); }}>Branding</button>
                  </div>
                  <span className="cap">{type === "performance" ? "This campaign: did the ads drive orders, and at what cost?" : "For a branding campaign: did people see it, spend time with it and remember it?"}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                  {CAPTURE[type].map(([a, b, c], j) => (
                    <motion.div key={type + a} className="card flat pad" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: j * 0.07 }}>
                      <div className="cap" style={{ fontWeight: 600 }}>{a}</div>
                      <div className="num" style={{ fontSize: 26, color: COL.insights }}>{b}</div>
                      <div className="cap" style={{ fontSize: 12.5 }}>{c}</div>
                    </motion.div>
                  ))}
                </div>
                <div className="cap">Illustrative numbers. Each one can be cut by ad ID, placement, platform, audience and language.</div>
              </div>
            )}
            {k === 1 && (
              <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 12 }}>
                <div className="card flat pad">
                  <div className="lbl" style={{ marginBottom: 10 }}>Lift by creative element, vs the other option</div>
                  {[["Headline", "Match-night line vs product claim", 45], ["Key visual", "Food close-up vs lifestyle shot", 22], ["Offer", "Price badge vs price in text", 24], ["CTA", "“Order now” vs “View menu”", 9], ["Format", "Scratch card vs static banner", 31]].map(([el, d, v], j) => (
                    <div key={el} style={{ marginBottom: 9 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}><span><b>{el}</b> <span className="cap">{d}</span></span><b>+{v}%</b></div>
                      <div style={{ height: 8, borderRadius: 5, background: "var(--soft)", marginTop: 4, overflow: "hidden" }}>
                        <motion.div initial={{ width: 0 }} animate={{ width: `${(v / 45) * 100}%` }} transition={{ duration: 0.9, ease, delay: 0.2 + j * 0.1 }} style={{ height: "100%", background: COL.insights }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "grid", gap: 10, alignContent: "start" }}>
                  <div className="card flat pad">
                    <div className="lbl">Creative fatigue</div>
                    <svg viewBox="0 0 220 70" style={{ width: "100%", marginTop: 6 }} aria-label="Click-through rate by day">
                      <motion.path d="M0 18 L31 15 L62 14 L93 16 L124 20 L155 34 L186 44 L220 52" fill="none" stroke={COL.insights} strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2 }} />
                      <line x1="155" y1="0" x2="155" y2="70" stroke={COL.checker} strokeDasharray="3 3" />
                    </svg>
                    <div className="cap" style={{ fontSize: 12.5 }}>Click-through fell after day 6, once frequency passed 4 views per person. Time to refresh.</div>
                  </div>
                  <div className="card flat pad" style={{ borderLeft: `4px solid ${COL.insights}`, display: "grid", gap: 5 }}>
                    <div className="lbl">How we test</div>
                    {["10% of the audience sees no ad: that’s how extra orders are measured", "One change at a time: the winner also had the badge, so next we test only the headline", "A winner is called only after enough views and a clear gap"].map((x) => <span key={x} style={{ fontSize: 13 }}>• {x}</span>)}
                  </div>
                </div>
              </div>
            )}
            {k === 2 && (
              <div style={{ display: "grid", gap: 10 }}>
                {[["Next brief", "Lead with match-night headlines on match days."], ["Brand guidelines", "Always show the price as a badge, so first drafts get it right."], ["DCO rules", "During live matches, give the match-night headline 60% of traffic."], ["Media plan", "The scratch card drove the most orders per view: book more for match nights."], ["Refresh", "New key visual every two weeks to avoid fatigue."]].map(([w, t], j) => (
                  <motion.div key={w} className="card flat" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + j * 0.12 }} style={{ padding: "12px 14px", display: "flex", gap: 12, alignItems: "center" }}>
                    <span className="pill" style={{ background: `color-mix(in srgb, ${COL.insights} 10%, white)`, color: COL.insights, minWidth: 130, justifyContent: "center" }}>{w}</span>
                    <span style={{ fontSize: 15 }}>{t}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

/* ================================================================ 9. Plan */
function Plan() {
  const phases = [
    ["First 3 months", "Check and place", COL.checker,
      ["Checker and Placement agents on ads the studio already makes", "Every ad gets an ID and is trafficked automatically"],
      ["First-time pass rate up to 90%", "Brief to live: 4 days → 2", "Trafficking hours per campaign halved"],
      "OMS and ad-server API access; rulebooks from the brand and ad ops"],
    ["3 to 6 months", "Create and approve", COL.creative,
      ["Creative and Scoring agents, using past results", "Shared workspace for studio, ops and brand"],
      ["Half of campaigns live within a day", "Brand sign-off in one round", "Studio edits on drafts going down"],
      "Phase 1 IDs and rulebooks; model choice and cost limits; two pilot brands"],
    ["6 to 12 months", "Learn and open up", COL.insights,
      ["Insights agent, experiments and DCO", "Self-serve pilot with three brands"],
      ["North star at 70%", "Lift vs a no-ad group on every campaign", "Three brands using it every week"],
      "Six months of results by element; consent for audience signals; brand permissions"],
  ];
  return (
    <Frame color={COL.placement} icon="plan" eyebrow="The plan"
      title={<>Start where the hours are. <em>Open it to brands once it works.</em></>}
      sub="Each phase earns the next one, with its own numbers and what it depends on. The north star goes to leadership every month."
      sideTitle="My first 30 days"
      side={["Sit with the studio, ops and account teams.", "Measure where the time really goes; set the baseline.", "Agree the north star target with leadership."]}
      outcomeLabel="In one line" outcome="A platform the studio relies on first, and brands can use themselves later.">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, height: "100%", alignContent: "center" }}>
        {phases.map(([when, name, c, items, metrics, dep], j) => (
          <motion.div key={name} className="card flat pad" style={{ borderTop: `4px solid ${c}`, display: "grid", gap: 10, alignContent: "start" }} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + j * 0.15, duration: 0.5, ease }}>
            <div><div className="cap">{when}</div><div className="num" style={{ fontSize: 20 }}>{name}</div></div>
            <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 6, fontSize: 14, color: "var(--muted)" }}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
            <div style={{ display: "grid", gap: 5, padding: "8px 10px", borderRadius: 10, background: `color-mix(in srgb, ${c} 8%, white)` }}>
              <span className="cap" style={{ fontWeight: 700, color: c }}>Success looks like</span>
              {metrics.map((m) => <span key={m} style={{ fontSize: 13.5 }}>✓ {m}</span>)}
            </div>
            <div style={{ fontSize: 13 }}><span className="cap" style={{ fontWeight: 700 }}>Depends on: </span>{dep}</div>
          </motion.div>
        ))}
        <span className="cap" style={{ gridColumn: "1 / -1", fontSize: 12 }}>Targets are illustrative; baselines are set in month 1.</span>
      </div>
    </Frame>
  );
}

/* ================================================================ Backups */
function Backup({ title, sub, cols }) {
  return (
    <Frame full color={COL.grey} icon="plan" eyebrow="Backup" title={title} sub={sub}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols.length},1fr)`, gap: 12, height: "100%", alignContent: "center" }}>
        {cols.map(([t, c, items], j) => (
          <motion.div key={t} className="card flat pad" style={{ borderTop: `4px solid ${c}`, minHeight: 260 }} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + j * 0.12 }}>
            <div className="num" style={{ fontSize: 20, marginBottom: 10 }}>{t}</div>
            <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 9, fontSize: 15, color: "var(--muted)" }}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}
const CtoQuestions = () => <Backup title="The questions a CTO will ask, answered up front." sub="Quality, cost, data and what happens when things fail."
  cols={[["Quality", COL.creative, ["A fixed test set of past briefs is re-run on every model change", "Track the studio’s edit rate and first-time approvals", "Drafts reach the brand only after checks and the studio"]], ["Cost and speed", COL.placement, ["Cost per approved ad reported monthly, with a budget cap per brand", "Quick drafts; full-quality renders only for the chosen version", "Nothing is generated while serving: DCO only picks approved parts"]], ["Data and privacy", COL.people, ["Each brand’s assets in its own workspace", "Audience signals used only with consent; India’s DPDP Act and GDPR for EU markets", "Security run to SOC 2 and ISO 27001 practice, which I helped Voiro achieve"]], ["When things fail", COL.checker, ["A model is down: jobs wait in the queue; nothing goes out unchecked", "An ad-server call fails: safe retries with no duplicate uploads, and ops is alerted", "A platform rejects an ad: reason captured, fixed, resubmitted, and a rule added to the Checker"]]]} />;
const Workflows = () => <Backup title="Branding and performance ads need different workflows." sub="Same agents, different settings for each."
  cols={[["Branding", COL.people, ["Few, rich ads: rich media, video, hero images", "People review every ad", "Measured on interaction and brand lift", "Example: the match-night scratch card"]], ["Performance", COL.placement, ["Many versions: banners, product ads, text copy", "Rules check every version; people check a sample", "Measured on clicks, orders and return on spend", "Example: ₹199 combo across 40 menu items"]], ["What changes", COL.creative, ["How deep the review goes", "How many versions are allowed", "What is approved automatically", "Which numbers we report"]]]} />;
const Personalise = () => <Backup title="Thousands of versions, without thousands of approvals." sub="Approve the template and the rules once; check every version automatically."
  cols={[["Who sees what", COL.creative, ["Late-night orderers: “Open till 2”", "Students: “Exam-week fuel, ₹199”", "Families: “Feeds four, ₹699”", "Spice lovers (from an Opinary poll answer): “Extra spicy, as you voted”"]], ["How many", COL.placement, ["4 audiences × 6 headlines × 5 images × 4 slots = 480", "Plus 760 product ads from the menu", "1,240 versions in total"]], ["Who checks", COL.checker, ["People approve 1 template and 1 rule set", "The Checker agent checks all 1,240", "A person reviews a sample of 25, in about 20 minutes"]]]} />;
const Cost = () => <Backup title="Keeping the cost of each approved ad in check." sub="Most drafts are thrown away, so we track cost per approved ad."
  cols={[["Spend less on drafts", COL.creative, ["Quick, low-cost drafts for exploring ideas", "Full-quality renders only for the chosen version", "A cap on how many times an ad is regenerated"]], ["Reuse what works", COL.placement, ["Other sizes come from templates once a version is approved", "Brand kits and rules are stored once and reused"]], ["Guardrails", COL.checker, ["A monthly budget per brand", "An alert at 80% of budget", "Cost per approved ad reported every month"]]]} />;
const SelfServe = () => <Backup title="What changes when brands use it themselves." sub="Self-serve comes last, after the studio relies on it."
  cols={[["Setup", COL.people, ["Brands upload their brand kit and legal wording", "They see the rules before their first ad", "A guided first campaign"]], ["Control", COL.checker, ["Roles and permissions for each brand", "People review a brand’s first campaigns", "Usage limits per brand"]], ["Proof first", COL.insights, ["Start with three brands", "Measure weekly use before building more", "I shut down a self-serve product before; this is the lesson I took from it"]]]} />;
const First90 = () => <Backup title="My first 90 days, and the team I’d run." sub="Start with discovery, then ship one useful thing early."
  cols={[["Days 1–30", COL.checker, ["Follow 3–4 live campaigns from brief to report", "Measure where the time goes", "Agree the first metric with studio and ops"]], ["Days 31–60", COL.creative, ["Checker agent on one studio team’s ads", "Ad IDs sent to the ad server automatically", "Baseline numbers for speed and rejections"]], ["Days 61–90", COL.insights, ["Placement agent live for one ad format", "First monthly report to leadership", "Decide on the Creative agent based on the numbers"]]]} />;

/* ================================================================ registry */
export const SLIDES = [
  { id: "intro", label: "Intro", C: Intro, notes: ["One line: a creative platform that turns a brand’s brief into ready-to-run ads.", "I’ll follow one fictional campaign end to end: Bombay Bun Co.’s ₹199 match-night combo, running in Affinity’s apps and on other platforms."] },
  { id: "today", label: "Today", C: Today, notes: ["A media brief says what to say, to whom, and where the ads run.", "The point: most of the time goes into waiting, resizing, rework and email approvals. The split is illustrative; I’d measure it first."] },
  { id: "northstar", label: "North star", C: NorthStar, notes: ["This slide frames everything around outcomes: one north star, the value behind it, the inputs we manage, and guardrails.", "North star: share of campaigns live within one working day of the brief, with no ad rejected. It only moves if every step works, which is why it’s a good north star.", "Value: save cost (hours back), grow revenue (live sooner, more campaigns per studio, better renewals), reduce risk, open a new business (self-serve). The calculator counts time only; revenue is upside.", "I’d set the baseline in month 1 with the studio and agree the target with leadership."] },
  { id: "platform", label: "Platform", C: Platform, notes: ["An agent is software that does one job on its own. Five agents here; people keep the decisions that need judgment.", "Click any agent to open it."] },
  { id: "architecture", label: "Architecture", C: Architecture, notes: ["Aim for 30–45 seconds. Read the headline, point at the five layers top to bottom, then the three decisions on the right.", "Build what differentiates us: workflow orchestration, brand rules, creative QA, asset governance and performance learning. It compounds through accumulated workflow knowledge, governed assets and performance data.", "Integrate with the ecosystem: ad servers, DSPs, campaign systems and performance data. This is a proposed integration strategy; I’d confirm Affinity’s current stack in week one.", "Buy the models and keep them swappable; they improve every few months.", "Close with the sequence: internal productivity and governance first, then campaign intelligence and self-serve once the workflow is proven."] },
  { id: "type", label: "Type", C: TypeSlide, notes: ["The first thing the Creative agent does: decide if the brief is about sales now (performance) or about the brand (branding).", "That choice sets the formats, how many versions, how deep the review goes and which numbers we report. If the signals are close, a person decides."] },
  { id: "creative", label: "Creative", C: CreativeAgent, notes: ["Generating an ad is easy now. Our advantage is our own data on what worked on our formats.", "The draft has problems on purpose. The next agent catches them."] },
  { id: "checker", label: "Checker", C: CheckerAgent, notes: ["Seven checks, cheapest first. Simple fixes are automatic; judgment calls go to a person; copied ads are rejected.", "Locked assets: the brand’s product photo and logo can be placed and resized, never altered. The check compares them with the originals.", "Legal wording comes from the brand’s approved library. The agent never writes legal copy."] },
  { id: "scoring", label: "Scoring", C: ScoringAgent, notes: ["Two scores, two questions: will it pass review, and how close is it to what worked before. Must-pass rules are never averaged into a score.", "The suggestion goes to the studio before the brand sees the ad. That’s why the brand approves in one round.", "With little past data the confidence is low, and we say so."] },
  { id: "approve", label: "Approve", C: Approve, notes: ["Collaboration scope: roles, comments and version history first. Live co-editing can come later.", "The creative score flagged the small price, so the studio fixed it before the brand saw it."] },
  { id: "placement", label: "Placement", C: PlacementAgent, notes: ["One approved master, a version for each booked placement on each platform. Each platform has its own spec, so the agent keeps one per placement.", "Invite them to try the scratch card: it reports scratches and taps as well as clicks.", "The homepage strip drops the product shot, so the brand approves it; simple resizes go out on their own."] },
  { id: "lineitems", label: "Line items", C: LineItems, notes: ["This is trafficking: every booking becomes a line item with targeting, flight dates and size, and creatives are attached with a rotation rule.", "Rotation options: even split while testing, weighted, optimised once there’s data, or one DCO template that picks per viewer.", "Language trade-off: a separate line item for Hindi gives clean reporting and its own budget; creative-level language targeting on one line item means less trafficking but mixed reporting.", "From my Voiro work: most trafficking errors are size or flight-date mismatches, which is why matching is by size and spec and creative-level dates are explicit."] },
  { id: "dco", label: "DCO", C: DCO, notes: ["DCO builds the ad at serve time from approved parts. Generation happens earlier, before approval; DCO never writes new copy or images.", "Three ways to choose parts: fixed rules (time, live match), audience rules (lapsed customers), and optimisation (shift traffic to the winning headline, keep some for testing).", "Depth points: offers come from the menu feed, so a sold-out item stops serving; every part is checked once and every combination is checked for fit; each combination gets its own ID so we can report by element; cap combinations so each gets enough views to learn from; watch frequency for fatigue."] },
  { id: "insights", label: "Insights", C: InsightsAgent, notes: ["Performance campaigns: impressions, CTR, orders, cost per order, return on ad spend, frequency. Branding: reach, viewability, video completion, interaction rate, time spent, ad recall from a survey.", "Every result carries the ad ID. For video there’s an industry standard ID; for display the ID lives in the ad’s own tracking links, and re-uploaded files are matched.", "Caveat: the winner also had the price badge, so the next test changes only the headline."] },
  { id: "plan", label: "Plan", C: Plan, notes: ["Phase 1 earns trust on work the studio already does.", "Close on the first 30 days: sit with the teams and pick the first number together."] },
  { id: "cto-questions", label: "CTO questions", C: CtoQuestions, backup: true, notes: ["Use when he digs into quality, cost, data or failure modes."] },
  { id: "personalise", label: "Versions", C: Personalise, backup: true, notes: ["If asked about scale and personalisation."] },
  { id: "cost", label: "Cost", C: Cost, backup: true, notes: ["If asked what it costs to make each ad."] },
  { id: "self-serve", label: "Self-serve", C: SelfServe, backup: true, notes: ["If asked about the external product. Tie to the Brand Center story."] },
  { id: "first-90", label: "First 90 days", C: First90, backup: true, notes: ["If asked how I’d start or lead the team."] },
];
