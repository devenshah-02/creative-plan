import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SLIDES } from "./slides/index.jsx";
import { ease } from "./components/ui.jsx";

const fromHash = () => {
  const id = window.location.hash.replace("#", "");
  const i = SLIDES.findIndex((s) => s.id === id);
  return i >= 0 ? i : 0;
};

const MAIN = SLIDES.filter((s) => !s.backup).length;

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
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go((c) => (c === MAIN - 1 ? c : c + 1)); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go((c) => c - 1); }
      if (e.key === "Home") go(0);
      if (e.key === "End") go(SLIDES.length - 1);
      if (e.key.toLowerCase() === "n") setNotes((v) => !v);
      if (e.key.toLowerCase() === "b") go((c) => (c >= MAIN ? MAIN - 1 : MAIN));
      if (e.key.toLowerCase() === "r") setReplay((v) => v + 1);
      if (e.key.toLowerCase() === "f") {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
        else document.exitFullscreen?.();
      }
    };
    const onHash = () => setI(fromHash());
    window.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onHash);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("hashchange", onHash); };
  }, [go]);

  const S = SLIDES[i];
  const Current = S.C;

  return (
    <>
      <div className="field" aria-hidden="true">
        <div className="blob a" /><div className="blob b" /><div className="blob c" />
        <div className="grain" />
      </div>

      <div className="shell">
        <header className="topbar">
          <div className="mark"><i />Creative Platform</div>
          <div className="glass pill counter" aria-live="polite">
            {i < MAIN ? `${String(i + 1).padStart(2, "0")} / ${String(MAIN).padStart(2, "0")}` : `Backup ${i - MAIN + 1} / ${SLIDES.length - MAIN}`}
          </div>
        </header>

        <main className="stagearea">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${S.id}-${replay}`}
              style={{ width: "100%", height: "100%", display: "flex", justifyContent: "center" }}
              initial={{ opacity: 0, scale: 0.985, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.01, filter: "blur(8px)" }}
              transition={{ duration: 0.45, ease }}
            >
              <Current />
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="bottombar">
          <button className="glass pill navbtn" onClick={() => go(i - 1)} disabled={i === 0}>Back</button>
          <nav className="glass pill dots" aria-label="Slides">
            {SLIDES.map((s, k) => (
              <React.Fragment key={s.id}>
                {k === MAIN && <span className="dotsep" aria-hidden="true" />}
                <button className={`dot ${s.backup ? "bk" : ""} ${k === i ? "on" : k < i && !s.backup ? "past" : ""}`} onClick={() => go(k)}
                  aria-label={`${s.backup ? "Backup" : "Slide"}: ${s.label}`} aria-current={k === i ? "step" : undefined} title={s.label} />
              </React.Fragment>
            ))}
          </nav>
          <button className="glass pill navbtn primary" onClick={() => go(i + 1)} disabled={i === MAIN - 1 || i === SLIDES.length - 1}>Next</button>
          <button className="glass pill navbtn" onClick={() => setNotes((v) => !v)} aria-pressed={notes}>Notes</button>
          <span className="hint">← → move · N notes · B backup · F full screen</span>
        </footer>
      </div>

      <AnimatePresence>
        {notes && (
          <motion.aside className="glass notes" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.3, ease }}>
            <h4>Speaker notes: {S.label}</h4>
            {S.notes.map((n) => <p key={n}>{n}</p>)}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
