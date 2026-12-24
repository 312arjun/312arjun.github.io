/* One list for the Projects page: work projects plus personal hardware/desktop builds. */
import { PROJECTS as WORK } from "./gridProjects.js";
import { PROJECTS as PERSONAL } from "./shelfProjects.js";

const WORK_ICONS = {
  estamp: "stamp", healthcare: "health", vpn: "shield", payment: "card", jarvis: "mic",
  "home-auto": "home", "smart-devices": "chip", "wg-cli": "server", "internal-tools": "window",
  "win-utils": "tools", infra: "pipeline", "car-iot": "car",
};

/* id: [icon, filter] */
const PERSONAL_META = {
  airlium: ["wind", "IoT & Embedded"],
  "bedside-console": ["bed", "IoT & Embedded"],
  "ha-dock": ["dock", "Desktop Tools"],
  "iphone-companion": ["phone", "Desktop Tools"],
  "home-server": ["server", "IoT & Embedded"],
  "iot-hub": ["chip", "IoT & Embedded"],
  mtd: ["motion", "IoT & Embedded"],
  "rf-ir-blaster": ["remote", "IoT & Embedded"],
  "security-panel": ["keypad", "IoT & Embedded"],
  "sky-ceiling": ["plane", "Web Applications"],
  "smart-blinds": ["blinds", "IoT & Embedded"],
  "smart-door-lock": ["lock", "IoT & Embedded"],
  "srt-gen": ["captions", "Desktop Tools"],
  thermostat: ["thermo", "IoT & Embedded"],
  "water-reminder": ["drop", "Desktop Tools"],
};

const TONES = {
  "Web Applications": "blue", "Desktop Tools": "graphite", "Cloud & DevOps": "teal",
  "IoT & Embedded": "sand", "System & Networking": "green",
};

export const ALL_PROJECTS = [
  ...PERSONAL.map((p) => {
    const [icon, filter] = PERSONAL_META[p.id] || ["code", "IoT & Embedded"];
    return { ...p, icon, filter, category: p.subtitle, tone: TONES[filter] };
  }),
  ...WORK.map((p) => ({ ...p, icon: WORK_ICONS[p.id] || "code", tone: TONES[p.filter] })),
];

export const FEATURED = ["ha-dock", "iphone-companion", "vpn"].map((id) => ALL_PROJECTS.find((p) => p.id === id));

export const SKILL_GROUPS = [
  { title: "Languages", icon: "code", skills: ["C#", "C++", "TypeScript", "JavaScript", "Python"] },
  { title: "Web & Backend", icon: "web", skills: [".NET", "ASP.NET MVC", "Web API", "React", "Node.js", "HTML5", "CSS3"] },
  { title: "Data, Cloud & DevOps", icon: "cloud", skills: ["SQL Server", "PostgreSQL", "AWS", "Docker", "Git", "CI/CD"] },
  { title: "IoT, Systems & Networking", icon: "chip", skills: ["Raspberry Pi", "ESP32", "Home Assistant", "MQTT", "WireGuard", "Linux"] },
];
