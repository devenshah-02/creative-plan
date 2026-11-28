import React, { useId } from "react";

/*
  A fictional brand, Kesari Cold Brew, drawn as SVG so it stays crisp at any size.
  state: "draft" (has the problems the checks catch), "fixed" (after checks), "final" (after studio edit)
  size:  "mrec" 300x250 | "tall" 320x480 | "strip" 320x50 | "video" 320x180
*/
const SIZES = { mrec: [300, 250], tall: [320, 480], strip: [320, 50], video: [320, 180] };
const F = "Bricolage Grotesque, Figtree, sans-serif";

function Bottle({ x, y, s, uid }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="30" cy="124" rx="34" ry="5" fill="#000" opacity="0.18" />
      <rect x="19" y="0" width="22" height="13" rx="3" fill="#F4A62A" />
      <rect x="21" y="12" width="18" height="15" fill="#2A140A" />
      <rect x="6" y="25" width="48" height="98" rx="13" fill={`url(#coffee-${uid})`} />
      <rect x="11" y="32" width="5" height="82" rx="2.5" fill="#fff" opacity="0.22" />
      <rect x="8" y="56" width="44" height="38" rx="5" fill="#FFF3E2" />
      <circle cx="30" cy="66" r="5.5" fill="#F4A62A" />
      <text x="30" y="83" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="7.5" fill="#6B2A0F">KESARI</text>
      <text x="30" y="90.5" textAnchor="middle" fontFamily={F} fontWeight="600" fontSize="5" fill="#6B2A0F" letterSpacing="0.6">COLD BREW</text>
      {[[14, 102], [40, 44], [44, 108], [18, 46]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.4" fill="#fff" opacity="0.35" />
      ))}
    </g>
  );
}

function Ice({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity="0.85">
      <rect x="0" y="6" width="18" height="18" rx="4" transform="rotate(-14 9 15)" fill="#E6F4FF" fillOpacity="0.55" stroke="#fff" strokeOpacity="0.7" />
      <rect x="20" y="10" width="14" height="14" rx="3.5" transform="rotate(12 27 17)" fill="#E6F4FF" fillOpacity="0.45" stroke="#fff" strokeOpacity="0.6" />
    </g>
  );
}

function Background({ w, h, dusk, uid }) {
  if (!dusk)
    return (
      <>
        <rect width={w} height={h} fill={`url(#cream-${uid})`} />
        <circle cx={w * 0.78} cy={h * 0.36} r={Math.min(w, h) * 0.38} fill="#F4A62A" opacity="0.22" />
      </>
    );
  const base = h;
  const sky = `M0 ${base} L0 ${base - 34} L${w * 0.06} ${base - 34} L${w * 0.06} ${base - 52} L${w * 0.13} ${base - 52} L${w * 0.13} ${base - 40} L${w * 0.2} ${base - 40} L${w * 0.2} ${base - 70} L${w * 0.24} ${base - 76} L${w * 0.28} ${base - 70} L${w * 0.28} ${base - 44} L${w * 0.38} ${base - 44} L${w * 0.38} ${base - 58} L${w * 0.46} ${base - 58} L${w * 0.46} ${base - 36} L${w * 0.56} ${base - 36} L${w * 0.56} ${base - 64} L${w * 0.62} ${base - 64} L${w * 0.62} ${base - 46} L${w * 0.72} ${base - 46} L${w * 0.72} ${base - 30} L${w * 0.82} ${base - 30} L${w * 0.82} ${base - 54} L${w * 0.9} ${base - 54} L${w * 0.9} ${base - 38} L${w} ${base - 38} L${w} ${base} Z`;
  return (
    <>
      <rect width={w} height={h} fill={`url(#dusk-${uid})`} />
      <circle cx={w * 0.7} cy={h * 0.72} r={Math.min(w, h) * 0.22} fill="#FFB86B" opacity="0.35" />
      <path d={sky} fill="#121729" opacity="0.92" />
    </>
  );
}

export default function Ad({ state = "final", size = "mrec", showZone = false, pins = false, className, style }) {
  const uid = useId().replace(/:/g, "");
  const [w, h] = SIZES[size];
  const draft = state === "draft";
  const dusk = state === "final";
  const ink = dusk ? "#FFF3E2" : "#5A1F0B";
  const ctaFill = dusk ? "#F4A62A" : "#5A1F0B";
  const ctaText = dusk ? "#2A1206" : "#FFF3E2";
  const logoFill = dusk ? "#F4A62A" : "#5A1F0B";
  const logoText = dusk ? "#2A1206" : "#FFF3E2";
  const legal = !draft;
  const badge = dusk;

  const defs = (
    <defs>
      <linearGradient id={`cream-${uid}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFF5E8" />
        <stop offset="1" stopColor="#FFD6A0" />
      </linearGradient>
      <linearGradient id={`dusk-${uid}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#151C38" />
        <stop offset="0.55" stopColor="#3D3163" />
        <stop offset="1" stopColor="#E8905A" />
      </linearGradient>
      <linearGradient id={`coffee-${uid}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#6A3517" />
        <stop offset="1" stopColor="#1E0E07" />
      </linearGradient>
    </defs>
  );

  const logo = (cx, cy, r = 17) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={logoFill} />
      <text x={cx} y={cy + r * 0.36} textAnchor="middle" fontFamily={F} fontWeight="700" fontSize={r * 0.95} fill={logoText}>K</text>
    </g>
  );
  const pin = (x, y, n) => (
    <g key={n}>
      <circle cx={x} cy={y} r="10" fill="#EF6B4F" stroke="#fff" strokeWidth="2" />
      <text x={x} y={y + 4} textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="11" fill="#fff">{n}</text>
    </g>
  );

  let body = null;
  if (size === "mrec") {
    body = (
      <>
        <Background w={w} h={h} dusk={dusk} uid={uid} />
        <text x="18" y="46" fontFamily={F} fontWeight="700" fontSize="27" fill={ink} letterSpacing="-0.5">
          {draft ? <><tspan fill="#B3261E">Damn,</tspan> your 4pm</> : "Your 4pm,"}
        </text>
        <text x="18" y="76" fontFamily={F} fontWeight="700" fontSize="27" fill={ink} letterSpacing="-0.5">{draft ? "is sorted." : "sorted."}</text>
        <text x="18" y="102" fontFamily={F} fontWeight="500" fontSize="12.5" fill={ink} opacity="0.85">20% off your first order.</text>
        <Bottle x={196} y={74} s={1.2} uid={uid} />
        <Ice x={176} y={200} s={0.9} />
        {badge && (
          <g>
            <circle cx="148" cy="150" r="27" fill="#D2452F" />
            <text x="148" y="150" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="15" fill="#fff">20%</text>
            <text x="148" y="163" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="9" fill="#fff" letterSpacing="1">OFF</text>
          </g>
        )}
        <rect x="18" y="190" width="96" height="32" rx="16" fill={ctaFill} />
        <text x="66" y="210.5" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="13" fill={ctaText}>Order now</text>
        {draft ? logo(270, 28, 16) : logo(36, 150, 16)}
        {legal && <text x="18" y="241" fontFamily={F} fontSize="7.5" fill={ink} opacity="0.75">*First order only. T&amp;Cs apply.</text>}
        {showZone && <rect x="230" y="1" width="69" height="54" rx="4" fill="#EF6B4F" fillOpacity="0.12" stroke="#EF6B4F" strokeWidth="1.5" strokeDasharray="5 4" />}
        {pins && [pin(36, 22, 1), pin(240, 50, 2), pin(150, 238, 3)]}
      </>
    );
  } else if (size === "tall") {
    body = (
      <>
        <Background w={w} h={h} dusk={dusk} uid={uid} />
        <text x={w / 2} y="74" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="36" fill={ink} letterSpacing="-0.8">Your 4pm,</text>
        <text x={w / 2} y="114" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="36" fill={ink} letterSpacing="-0.8">sorted.</text>
        <text x={w / 2} y="142" textAnchor="middle" fontFamily={F} fontWeight="500" fontSize="14" fill={ink} opacity="0.85">20% off your first order.</text>
        <Bottle x={112} y={168} s={1.6} uid={uid} />
        <Ice x={96} y={330} s={1.2} />
        {badge && (
          <g>
            <circle cx="248" cy="222" r="34" fill="#D2452F" />
            <text x="248" y="223" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="19" fill="#fff">20%</text>
            <text x="248" y="240" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="11" fill="#fff" letterSpacing="1">OFF</text>
          </g>
        )}
        <rect x={w / 2 - 74} y="392" width="148" height="42" rx="21" fill={ctaFill} />
        <text x={w / 2} y="418.5" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="16" fill={ctaText}>Order now</text>
        {logo(40, 412, 18)}
        {legal && <text x={w / 2} y="464" textAnchor="middle" fontFamily={F} fontSize="9" fill={ink} opacity="0.75">*First order only. T&amp;Cs apply.</text>}
      </>
    );
  } else if (size === "strip") {
    body = (
      <>
        <rect width={w} height={h} fill={dusk ? `url(#dusk-${uid})` : `url(#cream-${uid})`} />
        {logo(24, 25, 14)}
        <text x="46" y="30.5" fontFamily={F} fontWeight="700" fontSize="15" fill={ink}>Your 4pm, sorted.</text>
        <rect x="174" y="15" width="56" height="20" rx="10" fill="#D2452F" />
        <text x="202" y="29" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="10.5" fill="#fff">20% off</text>
        <rect x="238" y="12" width="74" height="26" rx="13" fill={ctaFill} />
        <text x="275" y="29" textAnchor="middle" fontFamily={F} fontWeight="700" fontSize="11.5" fill={ctaText}>Order now</text>
      </>
    );
  } else {
    body = (
      <>
        <Background w={w} h={h} dusk={dusk} uid={uid} />
        <text x="20" y="54" fontFamily={F} fontWeight="700" fontSize="24" fill={ink} letterSpacing="-0.5">Your 4pm,</text>
        <text x="20" y="82" fontFamily={F} fontWeight="700" fontSize="24" fill={ink} letterSpacing="-0.5">sorted.</text>
        <Bottle x={222} y={22} s={1.05} uid={uid} />
        <circle cx="140" cy="100" r="20" fill="#fff" opacity="0.9" />
        <path d="M134 90 L150 100 L134 110 Z" fill="#1E0E07" />
        <rect x="0" y="174" width={w} height="6" fill="#000" opacity="0.35" />
        <rect x="0" y="174" width={w * 0.38} height="6" fill="#F4A62A" />
        <text x="20" y="164" fontFamily={F} fontSize="10" fill={ink} opacity="0.85">0:06 / 0:15</text>
      </>
    );
  }

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} style={{ display: "block", width: "100%", height: "auto", borderRadius: size === "strip" ? 6 : 10, boxShadow: "0 18px 40px rgba(0,0,0,.35)", ...style }} role="img" aria-label="Kesari Cold Brew ad: Your 4pm, sorted.">
      {defs}
      {body}
    </svg>
  );
}
