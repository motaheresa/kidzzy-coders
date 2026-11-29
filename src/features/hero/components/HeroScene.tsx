import { hatBlock, stackBlock } from "../lib/blocks";

/*
 * The hero illustration: code blocks snap together, a cursor clicks the green flag,
 * the laptop screen turns on and a small game runs, driven by the blocks.
 * Pure SVG (no images) so it is crisp at any size and costs no network request.
 * Every animated part has a class the GSAP timeline in Hero.tsx targets.
 */

const BLOCK_X = 18;
const BLOCK_W = 196;

const blocks = [
  { cls: "blk-hat", y: 92, h: 50, fill: "#ecca13", stroke: "#c9a700", text: "لما العلم يتضغط", ink: "#1f1236", hat: true },
  { cls: "blk-loop", y: 142, h: 44, fill: "#ff9f1c", stroke: "#d97f00", text: "كرر على طول", ink: "#fff" },
  { cls: "blk-jump", y: 186, h: 44, fill: "#7828e7", stroke: "#4e0092", text: "اقفز لفوق 60", ink: "#fff" },
  { cls: "blk-score", y: 230, h: 44, fill: "#a830a8", stroke: "#7a1f7a", text: "زود النقط 1", ink: "#fff" },
];

export function HeroScene() {
  return (
    <svg className="hero-scene" viewBox="0 0 600 560" role="img" aria-labelledby="hero-scene-title" focusable="false">
      <title id="hero-scene-title">طفل بيبرمج لعبة ببلوكات Scratch وهي شغالة على شاشة اللابتوب</title>
      <defs>
        <radialGradient id="g-blob" cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#a066f5" />
          <stop offset="0.55" stopColor="#7828e7" />
          <stop offset="1" stopColor="#4e0092" />
        </radialGradient>
        <radialGradient id="g-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f8a0f8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f8a0f8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a0f55" />
          <stop offset="1" stopColor="#4a1590" />
        </linearGradient>
        <linearGradient id="g-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe4ff" />
          <stop offset="1" stopColor="#c29cff" />
        </linearGradient>
        <linearGradient id="g-trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ecca13" stopOpacity="0" />
          <stop offset="1" stopColor="#ecca13" />
        </linearGradient>
        <clipPath id="clip-screen">
          <rect x="214" y="196" width="272" height="162" rx="8" />
        </clipPath>
        <filter id="f-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#4e0092" floodOpacity="0.25" />
        </filter>
        <filter id="f-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern id="p-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2.2" fill="#c29cff" />
        </pattern>
      </defs>

      {/* ---------- backdrop ---------- */}
      <circle className="glow" cx="330" cy="300" r="280" fill="url(#g-glow)" />
      <rect className="dots" x="430" y="40" width="130" height="110" fill="url(#p-dots)" opacity="0.7" />
      <rect className="dots" x="40" y="400" width="110" height="110" fill="url(#p-dots)" opacity="0.5" />
      <circle className="blob" cx="330" cy="300" r="212" fill="url(#g-blob)" />
      <path
        id="orbit"
        className="orbit"
        d="M 330 40 A 270 255 0 1 1 329.9 40"
        fill="none"
        stroke="#c29cff"
        strokeWidth="2"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />
      <circle className="ring" cx="330" cy="300" r="236" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="46 22" strokeLinecap="round" />

      {/* ---------- laptop ---------- */}
      <g className="laptop">
        {/* filter on the body only: a filtered group would also inflate its text's LCP size */}
        <rect x="200" y="182" width="300" height="190" rx="16" fill="#1c0838" filter="url(#f-soft)" />
        <rect className="screen-off" x="214" y="196" width="272" height="162" rx="8" fill="#120428" />
        <g className="screen" clipPath="url(#clip-screen)">
          <rect x="214" y="196" width="272" height="162" fill="url(#g-screen)" />
          {/* stars */}
          <g className="stars" fill="#f8a0f8">
            <circle cx="250" cy="222" r="1.6" />
            <circle cx="300" cy="240" r="1.2" />
            <circle cx="372" cy="214" r="1.8" />
            <circle cx="430" cy="236" r="1.3" />
            <circle cx="466" cy="210" r="1.5" />
          </g>
          {/* moon */}
          <circle cx="440" cy="228" r="12" fill="#ecca13" opacity="0.9" />
          <circle cx="446" cy="224" r="10" fill="#2a0f55" />

          {/* hills */}
          <path d="M214 330c30-26 60-26 90 0s60 26 90 0 60-26 92 0v30H214Z" fill="#5a1aa8" opacity="0.6" />
          {/* ground */}
          <rect x="214" y="330" width="272" height="28" fill="#3a0d78" />
          <line className="ground" x1="214" y1="332" x2="486" y2="332" stroke="#2fd3a3" strokeWidth="4" strokeDasharray="14 10" />
          {/* coin */}
          <g className="coin">
            <circle cx="267" cy="258" r="9" fill="#ecca13" stroke="#c9a700" strokeWidth="2" />
            <rect x="265.5" y="252" width="3" height="12" rx="1.5" fill="#c9a700" />
          </g>
          {/* obstacle */}
          <g className="obstacle">
            <rect x="470" y="306" width="22" height="24" rx="5" fill="#ff7a6b" />
            <rect x="474" y="312" width="14" height="3" rx="1.5" fill="#fff" opacity="0.6" />
          </g>
          {/* player */}
          <g className="player">
            <rect x="252" y="300" width="30" height="30" rx="9" fill="#ecca13" />
            <rect x="252" y="322" width="30" height="8" rx="4" fill="#c9a700" />
            <circle cx="262" cy="312" r="3.4" fill="#1f1236" />
            <circle cx="274" cy="312" r="3.4" fill="#1f1236" />
            <circle cx="263" cy="311" r="1.1" fill="#fff" />
            <circle cx="275" cy="311" r="1.1" fill="#fff" />
            <path d="M262 319q6 5 12 0" stroke="#1f1236" strokeWidth="2" fill="none" strokeLinecap="round" />
            <line x1="267" y1="300" x2="267" y2="292" stroke="#ecca13" strokeWidth="3" strokeLinecap="round" />
            <circle className="antenna" cx="267" cy="290" r="4" fill="#f8a0f8" />
          </g>
          <rect className="flash" x="214" y="196" width="272" height="162" fill="#fff" opacity="0" />
        </g>
        {/* score: outside the clipped screen group */}
        <text x="224" y="216" className="hud" fill="#ecca13" fontSize="14" fontWeight="700" style={{ fontFamily: "var(--font-code)", direction: "ltr" }}>
          SCORE <tspan className="score-value">0</tspan>
        </text>
        <circle cx="350" cy="189" r="2.5" fill="#4e0092" />
        {/* base */}
        <path d="M168 372h364l-14 22a10 10 0 0 1-8.6 5H190.6a10 10 0 0 1-8.6-5Z" fill="url(#g-base)" />
        <rect x="318" y="372" width="64" height="7" rx="3.5" fill="#a066f5" />
      </g>

      {/* ---------- code blocks ---------- */}
      <g className="blocks" style={{ fontFamily: "var(--font-body)" }}>
        {blocks.map((b) => (
          <g key={b.cls} className={`blk ${b.cls}`}>
            <path
              d={b.hat ? hatBlock(BLOCK_X, b.y, BLOCK_W, b.h) : stackBlock(BLOCK_X, b.y, BLOCK_W, b.h)}
              fill={b.fill}
              stroke={b.stroke}
              strokeWidth="2"
            />
            <text x={BLOCK_X + BLOCK_W - 16} y={b.y + b.h / 2 + 6} textAnchor="start" direction="rtl" fill={b.ink} fontSize="16" fontWeight="700">
              {b.text}
            </text>
            {b.hat ? (
              <g className="flag" transform={`translate(${BLOCK_X + 22} ${b.y + 12})`}>
                <line x1="3" y1="2" x2="3" y2="28" stroke="#1f1236" strokeWidth="3" strokeLinecap="round" />
                <path d="M4 3c8-4 12 4 21 0v13c-9 4-13-4-21 0Z" fill="#2fd3a3" stroke="#0e8a66" strokeWidth="1.5" />
              </g>
            ) : null}
          </g>
        ))}
        <rect className="blk-highlight" x={BLOCK_X - 6} y="180" width={BLOCK_W + 12} height="56" rx="12" fill="none" stroke="#ecca13" strokeWidth="4" opacity="0" filter="url(#f-glow)" />
      </g>

      {/* ---------- cursor ---------- */}
      <g className="cursor">
        <circle className="click-ripple" cx="0" cy="0" r="18" fill="none" stroke="#2fd3a3" strokeWidth="3" opacity="0" />
        <path d="M0 0v26l7-6 5 11 5-2-5-11 9-1Z" fill="#fff" stroke="#1f1236" strokeWidth="2" strokeLinejoin="round" />
      </g>

      {/* ---------- floating chips ---------- */}
      <g transform="translate(470 120)">
        <g className="chip chip-code">
        <rect x="-44" y="-24" width="88" height="48" rx="16" fill="#ecca13" />
        <text x="0" y="8" textAnchor="middle" fontSize="24" fontWeight="700" fill="#4e0092" style={{ fontFamily: "var(--font-code)" }}>
          {"</>"}
        </text>
      </g>
      </g>
      <g transform="translate(112 330)">
        <g className="chip chip-braces">
        <circle r="30" fill="#fff" stroke="#f8a0f8" strokeWidth="3" />
        <text x="0" y="9" textAnchor="middle" fontSize="26" fontWeight="700" fill="#a830a8" style={{ fontFamily: "var(--font-code)" }}>
          {"{ }"}
        </text>
      </g>
      </g>
      <g transform="translate(500 452)">
        <g className="chip chip-print">
        <rect x="-78" y="-22" width="156" height="44" rx="14" fill="#fff" filter="url(#f-soft)" />
        <text x="0" y="7" textAnchor="middle" fontSize="19" fontWeight="700" style={{ fontFamily: "var(--font-code)", direction: "ltr" }}>
          <tspan fill="#7828e7">print</tspan>
          <tspan fill="#1f1236">(</tspan>
          <tspan fill="#0e8a66">&quot;hi&quot;</tspan>
          <tspan fill="#1f1236">)</tspan>
        </text>
      </g>
      </g>

      {/* ---------- rocket on the orbit ---------- */}
      <g className="rocket-wrap">
        <g className="rocket">
          <path d="M-46 0h36" stroke="url(#g-trail)" strokeWidth="6" strokeLinecap="round" />
          <path d="M-10-10c8-6 24-6 34 10-10 16-26 16-34 10Z" fill="#fff" stroke="#4e0092" strokeWidth="2.5" />
          <circle cx="8" cy="0" r="4.5" fill="#39b6ff" stroke="#4e0092" strokeWidth="2" />
          <path d="M-8-9-16-18h10l6 7M-8 9l-8 9h10l6-7" fill="#ff7a6b" stroke="#4e0092" strokeWidth="2" strokeLinejoin="round" />
          <path className="flame" d="M-12-5-26 0l14 5Z" fill="#ecca13" />
        </g>
      </g>

      {/* ---------- sparkles ---------- */}
      {[
        [560, 250, 1],
        [190, 92, 0.8],
        [420, 520, 0.7],
        [60, 200, 0.6],
        [300, 46, 0.55],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path className="spark" d="M0-16c1.6 9.6 4 12 16 16-12 4-14.4 6.4-16 16-1.6-9.6-4-12-16-16 12-4 14.4-6.4 16-16Z" fill={i % 2 ? "#f8a0f8" : "#ecca13"} />
        </g>
      ))}
    </svg>
  );
}
