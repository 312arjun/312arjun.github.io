/* Original illustration: the desk where software meets hardware. */
export default function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 520 380" role="img" aria-label="Illustration of a laptop, a phone and a small sensor device on a desk">
      {/* room */}
      <rect x="0" y="0" width="520" height="380" rx="28" fill="#27325e" />
      <circle cx="420" cy="74" r="96" fill="#313f74" />
      <g>
        <rect x="34" y="36" width="112" height="92" rx="8" fill="#e9edf6" />
        <rect x="42" y="44" width="96" height="76" rx="3" fill="#8ecbff" />
        <circle cx="112" cy="68" r="13" fill="#ffc94d" />
        <path d="M42 104q26-30 52-6t44-8v30H42z" fill="#3fae72" />
        <path d="M90 44v76M42 82h96" stroke="#e9edf6" strokeWidth="5" />
      </g>
      <g>
        <path d="M178 40h64l-8 8h-48z" fill="#b9804f" />
        <rect x="190" y="18" width="10" height="22" rx="2" fill="#ff6b6b" />
        <rect x="201" y="14" width="9" height="26" rx="2" fill="#ffc94d" />
        <rect x="211" y="20" width="11" height="20" rx="2" fill="#35c5bd" />
      </g>
      {/* desk */}
      <path d="M0 322h520v30q0 28-28 28H28q-28 0-28-28z" fill="#8a5a36" />
      <rect x="0" y="316" width="520" height="12" fill="#c58a57" />
      {/* plant */}
      <g className="sway">
        <path d="M466 150q-34 12-22 54 24-8 22-54zM470 168q34 4 30 44-28-2-30-44zM466 128q22 24 4 66-18-30-4-66z" fill="#3fae72" />
      </g>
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
      {/* mug */}
      <g>
        <path className="steam" d="M143 250q-8-10 0-20t0-20" fill="none" stroke="#e9edf6" strokeWidth="3" strokeLinecap="round" />
        <rect x="127" y="264" width="34" height="52" rx="6" fill="#ff6b6b" />
        <path d="M161 276q18 2 0 24" fill="none" stroke="#ff6b6b" strokeWidth="6" />
      </g>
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
