import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

export const rise = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease } },
};

export const stagger = (gap = 0.08, delay = 0.1) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Returns how many of the given time marks (ms) have passed since mount. */
export function useSteps(marks) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? marks.length : 0);
  useEffect(() => {
    if (reduce) return;
    const ids = marks.map((t, i) => setTimeout(() => setN(i + 1), t));
    return () => ids.forEach(clearTimeout);
    // marks are static per slide
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return n;
}

/** Simple line icons, one per agent. */
export function Icon({ name }) {
  const p = {
    brief: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 6.5 12 13l8.5-6.5" /></>,
    creative: <><path d="M12 3l1.8 4.6L18.5 9.4l-4.7 1.8L12 16l-1.8-4.8L5.5 9.4l4.7-1.8z" /><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" /></>,
    checker: <><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6z" /><path d="M8.5 12.2l2.4 2.4 4.6-4.8" /></>,
    people: <><circle cx="9" cy="8.5" r="3" /><circle cx="17" cy="9.5" r="2.4" /><path d="M3.5 19c.6-3.2 2.9-5 5.5-5s4.9 1.8 5.5 5" /><path d="M14.8 14.6c.7-.4 1.4-.6 2.2-.6 2 0 3.6 1.4 4 4" /></>,
    placement: <><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="4" rx="1.5" /><rect x="13" y="10" width="8" height="10" rx="1.5" /><rect x="3" y="13" width="8" height="7" rx="1.5" /></>,
    live: <><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></>,
    insights: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    scoring: <><path d="M4 16a8 8 0 1 1 16 0" /><path d="M12 16l4-5" /><circle cx="12" cy="16" r="1.4" /></>,
    plan: <><path d="M4 6h16M4 12h10M4 18h6" /></>,
    studio: <><path d="M4 20l4-1 11-11-3-3L5 16z" /><path d="M14 6l3 3" /></>,
  }[name];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p}</svg>
  );
}

/** Slide frame: eyebrow + title + subtitle on top, visual card + side panel below. */
export function Frame({ color, icon, eyebrow, title, sub, side, sideTitle = "What it does", outcome, outcomeLabel = "Outcome", full, compact, children }) {
  return (
    <div className="frame" style={{ "--c": color }}>
      <motion.div className="fhead" variants={stagger(0.08, 0.02)} initial="hidden" animate="show">
        <motion.span variants={rise} className="eyebrow">{icon && <Icon name={icon} />}{eyebrow}</motion.span>
        <motion.h1 variants={rise} className="title" style={compact ? { fontSize: "clamp(24px, 2.3vw, 32px)" } : undefined}>{title}</motion.h1>
        {sub && <motion.p variants={rise} className="sub" style={compact ? { fontSize: 15.5 } : undefined}>{sub}</motion.p>}
      </motion.div>
      <div className={`fbody ${full ? "full" : ""}`}>
        <motion.div className="card stagecard" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.12 }}>
          {children}
        </motion.div>
        {!full && (
          <motion.div className="card side" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, ease, delay: 0.25 }}>
            {side && (
              <div>
                <h3 style={{ marginBottom: 10 }}>{sideTitle}</h3>
                <ul>{side.map((x, i) => <li key={i}>{x}</li>)}</ul>
              </div>
            )}
            {outcome && (
              <div className="outcome">
                <span>{outcomeLabel}</span>
                <strong>{outcome}</strong>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

/** Animated number that counts up once. */
export function Count({ to, ms = 1100, suffix = "" }) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (reduce) return;
    let raf;
    const t0 = performance.now();
    const f = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      setV(Math.round(to * e));
      if (k < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [to, ms, reduce]);
  return <>{v}{suffix}</>;
}

/** Fades/raises a child in once `show` is true. */
export function Reveal({ show, children, y = 12, className, style }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={false}
      animate={show ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y, filter: "blur(4px)" }}
      transition={{ duration: 0.55, ease }}
    >
      {children}
    </motion.div>
  );
}
