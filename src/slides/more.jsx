import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Ad from "../components/Ad.jsx";
import { Slide, Reveal, useSteps, ease } from "../components/ui.jsx";

const C = { creative: "#35c2b0", compliance: "#ef6b4f", people: "#a99bff", placement: "#f4a62a", insights: "#7fb4ff", plan: "#f4a62a" };

/* ================================================================ Two workflows */
export function Workflows() {
  const rows = [
    ["What gets made", "Rich media, video, hero images", "Banners, product ads, text copy"],
    ["How many", "3 to 5 hero assets", "Dozens to thousands of variants"],
    ["Who reviews", "Studio lead and brand, every asset", "Rules on every variant, people on a sample"],
    ["Auto-approval", "Rarely", "Simple resizes and feed variants"],
    ["Measured on", "Interaction, completion, brand lift", "Click rate, orders, return on ad spend"],
    ["Bombay Bun Co.", "Match-night scratch card", "₹199 combo across 40 menu items"],
  ];
  const n = useSteps(rows.map((_, i) => 600 + i * 450));
  return (
    <Slide agent="Two workflows" color={C.people}
      title={<>Branding and performance work differently. <em>One engine runs both.</em></>}
      points={[
        <><b>Branding</b> needs craft: few assets, rich media, every one reviewed by people.</>,
        <><b>Performance</b> needs volume: many variants from feeds, checked by rules, sampled by people.</>,
        <>Same agents, different settings per workflow: review depth, variant limits, auto-approval and the metrics we report.</>,
      ]}
      outcome="One platform to build and maintain, tuned for each kind of work.">
      <div style={{ display: "grid", gap: 10, height: "100%", alignContent: "center" }}>
        <div style={{ display: "grid", gridTemplateColumns: "130px 1fr 1fr", gap: 10 }}>
          <div />
          <div className="glass thin" style={{ padding: "12px 14px", borderTop: "3px solid #a99bff" }}><div className="lbl" style={{ fontSize: 17 }}>Branding</div><div className="cap">Fewer, richer, reviewed</div></div>
          <div className="glass thin" style={{ padding: "12px 14px", borderTop: "3px solid #f4a62a" }}><div className="lbl" style={{ fontSize: 17 }}>Performance</div><div className="cap">More, faster, rule-checked</div></div>
        </div>
        {rows.map(([k, a, b], i) => (
          <Reveal key={k} show={n >= i + 1} style={{ display: "grid", gridTemplateColumns: "130px 1fr 1fr", gap: 10, alignItems: "stretch" }}>
            <div className="cap" style={{ alignSelf: "center", fontWeight: 600 }}>{k}</div>
            <div className="glass thin" style={{ padding: "10px 14px", fontSize: 14.5 }}>{a}</div>
            <div className="glass thin" style={{ padding: "10px 14px", fontSize: 14.5 }}>{b}</div>
          </Reveal>
        ))}
      </div>
    </Slide>
  );
}

/* ================================================================ Shared canvas */
export function Canvas() {
  const people = [["AR", "Designer", "#35c2b0", "Edits"], ["MK", "Creative ops", "#f4a62a", "Packages"], ["SV", "Account manager", "#7fb4ff", "Comments"], ["PD", "Brand manager", "#a99bff", "Approves"]];
  const thread = [
    ["PD", "Brand", "#a99bff", "Can ₹199 be bigger? It’s easy to miss.", 1],
    ["AR", "Designer", "#35c2b0", "Done with a prompt: price badge added. Checks re-ran, all pass. (v4)", 0],
    ["MK", "Ops", "#f4a62a", "Strip drops the burger at 320×50. Sending to brand.", 2],
    ["PD", "Brand", "#a99bff", "Approved, including the strip.", 0],
  ];
  const n = useSteps([500, 1100, 1700, 2300, 3200, 4200, 5200, 6200, 7200]);
  return (
    <Slide agent="One shared canvas" color={C.people}
      title={<>Every team works on the same ad, <em>in one place.</em></>}
      points={[
        <>Designers, ops, account managers and the brand each get the right rights: <b>edit, package, comment or approve.</b></>,
        <>Comments pin to the exact spot on the ad. Every change is a new version, so nothing is lost.</>,
        <>I’d start with roles, comments and version locks. Live co-editing can wait: teams rarely edit the same asset at the same moment.</>,
      ]}
      outcome="No email or WhatsApp threads; every decision is recorded next to the ad.">
      <div style={{ display: "grid", gridTemplateRows: "auto 1fr", gap: 14, height: "100%" }}>
        <div className="glass thin" style={{ padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          <div><div className="lbl">Match night, ₹199 combo</div><div className="cap">Bombay Bun Co. · Concept A · version 4</div></div>
          <div style={{ display: "flex", gap: 6 }}>
            {people.map(([ini, role, c], i) => (
              <Reveal key={ini} show={n >= 1} y={4}>
                <div title={role} style={{ width: 34, height: 34, borderRadius: "50%", background: c, color: "#1b0e03", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 12.5, boxShadow: "0 0 0 2px rgba(10,14,26,.8)", marginLeft: i ? -10 : 0 }}>{ini}</div>
              </Reveal>
            ))}
          </div>
          <span className="glass pill" style={{ padding: "5px 12px", fontSize: 13, color: n >= 9 ? "var(--pass)" : "#ffd18a" }}>{n >= 9 ? "✓ Approved" : "In review"}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 14, minHeight: 0 }}>
          <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
            <div style={{ position: "relative" }}>
              <Ad size="mrec" state="final" />
              <Reveal show={n >= 5} style={{ position: "absolute", left: "35%", top: "50%" }}><Pin n={1} c="#a99bff" /></Reveal>
              <Reveal show={n >= 7} style={{ position: "absolute", left: "4%", top: "86%" }}><Pin n={2} c="#f4a62a" /></Reveal>
            </div>
            <Reveal show={n >= 2} className="glass thin" style={{ padding: "10px 12px" }}>
              <div className="cap" style={{ marginBottom: 6 }}>Who can do what</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 10px", fontSize: 13 }}>
                {people.map(([ini, role, c, right]) => (
                  <span key={ini} style={{ display: "flex", gap: 6, alignItems: "center" }}><i style={{ width: 8, height: 8, borderRadius: "50%", background: c, display: "inline-block" }} />{role}: <b>{right.toLowerCase()}</b></span>
                ))}
              </div>
            </Reveal>
          </div>
          <div className="glass thin" style={{ padding: "12px 14px", display: "grid", gap: 8, alignContent: "start" }}>
            <div className="lbl">Thread on this ad</div>
            {thread.map(([ini, role, c, text, pin], i) => (
              <Reveal key={i} show={n >= 5 + i} style={{ display: "grid", gridTemplateColumns: "28px 1fr", gap: 8, alignItems: "start" }}>
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: c, color: "#1b0e03", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 11 }}>{ini}</div>
                <div style={{ fontSize: 13.5, lineHeight: 1.4 }}>
                  <span className="cap" style={{ fontSize: 12 }}>{role}{pin ? ` · pin ${pin}` : ""}</span>
                  <div>{text}</div>
                </div>
              </Reveal>
            ))}
            <Reveal show={n >= 3} className="cap" style={{ borderTop: "1px solid var(--line)", paddingTop: 8 }}>
              Versions: v1 drafted · v2 checks · v3 studio edit · v4 price badge
            </Reveal>
          </div>
        </div>
      </div>
    </Slide>
  );
}
function Pin({ n, c }) {
  return <div style={{ width: 26, height: 26, borderRadius: "50%", background: c, color: "#1b0e03", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 12.5, boxShadow: `0 0 0 3px rgba(255,255,255,.85), 0 0 18px ${c}` }}>{n}</div>;
}

/* ================================================================ Every format */
function ScratchCard({ onEvent }) {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const started = useRef(false);
  const moves = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const [pct, setPct] = useState(0);

  const paint = () => {
    const cv = canvasRef.current; if (!cv) return;
    const ctx = cv.getContext("2d");
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createLinearGradient(0, 0, 300, 250);
    g.addColorStop(0, "#d9dde4"); g.addColorStop(0.5, "#a9b0bc"); g.addColorStop(1, "#cfd4dc");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 300, 250);
    ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 2;
    for (let x = -250; x < 300; x += 18) { ctx.beginPath(); ctx.moveTo(x, 250); ctx.lineTo(x + 250, 0); ctx.stroke(); }
    ctx.fillStyle = "#1E1A17"; ctx.textAlign = "center";
    ctx.font = "700 22px 'Bricolage Grotesque', Figtree, sans-serif";
    ctx.fillText("Scratch to reveal", 150, 112);
    ctx.font = "600 15px Figtree, sans-serif";
    ctx.fillText("tonight’s match-night deal", 150, 138);
    ctx.font = "700 12px Figtree, sans-serif"; ctx.fillStyle = "#5a5f69";
    ctx.fillText("BOMBAY BUN CO.", 150, 40);
  };
  useEffect(() => { paint(); }, []);

  const pos = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 300, ((e.clientY - r.top) / r.height) * 250];
  };
  const scratch = (e) => {
    if (!drawing.current || revealed) return;
    const ctx = canvasRef.current.getContext("2d");
    const [x, y] = pos(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath(); ctx.arc(x, y, 24, 0, Math.PI * 2); ctx.fill();
    moves.current += 1;
    if (moves.current % 6 === 0) {
      const d = ctx.getImageData(0, 0, 300, 250).data;
      let clear = 0, total = 0;
      for (let i = 3; i < d.length; i += 4 * 16) { total++; if (d[i] === 0) clear++; }
      const p = Math.round((clear / total) * 100);
      setPct(p);
      if (p >= 55) { setRevealed(true); onEvent("Revealed 55%+ · AD-0042-RM300"); }
    }
  };
  const down = (e) => {
    drawing.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    if (!started.current) { started.current = true; onEvent("Scratch started · AD-0042-RM300"); }
    scratch(e);
  };
  const reset = () => { setRevealed(false); setPct(0); started.current = false; moves.current = 0; paint(); onEvent(null); };

  return (
    <div>
      <div style={{ position: "relative", borderRadius: 10, overflow: "hidden" }}>
        <div onClick={() => revealed && onEvent("Order now tapped · AD-0042-RM300")} style={{ cursor: revealed ? "pointer" : "default" }}>
          <Ad size="mrec" state="final" style={{ boxShadow: "none" }} />
        </div>
        <motion.canvas ref={canvasRef} width={300} height={250}
          animate={{ opacity: revealed ? 0 : 1 }} transition={{ duration: 0.5 }}
          onPointerDown={down} onPointerMove={scratch} onPointerUp={() => (drawing.current = false)} onPointerLeave={() => (drawing.current = false)}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", touchAction: "none", cursor: "crosshair", pointerEvents: revealed ? "none" : "auto" }}
          aria-label="Scratch card. Drag across it to reveal the offer." role="img" />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
        <span className="cap">{revealed ? "Revealed. Tap the ad to order." : pct ? `${pct}% scratched` : "Try it: drag across the card"}</span>
        <button onClick={reset} className="cap" style={{ background: "none", border: 0, textDecoration: "underline", cursor: "pointer", padding: 0 }}>Reset</button>
      </div>
    </div>
  );
}

export function Formats() {
  const [events, setEvents] = useState([]);
  const onEvent = (ev) => setEvents((list) => (ev === null ? [] : [...list, ev].slice(-3)));
  const tile = (title, sub, children, extra = {}) => (
    <div className="glass thin" style={{ padding: 12, display: "grid", gap: 8, alignContent: "start", ...extra }}>
      <div><div className="lbl">{title}</div>{sub && <div className="cap" style={{ fontSize: 12 }}>{sub}</div>}</div>
      {children}
    </div>
  );
  return (
    <Slide agent="Placement agent" color={C.placement}
      title={<>Every format from one brief, <em>including rich media.</em></>}
      points={[
        <>One approved master becomes <b>rich media, an image set, video, product ads, text copy and logo assets</b>, each in the right spec.</>,
        <>Each version gets a <b>child ID</b> and goes to the ad server by API. Rich media also reports interactions like scratches and taps.</>,
        <>Simple resizes are approved automatically; material changes, like a strip that drops the burger, go back to the brand.</>,
      ]}
      outcome="Every booked slot gets the right ad, with no manual resizing.">
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr 1fr", gap: 10, height: "100%", alignContent: "center" }}>
        {tile("Rich media, interactive", "mCanvas scratch card", (
          <>
            <ScratchCard onEvent={onEvent} />
            <div style={{ display: "grid", gap: 3, minHeight: 54 }}>
              {events.length === 0 && <span className="cap" style={{ fontSize: 12 }}>Interaction events appear here.</span>}
              {events.map((e, i) => <span key={i} className="mono" style={{ fontSize: 11, color: "#ffd18a" }}>● {e}</span>)}
            </div>
          </>
        ), { gridRow: "span 2" })}
        {tile("Image set", "300×250 and 320×50", (
          <div style={{ display: "grid", gap: 6 }}><Ad size="mrec" state="final" /><Ad size="strip" state="final" /></div>
        ))}
        {tile("Video and logos", "15s pre-roll, brand-kit lockups", (
          <div style={{ display: "grid", gap: 8 }}>
            <Ad size="video" state="final" />
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {[["#F6B73C", "#1E1A17", "#1E1A17"], ["#1E1A17", "#F6B73C", "#FFF6DF"], ["transparent", "#fff", "transparent"]].map(([bg, fg, box], i) => (
                <span key={i} style={{ width: 34, height: 34, borderRadius: 8, background: box === "transparent" ? "rgba(255,255,255,.06)" : box, display: "grid", placeItems: "center" }}>
                  <span style={{ width: 26, height: 26, borderRadius: "50%", background: bg, border: bg === "transparent" ? "1.5px solid #fff" : 0, color: fg, display: "grid", placeItems: "center", fontWeight: 700, fontSize: 10 }}>BB</span>
                </span>
              ))}
            </div>
          </div>
        ))}
        {tile("Product ads", "From the menu feed: 40 items", (
          <div style={{ display: "grid", gap: 5 }}>
            {[["Classic Bun", "₹149"], ["Vada Pav Burger", "₹129"], ["Paneer Tikka", "₹159"]].map(([nm, pr]) => (
              <div key={nm} style={{ display: "flex", alignItems: "center", gap: 7, padding: "5px 7px", borderRadius: 8, background: "rgba(255,255,255,.07)" }}>
                <span style={{ width: 18, height: 18, borderRadius: 5, background: "linear-gradient(160deg,#e99a3a,#5b2e17)", flex: "none" }} />
                <span style={{ fontSize: 12.5, flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{nm}</span>
                <b style={{ fontSize: 12.5 }}>{pr}</b>
              </div>
            ))}
          </div>
        ))}
        {tile("Text copy", "Within length limits", (
          <div style={{ display: "grid", gap: 5, fontSize: 12.5 }}>
            {[["Match night? Dinner’s sorted.", 29], ["Big match. Bigger burger.", 25], ["Order before the toss.", 22]].map(([t, c]) => (
              <div key={t} style={{ display: "flex", justifyContent: "space-between", gap: 6 }}><span>{t}</span><span className="cap" style={{ fontSize: 11.5 }}>{c}/30</span></div>
            ))}
          </div>
        ))}
      </div>
    </Slide>
  );
}

/* ================================================================ Personalisation */
export function Personalise() {
  const cohorts = [
    ["Late-night orderers", "app behaviour", "Late night? We’re open till 2."],
    ["Students", "age band", "Exam-week fuel, ₹199."],
    ["Families", "basket size", "Feeds four, ₹699."],
    ["Spice lovers", "Opinary poll answer", "Extra spicy, as you voted."],
  ];
  const n = useSteps([600, 1200, 1800, 2400, 3600, 4800, 6000]);
  const [count, setCount] = useState(4);
  useEffect(() => {
    if (n < 5) return;
    const targets = [48, 320, 1240];
    let k = 0;
    const id = setInterval(() => { setCount(targets[k]); k += 1; if (k >= targets.length) clearInterval(id); }, 450);
    return () => clearInterval(id);
  }, [n >= 5]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Slide agent="Creative and insights agents" color={C.creative}
      title={<>Personalise for every audience, <em>without 1,000 approvals.</em></>}
      points={[
        <>Audience signals choose the variant: app behaviour, age band, basket size, and <b>Opinary poll answers</b> people choose to give.</>,
        <>People approve the <b>template and the rules once</b>. Every variant is checked automatically; only a sample goes to a reviewer.</>,
        <>We test single elements, like the headline, so each one gets enough views to learn from.</>,
      ]}
      outcome="From a handful of ads to thousands, with the review queue staying the same size.">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, height: "100%", alignContent: "center" }}>
        <div style={{ display: "grid", gap: 8 }}>
          <div className="cap" style={{ fontWeight: 600 }}>Audience → variant</div>
          {cohorts.map(([name, sig, line], i) => (
            <Reveal key={name} show={n >= i + 1} className="glass thin" style={{ padding: "10px 12px", display: "grid", gap: 4 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}><b style={{ fontSize: 14 }}>{name}</b><span className="cap" style={{ fontSize: 12 }}>{sig}</span></div>
              <div style={{ fontFamily: "var(--display)", fontWeight: 600, fontSize: 15, color: "#ffd18a" }}>{line}</div>
            </Reveal>
          ))}
        </div>
        <div style={{ display: "grid", gap: 10, alignContent: "center" }}>
          <Reveal show={n >= 5} className="glass thin" style={{ padding: "14px 16px" }}>
            <div className="cap">Variants generated</div>
            <div className="num" style={{ fontSize: 44, lineHeight: 1.1 }}>{count.toLocaleString("en-IN")}</div>
            <div className="cap" style={{ fontSize: 12.5 }}>4 audiences × 6 headlines × 5 images × 4 placements = 480, plus 760 menu-item product ads</div>
          </Reveal>
          {[["Approved once by people", "1 template, 1 rule set", "#a99bff"], ["Checked automatically", "1,240 variants, six checks each", "#ef6b4f"], ["Sampled for a reviewer", "25 variants, about 20 minutes", "#35c2b0"]].map(([a, b, c], i) => (
            <Reveal key={a} show={n >= 6 + (i > 0 ? 1 : 0)} className="glass thin" style={{ padding: "10px 14px", borderLeft: `3px solid ${c}` }}>
              <div className="lbl">{a}</div><div className="cap">{b}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </Slide>
  );
}

/* ================================================================ Results (live + report) */
export function Results() {
  const n = useSteps([700, 1500, 2600, 3600]);
  const cols = [
    ["Make", C.creative, "Brief to live", "1 day"],
    ["Approve", C.people, "Brand review rounds", "1"],
    ["Deliver", C.placement, "Extra orders vs holdout", "+35%"],
    ["Learn", C.insights, "Winning concept", "A, +45%"],
  ];
  return (
    <Slide agent="Insights agent" color={C.insights}
      title={<>Results come back to the same ID, <em>and shape the next brief.</em></>}
      points={[
        <>Views, interactions and orders return <b>per ad and per placement</b>, joined to the brief and the ad’s tags.</>,
        <>Week one is a <b>fair split</b> with a small holdout; then DCO shows the winner more. Re-uploads are re-linked automatically.</>,
        <>Recommendations go straight into the <b>next brief and the brand kit</b>, and the scores are re-trained on the results.</>,
      ]}
      outcome="Each campaign starts with what the last one learned.">
      <div style={{ display: "grid", gap: 12, height: "100%", alignContent: "center" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Reveal show={n >= 1} className="glass thin" style={{ padding: "12px 14px" }}>
            <div className="lbl" style={{ marginBottom: 6 }}>Events, by ad ID</div>
            <div className="mono" style={{ display: "grid", gap: 4, color: "var(--muted)" }}>
              <span>view   <span className="tag">AD-0042-IN320</span></span>
              <span>scratch <span className="tag">AD-0042-RM300</span></span>
              <span>order  <span className="tag">AD-0042-MR300</span></span>
            </div>
          </Reveal>
          <Reveal show={n >= 2} className="glass thin" style={{ padding: "12px 14px", borderLeft: "3px solid var(--fail)" }}>
            <div className="lbl">Re-upload detected</div>
            <div className="cap" style={{ marginTop: 4 }}>New ad server ID <span className="mono">gam_139912007</span> matched by file and re-linked to <span className="tag">AD-0042-IN320</span>. Unmatched today: <b style={{ color: "var(--pass)" }}>0.2%</b>.</div>
          </Reveal>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
          {cols.map(([t, c, k, v], i) => (
            <Reveal key={t} show={n >= 3} className="glass thin" style={{ padding: "12px 14px", borderTop: `3px solid ${c}`, transitionDelay: `${i * 80}ms` }}>
              <div className="lbl">{t}</div>
              <div className="cap" style={{ fontSize: 12, marginTop: 6 }}>{k}</div>
              <div className="num" style={{ fontSize: 22 }}>{v}</div>
            </Reveal>
          ))}
        </div>
        <Reveal show={n >= 4} className="glass thin" style={{ padding: "14px 16px", borderLeft: "3px solid #35c2b0" }}>
          <div className="lbl" style={{ marginBottom: 6 }}>Into the next brief</div>
          <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 4, color: "var(--muted)", fontSize: 14.5 }}>
            <li>Lead with match-moment headlines on match days; confirm with a headline-only test.</li>
            <li>Add “visible price badge” to the brand kit, so the first draft gets it right.</li>
            <li>The scratch card drove the most orders per view: book more rich media for match nights.</li>
          </ol>
        </Reveal>
      </div>
    </Slide>
  );
}

/* ================================================================ Build + library */
export function Build() {
  const layers = [
    ["Agents", C.creative, ["Creative", "Compliance", "Placement", "Insights"]],
    ["Core", C.placement, ["Asset library and IDs", "Rules engine", "Model router", "Approvals"]],
    ["Delivery", C.compliance, ["mCanvas ad server", "Other ad servers by API"]],
  ];
  const query = "match night ₹199";
  const [typed, setTyped] = useState("");
  useEffect(() => {
    let i = 0;
    const start = setTimeout(() => {
      const id = setInterval(() => { i += 1; setTyped(query.slice(0, i)); if (i >= query.length) clearInterval(id); }, 55);
    }, 900);
    return () => clearTimeout(start);
  }, []);
  const n = useSteps([2200, 2800, 3400, 4400]);
  const results = [["AD-0042", "Concept A, v4", "AR, Designer", "Live in 5 placements", "var(--pass)"], ["AD-0043", "Concept B, v2", "AR, Designer", "Paused after test", "var(--muted)"], ["AD-0031", "Last season, v6", "JN, Designer", "Archived", "var(--muted)"]];
  return (
    <Slide agent="How it’s built" color={C.placement}
      title={<>Buy the models. <em>Build the library, checks and IDs.</em></>}
      points={[
        <><b>Buy:</b> image, video and copy models behind a router, so we can switch as quality and prices change.</>,
        <><b>Build:</b> the asset library, rules engine, approvals and learning loop. They’re specific to our formats.</>,
        <>Every asset is searchable and traceable to its <b>brand, campaign, brief, creator and date</b>.</>,
      ]}
      outcome="Our advantage is the library, the checks and our performance history.">
      <div style={{ display: "grid", gap: 12, height: "100%", alignContent: "center" }}>
        {layers.map(([name, c, items], i) => (
          <motion.div key={name} style={{ display: "grid", gridTemplateColumns: "84px 1fr", gap: 10, alignItems: "center" }}
            initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease, delay: 0.2 + i * 0.12 }}>
            <div className="lbl" style={{ color: c }}>{name}</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {items.map((it) => <span key={it} className="glass thin" style={{ padding: "7px 12px", fontSize: 13.5, borderTop: `2px solid ${c}`, flex: "1 1 auto", textAlign: "center" }}>{it}</span>)}
            </div>
          </motion.div>
        ))}
        <div className="glass thin" style={{ padding: "12px 14px", marginTop: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 10, background: "rgba(255,255,255,.07)" }}>
            <span className="cap">Search the library</span>
            <span style={{ fontSize: 15 }}>{typed}<span style={{ opacity: typed.length < query.length ? 1 : 0 }}>|</span></span>
          </div>
          <Reveal show={n >= 1} style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "8px 0" }}>
            {["Brand: Bombay Bun Co.", "Campaign: Match night", "Any creator", "Last 90 days"].map((f) => <span key={f} className="tag" style={{ background: "rgba(255,255,255,.08)", color: "var(--text)", borderColor: "var(--line)" }}>{f}</span>)}
          </Reveal>
          {results.map(([id, v, who, st, c], i) => (
            <Reveal key={id} show={n >= 2 + (i > 0 ? 1 : 0)} className="row" style={{ fontSize: 13.5 }}>
              <span className="tag">{id}</span><span>{v}</span><span className="cap">{who}</span><span style={{ color: c, fontWeight: 600 }}>{st}</span>
            </Reveal>
          ))}
          <Reveal show={n >= 4} className="cap" style={{ marginTop: 6 }}>AD-0042: brief BR-118 → concept A → 4 versions → approved by studio and brand → 5 child IDs.</Reveal>
        </div>
      </div>
    </Slide>
  );
}

/* ================================================================ Roadmap + metrics + self-serve */
export function Roadmap() {
  const phases = [
    ["0–3 months", "Check and place", C.compliance, ["Compliance and placement agents on what the studio already makes", "Asset library and IDs, pushed by API"]],
    ["3–6 months", "Create and collaborate", C.creative, ["Creative agent with past-winner patterns", "Shared canvas, roles and one-round approval"]],
    ["6–12 months", "Learn and open up", C.insights, ["Insights, personalisation and DCO on mCanvas", "Self-serve pilot with 3 design-partner brands"]],
  ];
  const metrics = [["Adoption", "% of campaigns on the platform"], ["Speed", "Brief to live"], ["Quality", "First-time pass, brand rounds"], ["Performance", "Lift against holdout"], ["Cost", "Cost per approved asset"]];
  return (
    <Slide agent="Roadmap" color={C.plan}
      title={<>Start where the hours are. <em>Open it to brands once it works.</em></>}
      points={[
        <>Phase 1 checks and places what the studio <b>already makes</b>, so value lands before any generation.</>,
        <>Self-serve comes last: internal studio, then <b>three design-partner brands</b>, then wider. Each step has to earn the next.</>,
        <>Five numbers go to leadership every month, including <b>cost per approved asset</b>.</>,
      ]}
      outcome="A platform the studio relies on first, and brands can use themselves later.">
      <div style={{ display: "grid", gap: 14, height: "100%", alignContent: "center" }}>
        <div style={{ height: 6, borderRadius: 4, background: "rgba(255,255,255,.1)", overflow: "hidden" }}>
          <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 1.4, ease, delay: 0.3 }} style={{ height: "100%", background: "linear-gradient(90deg,#ef6b4f,#35c2b0,#7fb4ff)" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
          {phases.map(([when, name, c, items], i) => (
            <motion.div key={name} className="glass thin" style={{ padding: "14px 14px", borderTop: `3px solid ${c}` }}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.4 + i * 0.2 }}>
              <div className="cap">{when}</div>
              <div className="num" style={{ fontSize: 19, margin: "2px 0 8px" }}>{name}</div>
              <ul style={{ margin: 0, paddingLeft: 16, display: "grid", gap: 6, fontSize: 13.5, color: "var(--muted)" }}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.6, ease }}>
          <div className="lbl" style={{ marginBottom: 8 }}>How we’ll know it works</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8 }}>
            {metrics.map(([k, v]) => (
              <div key={k} className="glass thin" style={{ padding: "10px 12px" }}><div className="lbl" style={{ fontSize: 14 }}>{k}</div><div className="cap" style={{ fontSize: 12.5 }}>{v}</div></div>
            ))}
          </div>
        </motion.div>
      </div>
    </Slide>
  );
}

/* ================================================================ Backup slides */
function BackupGrid({ cols }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols.length},1fr)`, gap: 10, height: "100%", alignContent: "center" }}>
      {cols.map(([t, c, items], i) => (
        <motion.div key={t} className="glass thin" style={{ padding: "16px", borderTop: `3px solid ${c}`, minHeight: 300 }}
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease, delay: 0.2 + i * 0.15 }}>
          <div className="num" style={{ fontSize: 19, marginBottom: 10 }}>{t}</div>
          <ul style={{ margin: 0, paddingLeft: 16, display: "grid", gap: 8, fontSize: 14, color: "var(--muted)" }}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
        </motion.div>
      ))}
    </div>
  );
}

export function First90() {
  return (
    <Slide agent="Backup" color="#9aa4b2"
      title={<>My first 90 days, <em>and the team I’d run.</em></>}
      points={[
        <>Start with discovery: sit with the studio, ops and account managers and map how work really moves.</>,
        <>One cross-functional team: engineering lead, 3–4 engineers, one AI engineer, a product designer and a creative ops champion from the studio.</>,
        <>Weekly review with the studio; monthly numbers to leadership.</>,
      ]}
      outcome="Decisions based on the real workflow, made with the people who use it.">
      <BackupGrid cols={[
        ["Days 1–30", C.compliance, ["Shadow 3–4 live campaigns end to end", "Measure where the time really goes", "Agree the first metric with studio and ops", "Map ad server and model constraints with engineering"]],
        ["Days 31–60", C.creative, ["Compliance checks on the studio’s current output, one team first", "Asset IDs pushed to the ad server by API", "Baseline: hours per campaign, first-time pass rate"]],
        ["Days 61–90", C.insights, ["Placement agent live for one format family", "First monthly report to leadership", "Go or no-go on the creative agent, based on numbers"]],
      ]} />
    </Slide>
  );
}

export function Cost() {
  const bars = [["Draft images, cheaper model", 22], ["Final render, best model", 38], ["Checks and scoring", 12], ["Resizes from templates", 6], ["Human review time", 22]];
  return (
    <Slide agent="Backup" color="#9aa4b2"
      title={<>Keeping the cost of <em>each approved ad</em> in check.</>}
      points={[
        <>We track <b>cost per approved asset</b>, because most drafts are thrown away.</>,
        <>A router sends drafts to cheaper models and only the chosen concept to the best one. Iterations are capped.</>,
        <>Other sizes come from templates once a concept is approved, so we don’t pay to generate each one.</>,
      ]}
      outcome="Spend grows with the ads we actually approve.">
      <div style={{ display: "grid", gap: 12, height: "100%", alignContent: "center" }}>
        <div className="lbl">Where the cost of one approved ad goes (illustrative)</div>
        {bars.map(([k, v], i) => (
          <div key={k}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14 }}><span>{k}</span><span className="cap">{v}%</span></div>
            <div style={{ height: 10, borderRadius: 6, background: "rgba(255,255,255,.1)", marginTop: 6, overflow: "hidden" }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${v * 2.4}%` }} transition={{ duration: 0.9, ease, delay: 0.3 + i * 0.12 }} style={{ height: "100%", background: "linear-gradient(90deg,#f4a62a,#ef6b4f)" }} />
            </div>
          </div>
        ))}
        <div className="glass thin" style={{ padding: "12px 14px", marginTop: 6 }}>
          <b>Guardrails:</b> <span className="cap">monthly budget per brand workspace, alerts at 80%, and a cap on regenerations per concept.</span>
        </div>
      </div>
    </Slide>
  );
}

export function SelfServe() {
  return (
    <Slide agent="Backup" color="#9aa4b2"
      title={<>What changes when <em>brands use it themselves.</em></>}
      points={[
        <>Brands upload their own brand kit and legal library; the checks stay exactly the same.</>,
        <>Stricter by default: people review a brand’s first campaigns before auto-approval opens up.</>,
        <>I’ve shut down a self-serve product before. The lesson: prove weekly use with a few design partners before building wide.</>,
      ]}
      outcome="Self-serve that brands keep using week after week.">
      <BackupGrid cols={[
        ["Onboarding", C.people, ["Brand kit and legal library upload", "Rules preview before the first ad", "Guided first campaign"]],
        ["Control", C.compliance, ["Roles and permissions per brand", "Human review for the first campaigns", "Usage limits per workspace"]],
        ["Commercials", C.placement, ["Bundled with media spend at first", "Usage-based pricing once value is proven", "Success measure: weekly active brands"]],
      ]} />
    </Slide>
  );
}
