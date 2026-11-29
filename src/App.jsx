import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SLIDES } from "./slides/story.jsx";
import { ease } from "./components/ui.jsx";

const MAIN = SLIDES.filter((s) => !s.backup).length;

const fromHash = () => {
  const id = window.location.hash.replace("#", "");
  const i = SLIDES.findIndex((s) => s.id === id);
  return i >= 0 ? i : 0;
};

export default function App() {
  const [i, setI] = useState(fromHash);
  const [replay, setReplay] = useState(0);
  const [notes, setNotes] = useState(false);

  const go = useCallback((n) => {
    setI((cur) => {
      const next = Math.max(0, Math.min(SLIDES.length - 1, typeof n === "function" ? n(cur) : n));
      if (next !== cur) window.history.replaceState(null, "", `#${SLIDES[next].id}`);
      return next;
    });
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (["ArrowRight", "PageDown"].includes(e.key)) { e.preventDefault(); go((c) => (c === MAIN - 1 ? c : c + 1)); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go((c) => c - 1); }
      if (e.key === "Home") go(0);
      if (e.key === "End") go(MAIN - 1);
      const k = e.key.toLowerCase();
      if (k === "n") setNotes((v) => !v);
      if (k === "r") setReplay((v) => v + 1);
      if (k === "b") go((c) => (c >= MAIN ? MAIN - 1 : MAIN));
      if (k === "f") {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
        else document.exitFullscreen?.();
      }
    };
    const onHash = () => setI(fromHash());
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("hashchange", onHash); };
  }, [go]);

  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1440, window.innerHeight / 900));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const S = SLIDES[i];
  const Current = S.C;

  return (
    <>
      <div className="viewport">
      <div className="deck" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
      <div className="canvasbg" aria-hidden="true" />
      <div className="shell">
        <header className="topbar">
          <div className="mark"><i />Creative Platform</div>
          <div className="counter" aria-live="polite">
            {i < MAIN ? `${i + 1} / ${MAIN}` : `Backup ${i - MAIN + 1} / ${SLIDES.length - MAIN}`}
          </div>
        </header>

        <main className="stagearea">
          <AnimatePresence mode="wait">
            <motion.div key={`${S.id}-${replay}`} style={{ width: "100%", height: "100%", display: "flex", justifyContent: "center" }}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease }}>
              <Current go={go} />
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="bottombar">
          <button className="navbtn" onClick={() => go(i - 1)} disabled={i === 0}>Back</button>
          <nav className="steps" aria-label="Slides">
            {SLIDES.slice(0, MAIN).map((s, k) => (
              <button key={s.id} className={`step ${k === i ? "on" : k < i ? "past" : ""}`}
                onClick={() => go(k)} aria-current={k === i ? "step" : undefined}>{s.label}</button>
            ))}
            <span className="sep" aria-hidden="true" />
            {i < MAIN ? (
              <button className="step bk" onClick={() => go(MAIN)}>Backup</button>
            ) : SLIDES.slice(MAIN).map((s, j) => (
              <button key={s.id} className={`step bk ${MAIN + j === i ? "on" : ""}`}
                onClick={() => go(MAIN + j)} aria-current={MAIN + j === i ? "step" : undefined}>{s.label}</button>
            ))}
          </nav>
          <button className="navbtn primary" onClick={() => go(i + 1)} disabled={i === MAIN - 1 || i === SLIDES.length - 1}>Next</button>
          <button className="navbtn" onClick={() => setNotes((v) => !v)} aria-pressed={notes}>Notes</button>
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
    </>
  );
}
