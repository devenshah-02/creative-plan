import React, { useId } from "react";

/*
  Fictional brand: Bombay Bun Co., a Mumbai burger chain, running a match-night combo.
  state: "draft" (has the problems the checks catch), "fixed" (after checks), "final" (after studio edit)
  size:  "mrec" 300x250 | "tall" 320x480 | "strip" 320x50 | "video" 320x180
*/
const SIZES = { mrec: [300, 250], tall: [320, 480], strip: [320, 50], video: [320, 180] };
const F = "Bricolage Grotesque, Figtree, sans-serif";
const MUSTARD = "#F6B73C";
const TOMATO = "#E2483D";
const CHAR = "#1E1A17";

function Burger({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="45" cy="72" rx="46" ry="5" fill="#000" opacity="0.22" />
      <rect x="2" y="54" width="86" height="15" rx="7.5" fill="#D9822B" />
      <rect x="4" y="41" width="82" height="15" rx="7" fill="#5B2E17" />
      <rect x="10" y="44" width="70" height="2" rx="1" fill="#7A4123" opacity="0.8" />
      <path d="M4 40 L86 40 L74 50 L62 42 L48 52 L36 42 L22 50 Z" fill={MUSTARD} />
      <path d="M2 38 Q8 32 14 38 T26 38 T38 38 T50 38 T62 38 T74 38 T88 38 L88 41 L2 41 Z" fill="#4CAF50" />
      <path d="M2 36 Q45 -10 88 36 Z" fill="#E99A3A" />
      <path d="M10 30 Q45 -2 80 30" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
      {[[30, 16], [44, 10], [58, 15], [38, 24], [52, 22], [24, 26], [66, 25]].map(([cx, cy], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx="2.4" ry="1.4" fill="#FFF3D6" transform={`rotate(${(i % 3) * 25 - 20} ${cx} ${cy})`} />
      ))}
    </g>
  );
}

function Fries({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[6, 12, 18, 24, 30, 36].map((fx, i) => (
        <rect key={i} x={fx} y={i % 2 ? 2 : 8} width="5" height="30" rx="2" fill="#FFD25A" stroke="#E0A81E" strokeWidth="0.6" />
      ))}
      <path d="M0 18 L46 18 L40 58 L6 58 Z" fill={TOMATO} />
      <circle cx="23" cy="38" r="8" fill="#FFF3D6" />
      <text x="23" y="41.5" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="8" fill={TOMATO}>BB</text>
    </g>
  );
}

function Background({ w, h, night, uid }) {
  if (!night)
    return (
      <>
        <rect width={w} height={h} fill={`url(#warm-${uid})`} />
        <circle cx={w * 0.74} cy={h * 0.52} r={Math.min(w, h) * 0.4} fill="#fff" opacity="0.35" />
      </>
    );
  const crowd = `M0 ${h} L0 ${h - 26} ` + Array.from({ length: 24 }, (_, i) => {
    const px = (w / 24) * (i + 1);
    return `Q${px - w / 48} ${h - 34 - (i % 3) * 4} ${px} ${h - 26}`;
  }).join(" ") + ` L${w} ${h} Z`;
  return (
    <>
      <rect width={w} height={h} fill={`url(#night-${uid})`} />
      <polygon points={`${w * 0.08},0 ${w * 0.3},0 ${w * 0.62},${h} ${w * 0.18},${h}`} fill="#fff" opacity="0.06" />
      <polygon points={`${w * 0.72},0 ${w * 0.94},0 ${w * 0.86},${h} ${w * 0.44},${h}`} fill="#fff" opacity="0.05" />
      {[0.12, 0.2, 0.8, 0.88].map((px, i) => (
        <circle key={i} cx={w * px} cy={8} r="3" fill="#FFF7D6" opacity="0.9" />
      ))}
      <path d={crowd} fill="#070B19" opacity="0.9" />
    </>
  );
}

export default function Ad({ state = "final", size = "mrec", showZone = false, pins = false, className, style }) {
  const uid = useId().replace(/:/g, "");
  const [w, h] = SIZES[size];
  const draft = state === "draft";
  const night = state === "final";
  const ink = night ? "#FFF6E3" : CHAR;
  const ctaFill = night ? MUSTARD : CHAR;
  const ctaText = night ? CHAR : "#FFF6E3";
  const logoFill = night ? MUSTARD : CHAR;
  const logoText = night ? CHAR : MUSTARD;
  const legal = !draft;
  const badge = night;

  const defs = (
    <defs>
      <linearGradient id={`warm-${uid}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFF6DF" />
        <stop offset="1" stopColor="#FFD27A" />
      </linearGradient>
      <linearGradient id={`night-${uid}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0A1230" />
        <stop offset="0.6" stopColor="#1B2A57" />
        <stop offset="1" stopColor="#2C3F78" />
      </linearGradient>
    </defs>
  );

  const logo = (cx, cy, r = 17) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={logoFill} />
      <text x={cx} y={cy + r * 0.32} textAnchor="middle" fontFamily={F} fontWeight="700" fontSize={r * 0.82} fill={logoText}>BB</text>
    </g>
  );
  const priceBadge = (cx, cy, r) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={TOMATO} />
      <circle cx={cx} cy={cy} r={r - 3} fill="none" stroke="#fff" strokeOpacity="0.5" strokeDasharray="2 3" />
      <text x={cx} y={cy + r * 0.12} textAnchor="middle" fontFamily={F} fontWeight="700" fontSize={r * 0.55} fill="#fff">₹199</text>
      <text x={cx} y={cy + r * 0.52} textAnchor="middle" fontFamily={F} fontWeight="700" fontSize={r * 0.3} fill="#fff" letterSpacing="1">COMBO</text>
    </g>
  );
  const pin = (x, y, n) => (
    <g key={n}>
      <circle cx={x} cy={y} r="10" fill="#EF6B4F" stroke="#fff" strokeWidth="2" />
      <text x={x} y={y + 4} textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="11" fill="#fff">{n}</text>
    </g>
  );
  const head1 = "Match night?";
  const head2 = "Dinner’s sorted.";

  let body;
  if (size === "mrec") {
    body = (
      <>
        <Background w={w} h={h} night={night} uid={uid} />
        <text x="18" y="44" fontFamily={F} fontWeight="700" fontSize="25" fill={ink} letterSpacing="-0.5">
          {draft ? <><tspan fill="#B3261E">Damn,</tspan> match night?</> : head1}
        </text>
        <text x="18" y="73" fontFamily={F} fontWeight="700" fontSize="25" fill={ink} letterSpacing="-0.5">{head2}</text>
        <text x="18" y="98" fontFamily={F} fontWeight="500" fontSize="12" fill={ink} opacity="0.85">Burger, fries and a drink, ₹199.</text>
        <Fries x={150} y={128} s={0.95} />
        <Burger x={176} y={118} s={1.3} />
        {badge && priceBadge(116, 152, 26)}
        <rect x="18" y="188" width="96" height="32" rx="16" fill={ctaFill} />
        <text x="66" y="208.5" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="13" fill={ctaText}>Order now</text>
        {draft ? logo(270, 28, 16) : logo(36, 148, 16)}
        {legal && <text x="18" y="240" fontFamily={F} fontSize="7.5" fill={ink} opacity="0.75">*₹199 combo. Taxes extra. T&amp;Cs apply.</text>}
        {showZone && <rect x="230" y="1" width="69" height="54" rx="4" fill="#EF6B4F" fillOpacity="0.12" stroke="#EF6B4F" strokeWidth="1.5" strokeDasharray="5 4" />}
        {pins && [pin(36, 20, 1), pin(240, 50, 2), pin(150, 238, 3)]}
      </>
    );
  } else if (size === "tall") {
    body = (
      <>
        <Background w={w} h={h} night={night} uid={uid} />
        <text x={w / 2} y="72" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="34" fill={ink} letterSpacing="-0.8">{head1}</text>
        <text x={w / 2} y="110" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="34" fill={ink} letterSpacing="-0.8">{head2}</text>
        <text x={w / 2} y="138" textAnchor="middle" fontFamily={F} fontWeight="500" fontSize="14" fill={ink} opacity="0.85">Burger, fries and a drink, ₹199.</text>
        <Fries x={192} y={240} s={1.15} />
        <Burger x={64} y={196} s={1.75} />
        {badge && priceBadge(250, 194, 34)}
        <rect x={w / 2 - 74} y="388" width="148" height="42" rx="21" fill={ctaFill} />
        <text x={w / 2} y="414.5" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="16" fill={ctaText}>Order now</text>
        {logo(40, 409, 18)}
        {legal && <text x={w / 2} y="462" textAnchor="middle" fontFamily={F} fontSize="9" fill={ink} opacity="0.75">*₹199 combo. Taxes extra. T&amp;Cs apply.</text>}
      </>
    );
  } else if (size === "strip") {
    body = (
      <>
        <rect width={w} height={h} fill={night ? `url(#night-${uid})` : `url(#warm-${uid})`} />
        {logo(24, 25, 14)}
        <text x="45" y="30" fontFamily={F} fontWeight="700" fontSize="11.5" fill={ink}>Match night? Dinner’s sorted.</text>
        <rect x="216" y="14" width="40" height="22" rx="11" fill={TOMATO} />
        <text x="236" y="29" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="10.5" fill="#fff">₹199</text>
        <rect x="262" y="12" width="52" height="26" rx="13" fill={ctaFill} />
        <text x="288" y="29" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="11" fill={ctaText}>Order</text>
      </>
    );
  } else {
    body = (
      <>
        <Background w={w} h={h} night={night} uid={uid} />
        <text x="20" y="52" fontFamily={F} fontWeight="700" fontSize="23" fill={ink} letterSpacing="-0.5">{head1}</text>
        <text x="20" y="80" fontFamily={F} fontWeight="700" fontSize="23" fill={ink} letterSpacing="-0.5">{head2}</text>
        <Burger x={196} y={62} s={1.2} />
        <circle cx="128" cy="118" r="18" fill="#fff" opacity="0.9" />
        <path d="M123 109 L137 118 L123 127 Z" fill={CHAR} />
        <rect x="0" y="174" width={w} height="6" fill="#000" opacity="0.35" />
        <rect x="0" y="174" width={w * 0.38} height="6" fill={MUSTARD} />
        <text x="20" y="164" fontFamily={F} fontSize="10" fill={ink} opacity="0.85">0:06 / 0:15</text>
      </>
    );
  }

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className}
      style={{ display: "block", width: "100%", height: "auto", borderRadius: size === "strip" ? 6 : 10, boxShadow: "0 18px 40px rgba(0,0,0,.35)", ...style }}
      role="img" aria-label="Bombay Bun Co. ad: Match night? Dinner’s sorted.">
      {defs}
      {body}
    </svg>
  );
}
