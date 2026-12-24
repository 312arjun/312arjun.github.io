/* Original illustration: the desk where software meets hardware. */
export default function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 520 380" role="img" aria-label="Illustration of a laptop, a phone and a small sensor device on a desk">
      <line x1="10" y1="322" x2="510" y2="322" stroke="#3a3a3f" strokeWidth="2" />
      {/* laptop */}
      <rect x="96" y="92" width="300" height="200" rx="14" fill="#1c1c1f" stroke="#48484e" strokeWidth="2" />
      <rect x="110" y="106" width="272" height="172" rx="4" fill="#0e0e10" />
      <g strokeWidth="6" strokeLinecap="round">
        <path className="type" pathLength="1" style={{ animationDelay: "0.50s" }} d="M130 132h52" stroke="#2997ff" />
        <path className="type" pathLength="1" style={{ animationDelay: "0.85s" }} d="M192 132h90" stroke="#5a5a61" />
        <path className="type" pathLength="1" style={{ animationDelay: "1.20s" }} d="M146 156h120" stroke="#8e8e96" />
        <path className="type" pathLength="1" style={{ animationDelay: "1.55s" }} d="M146 180h60" stroke="#2997ff" />
        <path className="type" pathLength="1" style={{ animationDelay: "1.90s" }} d="M216 180h84" stroke="#5a5a61" />
        <path className="type" pathLength="1" style={{ animationDelay: "2.25s" }} d="M162 204h140" stroke="#5a5a61" />
        <path className="type" pathLength="1" style={{ animationDelay: "2.60s" }} d="M146 228h76" stroke="#8e8e96" />
        <path className="type" pathLength="1" style={{ animationDelay: "2.95s" }} d="M130 252h40" stroke="#2997ff" />
        <rect className="caret" x="180" y="246" width="3" height="13" fill="#f5f5f7" />
      </g>
      <path d="M62 306h368l-14 16H76z" fill="#2c2c30" stroke="#48484e" strokeWidth="2" strokeLinejoin="round" />
      <path d="M96 292h300l34 14H62z" fill="#232326" stroke="#48484e" strokeWidth="2" strokeLinejoin="round" />
      {/* sensor puck with display */}
      <g className="drop-in" style={{ animationDelay: ".2s" }}>
        <rect x="24" y="244" width="92" height="78" rx="14" fill="#f5f5f7" />
        <rect x="36" y="256" width="68" height="38" rx="6" fill="#0e0e10" />
        <g fill="#f5f5f7" fontSize="18" fontFamily="inherit" textAnchor="middle">
          <text className="temp-a" x="70" y="281">24°</text>
          <text className="temp-b" x="70" y="281">25°</text>
        </g>
        <circle className="ping" cx="70" cy="308" r="4" fill="none" stroke="#0071e3" />
        <circle cx="70" cy="308" r="4" fill="#0071e3" />
      </g>
      {/* phone with switches */}
      <g className="drop-in" style={{ animationDelay: ".4s" }}>
        <rect x="392" y="150" width="100" height="172" rx="18" fill="#1c1c1f" stroke="#6e6e76" strokeWidth="2" />
        <rect x="426" y="160" width="32" height="6" rx="3" fill="#48484e" />
        {[188, 224, 260].map((y, i) => (
          <g key={y}>
            <rect x="406" y={y} width="72" height="28" rx="9" fill="#2c2c30" />
            <g className="toggle" style={{ animationDelay: `${i * 1.6}s` }}>
              <rect className="track" x="448" y={y + 8} width="22" height="12" rx="6" />
              <circle className="knob" cx="454" cy={y + 14} r="5" fill="#fff" />
            </g>
            <path d={`M416 ${y + 14}h18`} stroke="#8e8e96" strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </svg>
  );
}
