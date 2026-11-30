import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SLIDES } from "./slides/story.jsx";
import { WALK, WalkNav } from "./slides/walkthrough.jsx";
import { ease } from "./components/ui.jsx";

/* Two tracks: the story (with backup slides) and the product walkthrough. */
const TRACKS = { story: SLIDES, walk: WALK };
const MAIN = SLIDES.filter((s) => !s.backup).length;

const fromHash = () => {
  const id = window.location.hash.replace("#", "");
  const w = WALK.findIndex((s) => s.id === id);
  if (w >= 0) return { mode: "walk", i: w };
  const i = SLIDES.findIndex((s) => s.id === id);
  return { mode: "story", i: i >= 0 ? i : 0 };
};

/* Desktop: a fixed 1440×900 canvas scaled to fit. Mobile: natural, scrollable layout. */
const useLayout = () => {
  const calc = () => ({ mobile: window.innerWidth < 1000, scale: Math.min(window.innerWidth / 1440, window.innerHeight / 900) });
  const [v, setV] = useState(calc);
  useEffect(() => {
    const on = () => setV(calc());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return v;
};

export default function App() {
  const [pos, setPos] = useState(fromHash);
  const [replay, setReplay] = useState(0);
  const [notes, setNotes] = useState(false);
  const { mobile, scale } = useLayout();
  const list = TRACKS[pos.mode];
  const inBackup = pos.mode === "story" && pos.i >= MAIN;
  const last = pos.mode === "story" ? (inBackup ? SLIDES.length - 1 : MAIN - 1) : WALK.length - 1;

  const go = useCallback((n, mode) => {
    setPos((cur) => {
      const m = mode || cur.mode;
      const L = TRACKS[m];
      const raw = typeof n === "function" ? n(cur.i) : n;
      const next = Math.max(0, Math.min(L.length - 1, raw));
      window.history.replaceState(null, "", `#${L[next].id}`);
      return { mode: m, i: next };
    });
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (["ArrowRight", "PageDown"].includes(e.key)) { e.preventDefault(); go((c) => Math.min(c + 1, last)); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go((c) => c - 1); }
      if (e.key === "Home") go(0);
      const k = e.key.toLowerCase();
      if (k === "n") setNotes((v) => !v);
      if (k === "r") setReplay((v) => v + 1);
      if (k === "w") go(0, pos.mode === "walk" ? "story" : "walk");
      if (k === "b" && pos.mode === "story") go((c) => (c >= MAIN ? MAIN - 1 : MAIN));
      if (k === "f") {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
        else document.exitFullscreen?.();
      }
    };
    const onHash = () => setPos(fromHash());
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("hashchange", onHash); };
  }, [go, last, pos.mode]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "auto" : "hidden";
  }, [mobile]);

  // keep the current step visible in the step bar
  useEffect(() => {
    document.querySelector(".steps .step.on")?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
  }, [pos]);

  const S = list[pos.i];
  const Current = S.C;
  const mainList = pos.mode === "story" ? SLIDES.slice(0, MAIN) : WALK;
  const walkMode = pos.mode === "walk";

  return (
    <div className={mobile ? "mobile" : ""}>
      <div className="aurora" aria-hidden="true"><i className="orb o1" /><i className="orb o2" /><i className="orb o3" /><i className="orb o4" /><i className="sheen" /><i className="grain" /></div>
      <div className="viewport">
        <div className="deck" style={mobile ? undefined : { transform: `translate(-50%, -50%) scale(${scale})` }}>
          <div className="shell">
            <header className="topbar">
              <div className="mark"><i />Creative Platform</div>
              <div className="switch2" role="tablist" aria-label="Choose a view">
                <span className="knob" style={{ transform: walkMode ? "translateX(100%)" : "translateX(0)" }} />
                <button role="tab" aria-selected={!walkMode} className={!walkMode ? "on" : ""} onClick={() => go(0, "story")}>The story</button>
                <button role="tab" aria-selected={walkMode} className={walkMode ? "on" : ""} onClick={() => go(0, "walk")}>Product walkthrough</button>
              </div>
              <div className="counter hide-m" aria-live="polite">
                {inBackup ? `Backup ${pos.i - MAIN + 1}/${SLIDES.length - MAIN}` : `${pos.i + 1} / ${mainList.length}`}
              </div>
            </header>

            <main className="stagearea">
              <AnimatePresence mode="wait">
                <motion.div key={`${pos.mode}-${S.id}-${replay}`} style={{ width: "100%", height: mobile ? "auto" : "100%", display: "flex", justifyContent: "center" }}
                  initial={{ opacity: 0, y: 12, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8, filter: "blur(6px)" }} transition={{ duration: 0.4, ease }}>
                  <WalkNav.Provider value={(n) => go(n, "walk")}><Current go={(n) => go(n, "story")} walk={() => go(0, "walk")} /></WalkNav.Provider>
                </motion.div>
              </AnimatePresence>
            </main>

            <footer className="bottombar">
              <button className="navbtn" onClick={() => go(pos.i - 1)} disabled={pos.i === 0}>Back</button>
              <span className="mobilepos">{S.label} · {inBackup ? `backup ${pos.i - MAIN + 1}` : `${pos.i + 1}/${mainList.length}`}</span>
              <nav className="steps" aria-label="Slides">
                {mainList.map((s, k) => (
                  <button key={s.id} className={`step ${k === pos.i ? "on" : k < pos.i ? "past" : ""}`}
                    onClick={() => go(k)} aria-current={k === pos.i ? "step" : undefined}>{s.label}</button>
                ))}
                {pos.mode === "story" && <span className="sep" aria-hidden="true" />}
                {pos.mode === "story" && (!inBackup ? (
                  <button className="step" onClick={() => go(MAIN)}>Backup</button>
                ) : SLIDES.slice(MAIN).map((s, j) => (
                  <button key={s.id} className={`step ${MAIN + j === pos.i ? "on" : ""}`} onClick={() => go(MAIN + j)}>{s.label}</button>
                )))}
              </nav>
              <button className="navbtn primary" onClick={() => go(pos.i + 1)} disabled={pos.i >= last}>Next</button>
              <button className="navbtn hide-m" onClick={() => setNotes((v) => !v)} aria-pressed={notes}>Notes</button>
            </footer>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {notes && (
          <motion.aside className="card notes" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.25, ease }}>
            <h4>Speaker notes: {S.label}</h4>
            {S.notes.map((n) => <p key={n}>{n}</p>)}
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
