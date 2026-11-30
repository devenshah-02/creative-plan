import React, { useId } from "react";

/*
  Fictional brand: Bombay Bun Co. (Mumbai burger chain), ₹199 match-night combo.
  The burger stands in for the brand's own product photo, which agents must never alter.

  state: "draft"  – problems the Checker agent catches: profanity, logo in the publisher's corner,
                    no terms line, and the product photo recoloured in the draft.
         "fixed"  – all of those fixed; warm light background, price as text.
         "final"  – after the studio's edit: dark match-night background and a ₹199 badge.
  size:  "mrec" 300x250 | "tall" 320x480 | "strip" 320x50 | "video" 320x180 | "story" 180x320
*/
const SIZES = { mrec: [300, 250], tall: [320, 480], strip: [320, 50], video: [320, 180], story: [180, 320] };
const F = "Bricolage Grotesque, Figtree, sans-serif";

function Burger({ x, y, s, uid, tinted }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} filter={tinted ? `url(#tint-${uid})` : undefined}>
      <ellipse cx="50" cy="83" rx="50" ry="6" fill="#000" opacity="0.28" />
      <path d="M6 64 H94 Q94 80 78 80 H22 Q6 80 6 64 Z" fill={`url(#bunb-${uid})`} />
      <rect x="4" y="50" width="92" height="16" rx="8" fill={`url(#patty-${uid})`} />
      <path d="M14 56 h10 M30 58 h12 M50 55 h10 M66 58 h12" stroke="#2a130a" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
      <path d="M6 48 H94 L88 52 L80 60 L72 52 L58 52 L50 62 L42 52 L28 52 L20 58 L12 52 Z" fill={`url(#cheese-${uid})`} />
      <rect x="10" y="42" width="38" height="7" rx="3.5" fill="#D8412F" />
      <rect x="52" y="42" width="38" height="7" rx="3.5" fill="#C9382A" />
      <path d="M2 42 Q8 35 14 41 Q20 35 26 41 Q32 35 38 41 Q44 35 50 41 Q56 35 62 41 Q68 35 74 41 Q80 35 86 41 Q92 35 98 42 L98 45 L2 45 Z" fill={`url(#lettuce-${uid})`} />
      <path d="M4 40 Q4 6 50 4 Q96 6 96 40 Z" fill={`url(#bunt-${uid})`} />
      <ellipse cx="34" cy="16" rx="18" ry="6" fill="#fff" opacity="0.28" />
      {[[28, 22], [42, 14], [56, 12], [70, 18], [36, 30], [52, 26], [66, 30], [80, 28], [22, 32]].map(([cx, cy], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="2.3" ry="1.3" fill="#FFF1D6" transform={`rotate(${(i % 3) * 30 - 30} ${cx} ${cy})`} />
      ))}
    </g>
  );
}

function Defs({ uid }) {
  return (
    <defs>
      <radialGradient id={`light-${uid}`} cx="0.75" cy="0.55" r="0.9">
        <stop offset="0" stopColor="#FFF8EE" />
        <stop offset="1" stopColor="#EAD7BE" />
      </radialGradient>
      <radialGradient id={`night-${uid}`} cx="0.72" cy="0.6" r="0.95">
        <stop offset="0" stopColor="#4A2A1A" />
        <stop offset="0.55" stopColor="#1E1412" />
        <stop offset="1" stopColor="#0E0B0B" />
      </radialGradient>
      <linearGradient id={`bunt-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F5B467" /><stop offset="1" stopColor="#C46F2B" /></linearGradient>
      <linearGradient id={`bunb-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D98B42" /><stop offset="1" stopColor="#A85E22" /></linearGradient>
      <linearGradient id={`patty-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E3B1F" /><stop offset="1" stopColor="#3A1D0F" /></linearGradient>
      <linearGradient id={`cheese-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFCB4D" /><stop offset="1" stopColor="#F0A61E" /></linearGradient>
      <linearGradient id={`lettuce-${uid}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8BCB5A" /><stop offset="1" stopColor="#3F8F2F" /></linearGradient>
      <filter id={`tint-${uid}`}><feColorMatrix type="hueRotate" values="-40" /><feColorMatrix type="saturate" values="1.5" /></filter>
      <filter id={`blur-${uid}`}><feGaussianBlur stdDeviation="6" /></filter>
    </defs>
  );
}

export default function Ad({ state = "final", size = "mrec", showZone = false, copy = {}, className, style }) {
  const uid = useId().replace(/:/g, "");
  const [w, h] = SIZES[size];
  const draft = state === "draft";
  const night = copy.light ? false : state === "final";
  const hi = copy.lang === "hi";
  const FT = hi ? `"Noto Sans Devanagari", ${F}` : F;
  const LEGAL = copy.legal ?? "*₹199 combo. Taxes extra. T&Cs apply.";
  const K = copy.kicker ?? "Match night?";
  const H = copy.headline ?? "Dinner’s sorted.";
  const SUB = copy.sub ?? null;
  const CTA = copy.cta ?? "Order now";
  const PRICE = copy.price ?? "₹199";
  const PLABEL = copy.priceLabel ?? "COMBO";
  const showBadge = copy.badge ?? night;
  const ink = night ? "#F7EBDD" : "#2A1A12";
  const accent = night ? "#F2B04A" : "#B8432C";
  const bg = night ? `url(#night-${uid})` : `url(#light-${uid})`;

  const mono = (cx, cy, r) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={night ? "#F2B04A" : "#2A1A12"} />
      <text x={cx} y={cy + r * 0.34} textAnchor="middle" fontFamily={FT} fontWeight="700" fontSize={r * 0.85} fill={night ? "#1E1412" : "#F6E7D3"}>BB</text>
    </g>
  );
  const lockup = (x, y, r = 12) => (
    <g>
      {mono(x + r, y, r)}
      <text x={x + r * 2 + 7} y={y + 3} fontFamily={FT} fontWeight="700" fontSize="8.5" letterSpacing="1.6" fill={ink}>BOMBAY BUN CO.</text>
    </g>
  );
  const bokeh = night && (
    <g filter={`url(#blur-${uid})`} opacity="0.55">
      {[[0.12, 0.08, 10], [0.3, 0.04, 7], [0.55, 0.1, 9], [0.82, 0.05, 11], [0.95, 0.16, 7]].map(([px, py, r], i) => (
        <circle key={i} cx={w * px} cy={h * py} r={r} fill="#FFE2A8" />
      ))}
    </g>
  );
  const cta = (x, y, cw, ch, fs) => (
    <g>
      <rect x={x} y={y} width={cw} height={ch} rx={ch / 2} fill={night ? "#F2B04A" : "#2A1A12"} />
      <text x={x + cw / 2} y={y + ch / 2 + fs * 0.36} textAnchor="middle" fontFamily={FT} fontWeight="700" fontSize={fs} fill={night ? "#1E1412" : "#F6E7D3"}>{CTA}</text>
    </g>
  );
  const badge = (cx, cy, r) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#F2B04A" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={r - 4} fill="#F2B04A" />
      <text x={cx} y={cy + r * 0.08} textAnchor="middle" fontFamily={FT} fontWeight="700" fontSize={r * (PRICE.length > 4 ? 0.46 : 0.56)} fill="#1E1412">{PRICE}</text>
      <text x={cx} y={cy + r * 0.48} textAnchor="middle" fontFamily={FT} fontWeight="700" fontSize={r * 0.26} letterSpacing="1.2" fill="#1E1412">{PLABEL}</text>
    </g>
  );

  let body;
  if (size === "mrec") {
    body = (
      <>
        <rect width={w} height={h} fill={bg} />
        {bokeh}
        {draft ? mono(270, 30, 14) : lockup(16, 30)}
        <text x="18" y="76" fontFamily={FT} fontWeight="500" fontSize="16" fill={ink} opacity="0.8">
          {draft ? <><tspan fill="#C0261A" fontWeight="700">Damn,</tspan> match night?</> : K}
        </text>
        <text x="18" y="104" fontFamily={FT} fontWeight="700" fontSize={H.length > 17 ? 22 : 27} letterSpacing="-0.6" fill={ink}>{H}</text>
        <text x="18" y="126" fontFamily={FT} fontWeight="500" fontSize="11.5" fill={ink} opacity="0.75">{SUB ?? `Burger, fries and a drink${showBadge ? "" : ", ₹199"}.`}</text>
        <Burger x={150} y={110} s={1.42} uid={uid} tinted={draft} />
        {showBadge && badge(110, 160, 25)}
        {cta(18, 190, hi ? 108 : 100, 30, hi ? 11.5 : 12.5)}
        {!draft && <text x="18" y="241" fontFamily={FT} fontSize="7.5" fill={ink} opacity="0.6">{LEGAL}</text>}
        {showZone && <rect x="230" y="1" width="69" height="54" rx="4" fill="#EF6B4F" fillOpacity="0.12" stroke="#EF6B4F" strokeWidth="1.5" strokeDasharray="5 4" />}
      </>
    );
  } else if (size === "tall") {
    body = (
      <>
        <rect width={w} height={h} fill={bg} />
        {bokeh}
        {lockup(w / 2 - 62, 36, 13)}
        <text x={w / 2} y="96" textAnchor="middle" fontFamily={FT} fontWeight="500" fontSize="19" fill={ink} opacity="0.8">{K}</text>
        <text x={w / 2} y="134" textAnchor="middle" fontFamily={FT} fontWeight="700" fontSize={H.length > 17 ? 28 : 36} letterSpacing="-0.8" fill={ink}>{H}</text>
        <text x={w / 2} y="160" textAnchor="middle" fontFamily={FT} fontWeight="500" fontSize="13" fill={ink} opacity="0.75">{SUB ?? `Burger, fries and a drink${showBadge ? "" : ", ₹199"}.`}</text>
        <Burger x={50} y={200} s={2.2} uid={uid} tinted={draft} />
        {showBadge && badge(62, 196, 30)}
        {cta(w / 2 - 74, 404, 148, 40, 15)}
        {!draft && <text x={w / 2} y="466" textAnchor="middle" fontFamily={FT} fontSize="9" fill={ink} opacity="0.6">{LEGAL}</text>}
      </>
    );
  } else if (size === "story") {
    body = (
      <>
        <rect width={w} height={h} fill={bg} />
        {bokeh}
        {lockup(24, 58, 10)}
        <text x={w / 2} y="104" textAnchor="middle" fontFamily={FT} fontWeight="500" fontSize="12" fill={ink} opacity="0.8">{K}</text>
        <text x={w / 2} y="128" textAnchor="middle" fontFamily={FT} fontWeight="700" fontSize={H.length > 17 ? 15 : 20} letterSpacing="-0.4" fill={ink}>{H}</text>
        <Burger x={30} y={140} s={1.2} uid={uid} />
        {showBadge && badge(146, 160, 18)}
        {cta(w / 2 - 50, 262, 100, 28, 11)}
      </>
    );
  } else if (size === "strip") {
    body = (
      <>
        <rect width={w} height={h} fill={bg} />
        {mono(22, 25, 13)}
        <text x="42" y="30" fontFamily={FT} fontWeight="700" fontSize="12.5" fill={ink}>{H}</text>
        <text x="146" y="30" fontFamily={FT} fontWeight="600" fontSize="11" fill={accent}>{PRICE} {hi ? "कॉम्बो" : "combo"}</text>
        {cta(236, 11, 76, 28, 11)}
      </>
    );
  } else {
    body = (
      <>
        <rect width={w} height={h} fill={bg} />
        {bokeh}
        {lockup(18, 26, 10)}
        <text x="20" y="72" fontFamily={FT} fontWeight="500" fontSize="14" fill={ink} opacity="0.8">{K}</text>
        <text x="20" y="98" fontFamily={FT} fontWeight="700" fontSize="23" letterSpacing="-0.5" fill={ink}>{H}</text>
        <Burger x={196} y={58} s={1.15} uid={uid} />
        <circle cx="66" cy="132" r="15" fill="#fff" opacity="0.92" />
        <path d="M62 124 L74 132 L62 140 Z" fill="#1E1412" />
        <rect x="0" y="174" width={w} height="6" fill="#000" opacity="0.35" />
        <rect x="0" y="174" width={w * 0.38} height="6" fill="#F2B04A" />
      </>
    );
  }

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className}
      style={{ display: "block", width: "100%", height: "auto", borderRadius: size === "strip" ? 6 : 10, boxShadow: "0 18px 40px rgba(20,22,31,.18)", ...style }}
      role="img" aria-label={`Bombay Bun Co. ad: ${K} ${H}`}>
      <Defs uid={uid} />
      {body}
    </svg>
  );
}
