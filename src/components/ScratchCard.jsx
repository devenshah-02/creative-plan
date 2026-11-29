import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Ad from "./Ad.jsx";

/** Interactive mCanvas-style scratch card over the final ad. Calls onEvent(text) for interaction events, onEvent(null) on reset. */
export default function ScratchCard({ onEvent }) {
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
        <button onClick={reset} className="cap" style={{ background: "none", border: 0, textDecoration: "underline", cursor: "pointer", padding: 0, color: "var(--muted)" }}>Reset</button>
      </div>
    </div>
  );
}
