/* Work projects go on the Projects page; personal builds go in the Home carousel. */
import { PROJECTS as WORK } from "./gridProjects.js";
import { PROJECTS as PERSONAL } from "./shelfProjects.js";

const WORK_ICONS = {
  estamp: "stamp", healthcare: "health", vpn: "shield", payment: "card", jarvis: "mic",
  "home-auto": "home", "smart-devices": "chip", "wg-cli": "server", "internal-tools": "window",
  "win-utils": "tools", infra: "pipeline", "car-iot": "car",
};

const TONES = {
  "Web Applications": "blue", "Desktop Tools": "graphite", "Cloud & DevOps": "teal",
  "IoT & Embedded": "sand", "System & Networking": "green",
};

export const PERSONAL_PROJECTS = PERSONAL;

export const WORK_PROJECTS = WORK.map((p) => ({ ...p, icon: WORK_ICONS[p.id] || "code", tone: TONES[p.filter] }));

export const SKILL_GROUPS = [
  { title: "Languages", icon: "code", skills: ["C#", "C++", "TypeScript", "JavaScript", "Python"] },
  { title: "Web & Backend", icon: "web", skills: [".NET", "ASP.NET MVC", "Web API", "React", "Node.js", "HTML5", "CSS3"] },
  { title: "Data, Cloud & DevOps", icon: "cloud", skills: ["SQL Server", "PostgreSQL", "AWS", "Docker", "Git", "CI/CD"] },
  { title: "IoT, Systems & Networking", icon: "chip", skills: ["Raspberry Pi", "ESP32", "Home Assistant", "MQTT", "WireGuard", "Linux"] },
];
