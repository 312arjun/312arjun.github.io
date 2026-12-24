/* Original flat cover art, one small scene per project (200x150). */
const W = "#ffffff", INK = "#1d1f27", SL = "#3a3f4d", GR = "#c9ced8", LG = "#eef0f4";
const RED = "#ff5d5d", AMB = "#ffb52e", GRN = "#34c77b", BLU = "#2f8cff", VIO = "#8b6cff", TEAL = "#17b8b0", WOOD = "#b9804f", SKIN = "#ffd9b8";

const R = (x, y, w, h, fill, rx = 4, key) => <rect key={key} x={x} y={y} width={w} height={h} rx={rx} fill={fill} />;
const C = (cx, cy, r, fill, key) => <circle key={key} cx={cx} cy={cy} r={r} fill={fill} />;
const P = (d, fill, key) => <path key={key} d={d} fill={fill} />;
const S = (d, stroke, w = 3, key) => <path key={key} d={d} fill="none" stroke={stroke} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
const desk = () => <>{R(0, 126, 200, 24, "rgba(0,0,0,.28)", 0)}{R(0, 126, 200, 4, "rgba(255,255,255,.18)", 0)}</>;
const screen = (x, y, w, h, body = INK) => <>{R(x, y, w, h, SL, 7)}{R(x + 5, y + 5, w - 10, h - 10, body, 3)}</>;
const monitor = (body) => <>{screen(36, 24, 128, 86, body)}{R(92, 110, 16, 14, GR, 1)}{R(72, 122, 56, 6, LG, 3)}</>;
const bars = (x, y, list) => list.map(([w, c], i) => R(x, y + i * 11, w, 5, c, 2.5, i));

const SCENES = {
  airlium: <>{desk()}{R(62, 44, 76, 82, LG, 16)}{C(100, 76, 22, INK)}{S("M85 82a17 17 0 1 1 30 0", SL, 5)}{S("M85 82a17 17 0 0 1 10-21", GRN, 5)}{S("M100 76l9-10", W)}{[0, 1, 2].map((i) => R(82 + i * 13, 108, 10, 6, [GRN, AMB, RED][i], 3, i))}{S("M20 56q10-8 20 0t20 0", W, 3)}{S("M142 70q10-8 20 0t20 0", W, 3)}{S("M24 84q9-7 18 0t18 0", "rgba(255,255,255,.5)", 3)}</>,
  "bedside-console": <>{desk()}{R(40, 70, 120, 56, INK, 10)}{R(52, 80, 58, 28, "#0b2b3a", 4)}<text x="81" y="100" textAnchor="middle" fontSize="17" fontWeight="700" fill="#6ff0ff">22:45</text>{C(127, 88, 8, RED)}{C(147, 88, 8, GRN)}{C(127, 110, 8, AMB)}{C(147, 110, 8, BLU)}{P("M58 26h34l10 30H48z", AMB)}{R(72, 56, 6, 14, GR, 1)}{P("M150 22a16 16 0 1 0 18 22 13 13 0 0 1-18-22z", LG)}</>,
  "ha-dock": <>{desk()}{monitor("#24407a")}{P("M41 86l30-26 22 18 20-22 46 40v9H41z", "#16254a")}{C(70, 46, 9, AMB)}{R(132, 34, 24, 66, INK, 8)}{[0, 1, 2].map((i) => <g key={i}>{C(144, 46 + i * 20, 7, [AMB, TEAL, VIO][i])}{C(144, 46 + i * 20, 2.5, W)}</g>)}{S("M126 29v34", LG, 2)}{C(126, 67, 4, AMB)}</>,
  "iphone-companion": <>{desk()}{R(14, 46, 106, 72, SL, 7)}{R(19, 51, 96, 62, "#dbe8ff", 3)}{R(26, 58, 82, 14, W)}{C(33, 65, 4, GRN)}{R(41, 62, 46, 5, GR, 2)}{R(26, 76, 82, 14, W)}{C(33, 83, 4, RED)}{R(41, 80, 56, 5, GR, 2)}{R(128, 22, 56, 104, INK, 12)}{R(133, 29, 46, 90, VIO, 6)}{R(146, 32, 20, 5, INK, 3)}{C(156, 62, 14, W)}{S("M150 58q2 12 13 11", GRN, 4)}{R(139, 88, 34, 8, W)}{R(139, 100, 34, 8, "rgba(255,255,255,.55)")}{S("M112 34q10-12 22-6", W, 3)}</>,
  "home-server": <>{desk()}{P("M28 64l72-48 72 48z", RED)}{R(44, 62, 112, 66, LG, 3)}{[0, 1, 2].map((i) => <g key={i}>{R(62, 72 + i * 18, 76, 14, INK, 3)}{C(72, 79 + i * 18, 3, GRN)}{C(82, 79 + i * 18, 3, i === 1 ? AMB : GRN)}{R(100, 77 + i * 18, 30, 4, SL, 2)}</g>)}{R(146, 26, 12, 22, SL, 1)}</>,
  "iot-hub": <>{[[36, 34, AMB], [164, 34, GRN], [34, 112, VIO], [166, 112, RED]].map(([x, y, c], i) => <g key={i}>{S(`M100 75L${x} ${y}`, "rgba(255,255,255,.7)", 3)}{C(x, y, 17, c)}{R(x - 7, y - 7, 14, 14, W, 3)}</g>)}{R(70, 46, 60, 58, INK, 8)}{[0, 1, 2, 3].map((i) => <g key={i}>{R(62, 54 + i * 12, 8, 5, GR, 1)}{R(130, 54 + i * 12, 8, 5, GR, 1)}</g>)}{R(82, 58, 36, 34, TEAL, 4)}{S("M90 76q10-10 20 0M95 82q5-5 10 0", W, 3)}</>,
  mtd: <>{desk()}{R(48, 34, 104, 92, LG, 14)}{R(60, 46, 80, 40, INK, 5)}<text x="100" y="64" textAnchor="middle" fontSize="14" fontWeight="700" fill="#6ff0ff">26.4°C</text><text x="100" y="79" textAnchor="middle" fontSize="11" fill={W}>58% RH</text>{C(100, 107, 14, GR)}{C(100, 107, 8, W)}{S("M24 92q-9 15 0 30M38 98q-5 9 0 18M176 92q9 15 0 30M162 98q5 9 0 18", W, 3)}</>,
  "rf-ir-blaster": <>{desk()}{R(54, 82, 92, 44, INK, 10)}{[70, 90, 110, 130].map((x, i) => C(x, 104, 6, [RED, VIO, RED, VIO][i], i))}{S("M76 82V42", GR, 5)}{C(76, 40, 6, AMB)}{S("M92 30q10 10 0 22M104 22q18 19 0 38M60 30q-10 10 0 22M48 22q-18 19 0 38", W, 3)}{R(156, 52, 24, 68, LG, 8)}{C(168, 64, 5, RED)}{[0, 1, 2].map((i) => <g key={i}>{C(163, 80 + i * 12, 3, SL)}{C(173, 80 + i * 12, 3, SL)}</g>)}</>,
  "security-panel": <>{desk()}{R(50, 18, 100, 112, INK, 10)}{R(60, 28, 80, 28, "#1f8a4c", 4)}<text x="100" y="47" textAnchor="middle" fontSize="13" fontWeight="700" fill="#d9ffe8">ARMED</text>{[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => R(64 + c * 26, 64 + r * 18, 20, 13, r === 2 && c === 2 ? RED : LG, 3, `${r}${c}`)))}{P("M162 34l20 8v16c0 14-9 22-20 26-11-4-20-12-20-26V42z", BLU)}{S("M154 58l6 6 11-12", W, 4)}</>,
  "sky-ceiling": <>{[[24, 22], [60, 40], [150, 18], [178, 56], [100, 14], [38, 72]].map(([x, y], i) => C(x, y, 1.8, W, i))}{S("M20 118Q70 52 128 62", "rgba(255,255,255,.55)", 3)}{S("M188 98Q140 92 112 112", AMB, 3)}{P("M126 58l26-8c6-2 9 5 3 8l-12 6-8 18-5 1 2-17-11 4-5-4z", W)}{P("M118 108l-22 2c-5 0-6 6 0 7l10 2 9 12 4-1-4-13 9 1 3-5z", AMB)}{R(0, 130, 200, 20, "#151a33", 0)}{[14, 34, 58, 130, 152, 174].map((x, i) => R(x, 112 + (i % 3) * 6, 16, 40, "#151a33", 1, i))}{[18, 62, 156].map((x) => R(x, 126, 4, 5, AMB, 1, x))}</>,
  "smart-blinds": <>{R(36, 14, 128, 118, LG, 6)}{R(44, 22, 112, 102, "#7fc4ff", 2)}{C(122, 92, 17, AMB)}{P("M44 110q34-20 60 0t52-4v18H44z", GRN)}{[0, 1, 2, 3, 4].map((i) => R(44, 22 + i * 11, 112, 8, "#f4d9b0", 1, i))}{S("M170 22v70", W, 2)}{C(170, 96, 5, RED)}{desk()}</>,
  "smart-door-lock": <>{desk()}{R(56, 10, 88, 118, WOOD, 4)}{R(66, 20, 68, 44, "rgba(0,0,0,.14)", 3)}{R(66, 72, 68, 46, "rgba(0,0,0,.14)", 3)}{C(128, 72, 7, AMB)}{R(150, 46, 30, 54, INK, 7)}{C(165, 58, 5, GRN)}{[0, 1, 2].map((i) => <g key={i}>{C(158, 72 + i * 9, 2.5, GR)}{C(165, 72 + i * 9, 2.5, GR)}{C(172, 72 + i * 9, 2.5, GR)}</g>)}{R(20, 62, 30, 22, BLU, 4)}{S("M28 73h14", W, 3)}</>,
  "srt-gen": <>{screen(30, 18, 140, 96, "#2a1f55")}{P("M88 44l30 18-30 18z", W)}{R(50, 88, 100, 12, "rgba(0,0,0,.6)")}{R(58, 92, 40, 4, W, 2)}{R(104, 92, 38, 4, AMB, 2)}{[8, 16, 28, 20, 34, 14, 24, 10, 30, 18, 8].map((h, i) => R(44 + i * 11, 134 - h / 2, 6, h, i % 2 ? TEAL : W, 3, i))}</>,
  thermostat: <>{C(100, 75, 60, LG)}{C(100, 75, 48, INK)}{S("M70 105a42 42 0 1 1 60 0", SL, 7)}{S("M70 105a42 42 0 0 1 4-63", BLU, 7)}{S("M74 42a42 42 0 0 1 45-4", AMB, 7)}<text x="100" y="84" textAnchor="middle" fontSize="28" fontWeight="700" fill={W}>24°</text>{P("M100 96s6 6 6 10a6 6 0 0 1-12 0c0-4 6-10 6-10z", RED)}</>,
  "water-reminder": <>{desk()}{P("M62 30h56l-7 96H69z", "rgba(255,255,255,.35)")}{P("M66 70q12-8 24 0t24 0l-4 52H70z", "#58c7ff")}{S("M62 30h56l-7 96H69z", W, 3)}{C(82, 96, 3, W)}{C(98, 108, 4, W)}{P("M150 30s18 22 18 34a18 18 0 0 1-36 0c0-12 18-34 18-34z", BLU)}{C(144, 62, 3, W)}{C(156, 62, 3, W)}{S("M143 70q7 6 14 0", W, 2.5)}</>,

  estamp: <>{desk()}{R(34, 22, 88, 106, W, 5)}{bars(46, 36, [[60, SL], [48, GR], [62, GR], [40, GR], [56, GR]])}{C(98, 104, 16, "none")}<circle cx="96" cy="102" r="17" fill="none" stroke={RED} strokeWidth="3" />{S("M87 102l6 6 11-13", RED, 4)}{R(134, 60, 40, 20, WOOD, 8)}{R(146, 76, 16, 30, WOOD, 3)}{R(130, 106, 48, 14, INK, 4)}</>,
  healthcare: <>{desk()}{monitor("#f4f7fb")}{S("M48 76h26l8-22 12 40 9-26 6 8h42", RED, 4)}{R(52, 36, 26, 8, BLU)}{R(130, 36, 20, 20, GRN, 5)}{S("M140 40v12M134 46h12", W, 4)}</>,
  vpn: <>{[[30, 40], [30, 112], [170, 40], [170, 112]].map(([x, y], i) => <g key={i}>{S(`M100 76L${x} ${y}`, "rgba(255,255,255,.65)", 3)}{R(x - 17, y - 12, 34, 24, INK, 5)}{R(x - 12, y - 7, 24, 14, "#8fd3ff", 2)}</g>)}{P("M100 26l40 15v30c0 28-18 44-40 53-22-9-40-25-40-53V41z", GRN)}{R(84, 70, 32, 28, W, 5)}{S("M90 70v-8a10 10 0 0 1 20 0v8", W, 5)}{C(100, 83, 5, INK)}</>,
  payment: <>{desk()}{R(30, 34, 108, 70, VIO, 10)}{R(42, 48, 20, 15, AMB, 3)}{bars(42, 76, [[82, W]])}{R(42, 88, 40, 5, "rgba(255,255,255,.6)", 2)}{R(78, 66, 100, 62, INK, 10)}{R(78, 78, 100, 12, SL, 0)}{R(90, 102, 40, 6, GR, 3)}{C(154, 108, 9, RED)}{C(166, 108, 9, AMB)}{C(166, 34, 18, GRN)}{S("M158 34l6 6 11-12", W, 4)}</>,
  jarvis: <>{desk()}{monitor("#0d1b33")}<circle cx="100" cy="67" r="28" fill="none" stroke={BLU} strokeWidth="5" strokeDasharray="30 10" /><circle cx="100" cy="67" r="17" fill="none" stroke="#6ff0ff" strokeWidth="3" />{R(93, 56, 14, 19, W, 7)}{S("M88 69a12 12 0 0 0 24 0M100 81v6", W, 2.5)}{[10, 22, 14].map((h, i) => <g key={i}>{R(48 + i * 7, 67 - h / 2, 4, h, TEAL, 2)}{R(134 + i * 7, 67 - h / 2, 4, h, TEAL, 2)}</g>)}</>,
  "home-auto": <>{desk()}{P("M30 66l70-46 70 46z", AMB)}{R(46, 64, 108, 64, LG, 3)}{R(58, 78, 30, 24, "#ffd76a", 3)}{R(112, 78, 30, 24, "#8fd3ff", 3)}{R(90, 98, 20, 30, WOOD, 3)}{S("M73 78v24M58 90h30M127 78v24M112 90h30", W, 2)}{S("M84 46q16-14 32 0M92 54q8-7 16 0", W, 4)}</>,
  "smart-devices": <>{R(26, 34, 116, 82, "#14724a", 8)}{R(60, 56, 46, 38, INK, 4)}{[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}>{R(34 + i * 15, 38, 7, 9, AMB, 1)}{R(34 + i * 15, 103, 7, 9, AMB, 1)}</g>)}{S("M34 66h18v14M114 62h18M114 86h14v10", "#7ee2ae", 2.5)}{C(124, 74, 5, RED)}{R(150, 48, 32, 52, BLU, 5)}{R(155, 56, 22, 24, W, 3)}{C(166, 90, 4, AMB)}{S("M142 74h8", GR, 4)}</>,
  "wg-cli": <>{R(22, 20, 156, 100, INK, 8)}{R(22, 20, 156, 17, SL, 8)}{C(33, 29, 3.5, RED)}{C(44, 29, 3.5, AMB)}{C(55, 29, 3.5, GRN)}{S("M34 50l8 6-8 6", GRN, 3)}{bars(50, 54, [[60, W]])}{bars(34, 70, [[96, TEAL], [74, GR], [110, GR]])}{R(34, 104, 9, 10, GRN, 1)}{[0, 1, 2].map((i) => R(128 + i * 19, 106, 16, 14, BLU, 2, i))}{R(137, 90, 16, 14, BLU, 2)}{P("M118 122h72q-6 18-34 18-30 0-38-18z", "#1d7be0")}</>,
  "internal-tools": <>{desk()}{monitor("#f4f7fb")}{R(41, 29, 24, 76, "#283593", 0)}{[0, 1, 2, 3].map((i) => R(46, 37 + i * 13, 14, 5, "rgba(255,255,255,.6)", 2, i))}{[[72, BLU], [102, GRN], [132, AMB]].map(([x, c]) => R(x, 35, 24, 18, c, 3, x))}{[20, 34, 26, 42, 30].map((h, i) => R(74 + i * 11, 100 - h, 7, h, VIO, 2, i))}<circle cx="142" cy="80" r="13" fill="none" stroke={GR} strokeWidth="8" />{S("M142 67a13 13 0 0 1 12 18", TEAL, 8)}</>,
  "win-utils": <>{desk()}{monitor("#0f4c9c")}{[[64, 40], [90, 40], [64, 66], [90, 66]].map(([x, y], i) => R(x, y, 23, 23, "#9fd4ff", 2, i))}<circle cx="140" cy="76" r="15" fill="none" stroke={AMB} strokeWidth="8" strokeDasharray="7 4.8" />{C(140, 76, 12, AMB)}{C(140, 76, 5, INK)}</>,
  infra: <>{desk()}{P("M62 62a22 22 0 0 1 4-43 31 31 0 0 1 58-2 23 23 0 0 1 12 45z", W)}{[0, 1, 2].map((i) => <g key={i}>{C(46 + i * 54, 98, 17, [BLU, VIO, GRN][i])}{i < 2 && S(`M${66 + i * 54} 98h14`, W, 4)}</g>)}{S("M40 98l5 5 9-10M94 92l-6 6 6 6M106 92l6 6-6 6M146 99l5 5 9-11", W, 3.5)}{S("M100 66v10", W, 3)}</>,
  "car-iot": <>{desk()}{P("M22 104V86l18-4 18-28h60l26 28 26 8v14z", RED)}{P("M64 60h26v22H48zM96 60h20l20 22H96z", "#bfe4ff")}{C(56, 108, 17, INK)}{C(56, 108, 7, GR)}{C(142, 108, 17, INK)}{C(142, 108, 7, GR)}{R(152, 20, 28, 46, INK, 7)}{R(157, 27, 18, 28, BLU, 3)}{S("M144 34q-8 9 0 18M132 28q-14 15 0 30", W, 3)}</>,
};

/* Two-tone backgrounds, chosen to suit each scene. */
const BG = {
  airlium: ["#14b8a6", "#0f5e75"], "bedside-console": ["#5b4bd6", "#241f5e"], "ha-dock": ["#3b82f6", "#1e2a78"],
  "iphone-companion": ["#a855f7", "#3b2a8c"], "home-server": ["#22a06b", "#0f4d3f"], "iot-hub": ["#0ea5b7", "#1c3d7a"],
  mtd: ["#f59e0b", "#9a3f12"], "rf-ir-blaster": ["#e0485e", "#5c1d52"], "security-panel": ["#475569", "#161c2c"],
  "sky-ceiling": ["#33408f", "#0c1030"], "smart-blinds": ["#f97316", "#a3364a"], "smart-door-lock": ["#2b8a9e", "#173a52"],
  "srt-gen": ["#7c3aed", "#32156b"], thermostat: ["#fb7144", "#8f2444"], "water-reminder": ["#38bdf8", "#1e4fa8"],
  estamp: ["#d99a2b", "#7a4310"], healthcare: ["#2dd4bf", "#11666e"], vpn: ["#2563eb", "#141f5c"],
  payment: ["#d6409f", "#55206e"], jarvis: ["#1d6fe0", "#0b1f4d"], "home-auto": ["#4aa8ff", "#2b4ba0"],
  "smart-devices": ["#65a30d", "#1f4d2b"], "wg-cli": ["#64748b", "#232b3d"], "internal-tools": ["#6366f1", "#27276b"],
  "win-utils": ["#0ea5e9", "#0c4a86"], infra: ["#f59e0b", "#c2410c"], "car-iot": ["#64748b", "#1f2937"],
};

export default function Art({ id, className = "" }) {
  const [a, b] = BG[id] || ["#3b82f6", "#1e2a78"];
  return (
    <div className={`art ${className}`} style={{ background: `linear-gradient(155deg, ${a}, ${b})` }} aria-hidden="true">
      <svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid meet">{SCENES[id]}</svg>
    </div>
  );
}
