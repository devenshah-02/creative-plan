import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Ad from "../components/Ad.jsx";
import ScratchCard from "../components/ScratchCard.jsx";
import { Frame, Icon, Reveal, useSteps, rise, stagger, ease } from "../components/ui.jsx";

export const COL = { creative: "#0e9f8e", checker: "#e0533d", people: "#6c5ce7", placement: "#e08a10", insights: "#2f6fde", ink: "#14161f", grey: "#8b91a3" };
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
function HotAd({ state, size = "mrec", box, color, showZone, style }) {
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

function Opt({ on, onClick, n, title, sub, color }) {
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

function Note({ color, children }) {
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
function Intro() {
  const agents = [["creative", "Creative agent", "makes the ad", COL.creative], ["checker", "Checker agent", "catches problems", COL.checker], ["people", "Studio and brand", "approve it", COL.people], ["placement", "Placement agent", "fits every slot", COL.placement], ["insights", "Insights agent", "learns what worked", COL.insights]];
  return (
    <div className="frame" style={{ "--c": COL.ink }}>
      <motion.div className="fhead" variants={stagger(0.08, 0.02)} initial="hidden" animate="show">
        <motion.span variants={rise} className="eyebrow" style={{ "--c": COL.insights }}><Icon name="plan" />A plan for Affinity’s creative team</motion.span>
        <motion.h1 variants={rise} className="title" style={{ fontSize: "clamp(32px, 3.6vw, 52px)" }}>
          A Creative Platform that turns a brand’s brief into <em style={{ color: COL.creative }}>ready-to-run ads.</em>
        </motion.h1>
        <motion.p variants={rise} className="sub">AI agents do the repetitive work. People make the final calls. Every campaign teaches the next one.</motion.p>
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
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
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
  const email = "Hi team, we’re launching a match-night combo at ₹199 in Mumbai. We want app users aged 18–30 to order on match nights. We need a full-screen app ad, an article box, a homepage strip and a 15-second video. We also want it on Instagram and YouTube. Use our product photo and logo exactly as attached, logo top-left, family-safe, price with terms. Can it be live by Tuesday?";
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

/* ================================================================ 3. Platform at a glance */
function Platform({ go, walk }) {
  const nodes = [
    ["brief", "Brief", "The brand’s request", null, COL.grey],
    ["creative", "Creative agent", "Makes the first draft", 3, COL.creative],
    ["checker", "Checker agent", "Catches and fixes problems", 4, COL.checker],
    ["people", "Studio and brand", "Polish and approve", 5, COL.people],
    ["placement", "Placement agent", "Fits every booked slot", 6, COL.placement],
    ["live", "Live", "Ads go live", null, COL.grey],
    ["insights", "Insights agent", "Learns what worked", 8, COL.insights],
  ];
  return (
    <Frame full color={COL.creative} icon="creative" eyebrow="The platform"
      title={<>One brief, <em>four agents</em> and two human checks.</>}
      sub="An agent is AI that does one job on its own. People still make the decisions that need judgment. Click any agent to see its work.">
      <div style={{ display: "grid", gap: 26, height: "100%", alignContent: "center" }}>
        <div style={{ display: "flex", alignItems: "stretch", gap: 6 }}>
          {nodes.map(([ic, name, job, target, c], i) => (
            <React.Fragment key={name}>
              <motion.button onClick={() => target && go(target)} disabled={!target}
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.12, duration: 0.5, ease }}
                whileHover={target ? { y: -4 } : undefined}
                className="card" style={{ flex: 1, minWidth: 0, padding: "16px 12px", textAlign: "left", cursor: target ? "pointer" : "default", borderTop: `4px solid ${c}`, background: target ? "#fff" : "#f8f9fb", display: "grid", gap: 8, alignContent: "start" }}>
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
  ["Brand kit", "Colours, font, logo", [254, 14, 32, 32], "Colours, font and logo come from Bombay Bun Co.’s brand kit. Where the logo sits gets checked on the next step."],
  ["Locked brand assets", "Product photo and logo", [146, 100, 152, 138], "The brand’s product photo and logo are locked. The agent can place and resize them, but never redraw or recolour them."],
  ["What worked before", "Past campaigns", [146, 100, 152, 138], "Similar past campaigns did best with a big food photo, so the burger leads."],
  ["Call to action", "The button", [14, 186, 108, 38], "“Order now” did better than “View menu” in past campaigns."],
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

/* ================================================================ 5. Checker agent */
const CHECKS = [
  ["File works", "The click link was typed into the code, so clicks wouldn’t be counted.", "Link fixed, so every click is counted.", [14, 186, 108, 38], [14, 186, 108, 38], "fixed"],
  ["Words", "“Damn” isn’t allowed on family apps.", "Headline rewritten.", [12, 58, 200, 52], [12, 58, 200, 52], "fixed"],
  ["Copying", "Compared with competitor ads and stock images.", "Original. Nothing to fix.", [0, 0, 300, 250], [0, 0, 300, 250], "pass"],
  ["Locked assets", "The AI recoloured the brand’s product photo.", "Original photo restored, exactly as supplied.", [146, 100, 152, 138], [146, 100, 152, 138], "fixed"],
  ["Brand rules", "The logo was too close to the edge.", "Logo given more space.", [254, 14, 32, 32], [12, 16, 130, 30], "fixed"],
  ["Publisher rules", "The logo sat where the app’s own logo goes.", "Logo moved to the top-left.", [228, 0, 72, 56], [12, 16, 130, 30], "fixed"],
  ["Legal", "The price was shown without terms.", "Terms line added.", [10, 230, 280, 16], [10, 230, 280, 16], "fixed"],
];
function CheckerAgent() {
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(0);
  const [sel, setSel] = useState(-1);
  useEffect(() => {
    setDone(0); setSel(-1);
    const ids = CHECKS.map((_, k) => setTimeout(() => { setDone(k + 1); setSel(k); }, 900 + k * 1000));
    ids.push(setTimeout(() => setDone(CHECKS.length + 1), 900 + CHECKS.length * 1000));
    return () => ids.forEach(clearTimeout);
  }, [run]);
  const fixed = done > CHECKS.length;
  const cur = CHECKS[sel];
  return (
    <Frame color={COL.checker} icon="checker" eyebrow="Agent 2 · Checker agent"
      title={<>The Checker agent <em>catches problems before anyone else does.</em></>}
      sub="Seven checks run in seconds. Simple problems are fixed automatically, then everything is checked again. Click a check to see what it found."
      side={["Runs the same seven checks on every ad.", "Fixes simple problems itself and re-checks.", "Never lets the brand’s product photo or logo be changed."]}
      outcome="Fewer ads rejected by the publisher, and fewer sent back to the studio.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 330px", gap: 18, height: "100%" }}>
        <div style={{ display: "grid", gap: 12, alignContent: "start", justifyItems: "center" }}>
          <div style={{ width: "min(100%, 430px)", position: "relative" }}>
            <motion.div animate={{ opacity: fixed ? 0 : 1 }} transition={{ duration: 0.6 }}>
              <HotAd state="draft" showZone={sel === 4 && !fixed} box={!fixed && cur ? cur[3] : null} color={COL.checker} />
            </motion.div>
            <motion.div style={{ position: "absolute", inset: 0 }} initial={{ opacity: 0 }} animate={{ opacity: fixed ? 1 : 0 }} transition={{ duration: 0.6 }}>
              <HotAd state="fixed" box={fixed && cur ? cur[4] : null} color={COL.pass || "#148a5b"} />
            </motion.div>
          </div>
          <div style={{ width: "min(100%, 430px)" }}>
            {cur ? (
              <Note color={fixed ? "#148a5b" : COL.checker}>
                <b>{cur[0]}:</b> {cur[1]} {fixed && <span className="ok">{cur[2]}</span>}
              </Note>
            ) : <Note color={COL.checker}>Running checks…</Note>}
          </div>
        </div>
        <div style={{ display: "grid", gap: 7, alignContent: "start" }}>
          {CHECKS.map(([t, , fix, , , res], k) => {
            const state = done > k ? (fixed || res === "pass" ? (res === "pass" ? "Pass" : "Fixed") : "Found a problem") : "Waiting";
            const col = state === "Found a problem" ? COL.checker : state === "Waiting" ? COL.grey : "#148a5b";
            return (
              <button key={t} className={`opt ${sel === k ? "on" : ""}`} style={{ "--c": COL.checker }} onClick={() => done > k && setSel(k)}>
                <span className="ic">{k + 1}</span>
                <span style={{ flex: 1 }}><span className="lbl">{t}</span></span>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: col, whiteSpace: "nowrap" }}>{state === "Fixed" || state === "Pass" ? "✓ " : ""}{state}</span>
              </button>
            );
          })}
          <Reveal show={fixed} className="card flat pad" style={{ borderLeft: "4px solid #148a5b" }}>
            <b>Ready for review.</b> <span className="cap">6 problems fixed, 1 check passed, no person needed.</span>
          </Reveal>
          <button className="navbtn" style={{ justifySelf: "start" }} onClick={() => setRun((r) => r + 1)}>Run the checks again</button>
        </div>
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
    [4, "", COL.insights, "Insights agent", "Creative score went from 73 to 86: the price is now easy to see."],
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
                <span style={{ width: 26, height: 26, borderRadius: "50%", background: c, color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>{ini || <span style={{ width: 14 }}><Icon name="insights" /></span>}</span>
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

/* ================================================================ 7. Placement agent */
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
const SLOTS = [
  ["App full screen", "320×480", "IN320", "Simple resize: approved automatically"],
  ["Article box", "300×250", "MR300", "Simple resize: approved automatically"],
  ["Homepage strip", "320×50", "BN320", "Too small for the burger, so it went to the brand to approve"],
  ["Video before a clip", "15 seconds", "VD15", "Approved automatically"],
  ["Scratch card (rich media)", "Interactive", "RM300", "Approved automatically. Try it."],
];
function SlotPreview({ k, onEvent }) {
  if (k === 0) return (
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
  if (k === 1) return (
    <PhoneShell>
      <div style={{ padding: "10px 14px 0", fontFamily: "var(--display)", fontWeight: 700, fontSize: 14 }}>City gets ready for tonight’s big match</div>
      <div className="ln" /><div className="ln" /><div className="ln s" />
      <div style={{ padding: "8px 14px" }}><div className="cap" style={{ fontSize: 10 }}>Advertisement</div><Ad size="mrec" state="final" style={{ boxShadow: "none" }} /></div>
      <div className="ln" /><div className="ln s" />
    </PhoneShell>
  );
  if (k === 2) return (
    <PhoneShell title="Home">
      {[...Array(10)].map((_, i) => <div key={i} className={`ln ${i % 3 === 2 ? "s" : ""}`} />)}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: 6, background: "#fff", borderTop: "1px solid var(--line)" }}><Ad size="strip" state="final" style={{ boxShadow: "none", borderRadius: 4 }} /></div>
    </PhoneShell>
  );
  if (k === 3) return (
    <div className="card" style={{ width: "min(100%, 460px)", padding: 10, background: "#17181f" }}>
      <div style={{ position: "relative" }}>
        <Ad size="video" state="final" style={{ boxShadow: "none" }} />
        <span style={{ position: "absolute", left: 8, top: 8, background: "rgba(0,0,0,.6)", color: "#fff", fontSize: 11, padding: "2px 8px", borderRadius: 6 }}>Ad · 0:15</span>
        <span style={{ position: "absolute", right: 8, bottom: 14, background: "rgba(0,0,0,.6)", color: "#fff", fontSize: 11, padding: "3px 10px", borderRadius: 6 }}>Skip in 5</span>
      </div>
      <div style={{ color: "#aab", fontSize: 12, padding: "8px 4px 0" }}>Match highlights · next video</div>
    </div>
  );
  return (
    <div style={{ width: "min(100%, 340px)" }}><ScratchCard onEvent={onEvent} /></div>
  );
}
function PlacementAgent() {
  const [i, pick] = useCycle(SLOTS.length, 3200, 900);
  const [events, setEvents] = useState([]);
  const onEvent = (ev) => { pick(4); setEvents((l) => (ev === null ? [] : [...l, ev].slice(-3))); };
  const k = Math.max(i, 0);
  const s = SLOTS[k];
  return (
    <Frame color={COL.placement} icon="placement" eyebrow="Agent 3 · Placement agent"
      title={<>The Placement agent <em>puts the right version in every slot.</em></>}
      sub="A placement is where the ad appears. The agent reads which slots were booked, makes a version for each one, and sends it to the ad server. Click a slot."
      side={["Reads the media plan: which slots were booked.", "Makes and checks a version for each slot.", "Sends each one to the ad server with its own ID."]}
      outcome="Every booked slot gets the right ad, with no manual resizing.">
      <div style={{ display: "grid", gridTemplateColumns: "270px 1fr", gap: 18, height: "100%" }}>
        <div style={{ display: "grid", gap: 7, alignContent: "start" }}>
          <div className="cap" style={{ fontWeight: 600, marginBottom: 2 }}>Booked in the media plan</div>
          {SLOTS.map(([t, size], j) => <Opt key={t} n={j + 1} title={t} sub={size} on={i === j} onClick={() => pick(j)} color={COL.placement} />)}
        </div>
        <div style={{ display: "grid", gridTemplateRows: "1fr auto", gap: 12, justifyItems: "center", minHeight: 0 }}>
          <AnimatePresence mode="wait">
            <motion.div key={k} initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.4, ease }}
              style={{ display: "grid", placeItems: "center", width: "100%", minHeight: 0 }}>
              <SlotPreview k={k} onEvent={onEvent} />
            </motion.div>
          </AnimatePresence>
          <div className="card flat" style={{ padding: "10px 14px", display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", width: "100%" }}>
            <span className="tag">AD-0042-{s[2]}</span>
            <span style={{ fontSize: 14, flex: 1 }}>{s[3]}</span>
            <span className="ok" style={{ fontSize: 13 }}>✓ Sent to the ad server</span>
            {k === 4 && events.length > 0 && <span className="mono" style={{ width: "100%", color: COL.placement }}>{events.join("  ·  ")}</span>}
          </div>
        </div>
      </div>
    </Frame>
  );
}


/* ================================================================ 8. One ad, many platforms */
const DESTS = [
  ["Affinity apps", "Full screen", "tall", ["Logo clear of the app’s own corner", "Space kept for the close button", "File under the size limit"], "Sent"],
  ["Affinity apps", "Article box", "mrec", ["Text covers under a quarter of the ad", "Terms line readable", "File under the size limit"], "Sent"],
  ["Instagram", "Stories, vertical", "story", ["Vertical 9:16 shape", "Text clear of the top and bottom edges", "Product photo unchanged"], "Sent"],
  ["YouTube", "Before a video, 15 s", "video", ["15 seconds long", "Brand and offer shown in the first 5 seconds", "Works with the sound off"], "Sent"],
  ["Google display", "Small banner", "strip", ["Fits a 320×50 banner", "Too small for the product photo", "Sent to the brand to approve"], "Waiting for brand"],
];
function Platforms() {
  const [i, pick] = useCycle(DESTS.length, 3000, 900);
  const k = Math.max(i, 0);
  const d = DESTS[k];
  return (
    <Frame color={COL.placement} icon="placement" eyebrow="Agent 3 · Placement agent"
      title={<>One ad, many platforms. <em>Each gets the version that fits its rules.</em></>}
      sub="Every platform has its own shapes and rules. The agent picks the right version for each, checks it against that platform’s rules, then sends it. Click a platform."
      side={["Keeps a rulebook for every platform we publish to.", "Picks or makes the right version for each one.", "Checks it against that platform’s rules before sending."]}
      outcome="The same campaign runs everywhere, without breaking any platform’s rules.">
      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 18, height: "100%" }}>
        <div style={{ display: "grid", gap: 7, alignContent: "start" }}>
          <div className="cap" style={{ fontWeight: 600, marginBottom: 2 }}>One approved ad goes to</div>
          {DESTS.map(([p, f, , , st], j) => (
            <button key={p + f} className={`opt ${i === j ? "on" : ""}`} style={{ "--c": COL.placement }} onClick={() => pick(j)}>
              <span className="ic">{j + 1}</span>
              <span style={{ flex: 1, minWidth: 0 }}><span className="lbl" style={{ display: "block" }}>{p}</span><span className="cap" style={{ fontSize: 12.5 }}>{f}</span></span>
              <span style={{ fontSize: 12, fontWeight: 600, color: st === "Sent" ? "#148a5b" : COL.people, whiteSpace: "nowrap" }}>{st === "Sent" ? "✓ Sent" : "Brand"}</span>
            </button>
          ))}
          <div className="cap" style={{ fontSize: 12, marginTop: 4 }}>Rules shown are examples of what each platform asks for.</div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, alignItems: "center" }}>
            <div style={{ display: "grid", placeItems: "center" }}>
              <div style={{ width: { tall: 200, mrec: 300, story: 170, video: 330, strip: 330 }[d[2]] }}>
                <Ad size={d[2]} state="final" />
              </div>
            </div>
            <div style={{ display: "grid", gap: 10 }}>
              <div><div className="lbl" style={{ fontSize: 17 }}>{d[0]}</div><div className="cap">{d[1]}</div></div>
              <div className="card flat pad" style={{ display: "grid", gap: 8 }}>
                <div className="cap" style={{ fontWeight: 600 }}>This platform’s rules</div>
                {d[3].map((r, j) => (
                  <motion.div key={r} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + j * 0.18 }} style={{ display: "flex", gap: 8, fontSize: 14.5 }}>
                    <span className="ok">✓</span>{r}
                  </motion.div>
                ))}
              </div>
              <div className="card flat" style={{ padding: "10px 14px", display: "flex", justifyContent: "space-between", gap: 10 }}>
                <span className="tag">AD-0042-{{ tall: "IN320", mrec: "MR300", story: "IG916", video: "YT15", strip: "GD320" }[d[2]]}</span>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: d[4] === "Sent" ? "#148a5b" : COL.people }}>{d[4] === "Sent" ? "✓ Sent" : "Waiting for the brand"}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Frame>
  );
}

/* ================================================================ 9. Insights agent */
const TABS = ["What happened", "What worked", "What we do next"];
function InsightsAgent() {
  const [i, pick] = useCycle(TABS.length, 4200, 900);
  const k = Math.max(i, 0);
  return (
    <Frame color={COL.insights} icon="insights" eyebrow="Agent 4 · Insights agent"
      title={<>The Insights agent <em>learns what worked</em> and feeds the next brief.</>}
      sub="Every view, tap and order is matched back to the exact ad that caused it, using the ad’s ID."
      side={["Matches results back to each ad and slot.", "Compares versions fairly, with a small group who see no ad.", "Writes what worked into the next brief."]}
      outcome="Each campaign starts from what the last one learned.">
      <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 14, height: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
          {TABS.map((t, j) => <Opt key={t} n={j + 1} title={t} on={i === j} onClick={() => pick(j)} color={COL.insights} />)}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={k} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }} style={{ minHeight: 0 }}>
            {k === 0 && (
              <div style={{ display: "grid", gap: 12 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                  {[["1 day", "from brief to live ads"], ["+35%", "more orders than people who saw no ad"], ["0.2%", "results not matched to an ad, reviewed daily"]].map(([a, b]) => (
                    <div key={a} className="card flat pad"><div className="num" style={{ fontSize: 30, color: COL.insights }}>{a}</div><div className="cap">{b}</div></div>
                  ))}
                </div>
                <div className="card flat pad">
                  <div className="lbl" style={{ marginBottom: 8 }}>Every result carries the ad’s ID</div>
                  <div className="mono" style={{ display: "grid", gap: 6, color: "var(--muted)" }}>
                    <span>viewed    <span className="tag">AD-0042-IN320</span></span>
                    <span>scratched <span className="tag">AD-0042-RM300</span></span>
                    <span>ordered   <span className="tag">AD-0042-MR300</span></span>
                  </div>
                  <div className="cap" style={{ marginTop: 8 }}>If someone re-uploads an ad by hand, the agent matches the file and re-links it to the same ID.</div>
                </div>
              </div>
            )}
            {k === 1 && (
              <div style={{ display: "grid", gap: 12 }}>
                <div className="card flat pad">
                  <div className="lbl" style={{ marginBottom: 10 }}>Click rate, first week, fair split</div>
                  {[["A", "Match night? Dinner’s sorted.", 1.6], ["B", "Two burgers. One price.", 1.1], ["C", "Hot at your door in 30.", 0.8]].map(([v, t, r], j) => (
                    <div key={v} style={{ marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}><span><b>{v}</b> {t}</span><b>{r}%</b></div>
                      <div style={{ height: 10, borderRadius: 6, background: "var(--soft)", marginTop: 5, overflow: "hidden" }}>
                        <motion.div initial={{ width: 0 }} animate={{ width: `${(r / 1.6) * 100}%` }} transition={{ duration: 0.9, ease, delay: 0.2 + j * 0.15 }} style={{ height: "100%", background: j === 0 ? COL.insights : "#c5cbe0", borderRadius: 6 }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="card flat pad" style={{ borderLeft: `4px solid ${COL.insights}`, fontSize: 15 }}>
                  <b>Version A won by about 45%.</b> It also had the price badge, so the next test changes only the headline to be sure.
                </div>
              </div>
            )}
            {k === 2 && (
              <div style={{ display: "grid", gap: 10 }}>
                {[["Next brief", "Lead with match-night headlines on match days."], ["Brand kit", "Always show the price as a badge, so first drafts get it right."], ["Media plan", "The scratch card brought the most orders per view: book more of it for match nights."], ["Scores", "Add this campaign’s results, so future scores are more accurate."]].map(([w, t], j) => (
                  <motion.div key={w} className="card flat" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + j * 0.12 }} style={{ padding: "12px 14px", display: "flex", gap: 12, alignItems: "center" }}>
                    <span className="pill" style={{ background: `color-mix(in srgb, ${COL.insights} 10%, white)`, color: COL.insights, minWidth: 92, justifyContent: "center" }}>{w}</span>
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
    ["First 3 months", "Check and place", COL.checker, ["Checker and Placement agents on what the studio already makes", "Every ad gets an ID and goes to the ad server automatically"]],
    ["3 to 6 months", "Create and approve", COL.creative, ["Creative agent, using past results", "Shared space for studio, ops and brand approvals"]],
    ["6 to 12 months", "Learn and open up", COL.insights, ["Insights agent and personalised versions", "Pilot with three brands using it themselves"]],
  ];
  const metrics = [["Adoption", "share of campaigns on the platform"], ["Speed", "brief to live"], ["Quality", "first-time approvals"], ["Results", "extra orders vs no ad"], ["Cost", "cost per approved ad"]];
  return (
    <Frame color={COL.placement} icon="plan" eyebrow="The plan"
      title={<>Start where the hours are. <em>Open it to brands once it works.</em></>}
      sub="Each phase earns the next one. Five numbers go to leadership every month."
      sideTitle="My first 30 days"
      side={["Sit with the studio, ops and account teams.", "Measure where the time really goes.", "Agree the first number we want to move."]}
      outcomeLabel="In one line" outcome="A platform the studio relies on first, and brands can use themselves later.">
      <div style={{ display: "grid", gap: 16, height: "100%", alignContent: "center" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
          {phases.map(([when, name, c, items], j) => (
            <motion.div key={name} className="card flat pad" style={{ borderTop: `4px solid ${c}` }} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + j * 0.15, duration: 0.5, ease }}>
              <div className="cap">{when}</div>
              <div className="num" style={{ fontSize: 20, margin: "2px 0 10px" }}>{name}</div>
              <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8, fontSize: 14.5, color: "var(--muted)" }}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
          <div className="lbl" style={{ marginBottom: 8 }}>How we’ll know it works</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8 }}>
            {metrics.map(([a, b]) => <div key={a} className="card flat" style={{ padding: "10px 12px" }}><div className="lbl">{a}</div><div className="cap" style={{ fontSize: 12.5 }}>{b}</div></div>)}
          </div>
        </motion.div>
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
const Workflows = () => <Backup title="Branding and performance ads need different workflows." sub="Same agents, different settings for each."
  cols={[["Branding", COL.people, ["Few, rich ads: rich media, video, hero images", "People review every ad", "Measured on interaction and brand lift", "Example: the match-night scratch card"]], ["Performance", COL.placement, ["Many versions: banners, product ads, text copy", "Rules check every version; people check a sample", "Measured on clicks, orders and return on spend", "Example: ₹199 combo across 40 menu items"]], ["What changes", COL.creative, ["How deep the review goes", "How many versions are allowed", "What is approved automatically", "Which numbers we report"]]]} />;
const Personalise = () => <Backup title="Thousands of versions, without thousands of approvals." sub="Approve the template and the rules once; check every version automatically."
  cols={[["Who sees what", COL.creative, ["Late-night orderers: “Open till 2”", "Students: “Exam-week fuel, ₹199”", "Families: “Feeds four, ₹699”", "Spice lovers (from an Opinary poll answer): “Extra spicy, as you voted”"]], ["How many", COL.placement, ["4 audiences × 6 headlines × 5 images × 4 slots = 480", "Plus 760 product ads from the menu", "1,240 versions in total"]], ["Who checks", COL.checker, ["People approve 1 template and 1 rule set", "The Checker agent checks all 1,240", "A person reviews a sample of 25, in about 20 minutes"]]]} />;
const Cost = () => <Backup title="Keeping the cost of each approved ad in check." sub="Most drafts are thrown away, so we track cost per approved ad."
  cols={[["Spend less on drafts", COL.creative, ["Cheaper models for early drafts", "The best model only for the chosen version", "A cap on how many times an ad is regenerated"]], ["Reuse what works", COL.placement, ["Other sizes come from templates once a version is approved", "Brand kits and rules are stored once and reused"]], ["Guardrails", COL.checker, ["A monthly budget per brand", "An alert at 80% of budget", "Cost per approved ad reported every month"]]]} />;
const SelfServe = () => <Backup title="What changes when brands use it themselves." sub="Self-serve comes last, after the studio relies on it."
  cols={[["Setup", COL.people, ["Brands upload their brand kit and legal wording", "They see the rules before their first ad", "A guided first campaign"]], ["Control", COL.checker, ["Roles and permissions for each brand", "People review a brand’s first campaigns", "Usage limits per brand"]], ["Proof first", COL.insights, ["Start with three brands", "Measure weekly use before building more", "I shut down a self-serve product before; this is the lesson I took from it"]]]} />;
const First90 = () => <Backup title="My first 90 days, and the team I’d run." sub="Start with discovery, then ship one useful thing early."
  cols={[["Days 1–30", COL.checker, ["Follow 3–4 live campaigns from brief to report", "Measure where the time goes", "Agree the first metric with studio and ops"]], ["Days 31–60", COL.creative, ["Checker agent on one studio team’s ads", "Ad IDs sent to the ad server automatically", "Baseline numbers for speed and rejections"]], ["Days 61–90", COL.insights, ["Placement agent live for one ad format", "First monthly report to leadership", "Decide on the Creative agent based on the numbers"]]]} />;

/* ================================================================ registry */
export const SLIDES = [
  { id: "intro", label: "Intro", C: Intro, notes: ["One line: a creative platform that turns a brand’s brief into ready-to-run ads.", "I’ll follow one fictional campaign end to end: Bombay Bun Co.’s ₹199 match-night combo, running in Affinity’s apps and on other platforms."] },
  { id: "today", label: "Today", C: Today, notes: ["A media brief says what to say, to whom, and where the ads run.", "The point: most of the time goes into waiting, resizing, rework and email approvals. The split is illustrative; I’d measure it first."] },
  { id: "platform", label: "Platform", C: Platform, notes: ["An agent is AI that does one job on its own. People keep the decisions that need judgment.", "Click any agent to open it."] },
  { id: "creative", label: "Creative agent", C: CreativeAgent, notes: ["Generating an ad is easy now. Our advantage is our own data on what worked on our formats.", "The draft has problems on purpose. The next agent catches them."] },
  { id: "checker", label: "Checker agent", C: CheckerAgent, notes: ["Seven checks, cheapest first. Simple fixes are automatic; judgment calls go to a person; copied ads are rejected.", "Locked assets: the brand’s product photo and logo can be placed and resized, never altered. The check compares them with the originals.", "Legal wording comes from the brand’s approved library. The AI doesn’t write it."] },
  { id: "approve", label: "Approve", C: Approve, notes: ["Collaboration scope: roles, comments and version history first. Live co-editing can come later.", "The creative score flagged the small price, so the studio fixed it before the brand saw it."] },
  { id: "placement", label: "Placement agent", C: PlacementAgent, notes: ["Invite them to try the scratch card. Interactive ads report scratches and taps as well as clicks.", "Rule: simple resizes are approved automatically; real layout changes go back to the brand."] },
  { id: "platforms", label: "Platforms", C: Platforms, notes: ["One approved ad, many destinations. Each platform has its own shapes and rules, so the agent keeps a rulebook per platform.", "The small banner drops the product photo, so the brand approves it; everything else goes out automatically."] },
  { id: "insights", label: "Insights agent", C: InsightsAgent, notes: ["Every result carries the ad’s ID. For video there’s an industry standard for this; for display we put the ID in the ad’s own links and match re-uploaded files.", "Caveat: version A also had the price badge, so a headline-only test confirms the learning."] },
  { id: "plan", label: "Plan", C: Plan, notes: ["Phase 1 earns trust on work the studio already does.", "Close on the first 30 days: sit with the teams and pick the first number together."] },
  { id: "workflows", label: "Workflows", C: Workflows, backup: true, notes: ["If asked about branding vs performance."] },
  { id: "personalise", label: "Versions", C: Personalise, backup: true, notes: ["If asked about scale and personalisation."] },
  { id: "cost", label: "Cost", C: Cost, backup: true, notes: ["If asked about model cost."] },
  { id: "self-serve", label: "Self-serve", C: SelfServe, backup: true, notes: ["If asked about the external product. Tie to the Brand Center story."] },
  { id: "first-90", label: "First 90 days", C: First90, backup: true, notes: ["If asked how I’d start or lead the team."] },
];
