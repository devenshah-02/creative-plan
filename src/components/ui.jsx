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

export function Glass({ as = "div", className = "", children, ...rest }) {
  const C = motion[as];
  return (
    <C className={`glass ${className}`} {...rest}>
      {children}
    </C>
  );
}

/** Text column + visual panel. Every slide leads with its outcome. */
export function Slide({ agent, color, title, points, outcome, children }) {
  return (
    <div className="slide" style={{ "--c": color }}>
      <motion.div className="copy" variants={stagger(0.09, 0.05)} initial="hidden" animate="show">
        <motion.div variants={rise}>
          <span className="glass pill chip"><i />{agent}</span>
        </motion.div>
        <motion.h1 className="head" variants={rise}>{title}</motion.h1>
        <motion.ul className="points" variants={stagger(0.08, 0)}>
          {points.map((p, i) => (
            <motion.li key={i} variants={rise}>{p}</motion.li>
          ))}
        </motion.ul>
        {outcome && (
          <motion.div variants={rise} className="glass thin outcome">
            <span>Outcome</span>
            <strong>{outcome}</strong>
          </motion.div>
        )}
      </motion.div>
      <motion.div
        className="glass visual"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease, delay: 0.15 }}
      >
        {children}
      </motion.div>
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
