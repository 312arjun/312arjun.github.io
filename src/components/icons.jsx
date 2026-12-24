/* One line-icon set (24px grid, 1.6 stroke) used across the whole site. */
const PATHS = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  pin: <><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.500 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 7 9-7" /></>,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  code: <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />,
  web: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  cloud: <path d="M18 18H7a4 4 0 0 1-.5-8 6 6 0 0 1 11.500-1.500A3.5 3.500 0 0 1 18 18z" />,
  chip: <><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
  health: <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M12 8v8M8 12h8" /></>,
  shield: <><path d="M12 3l8 3v6c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6l8-3z" /><path d="M9 12l2 2 4-4" /></>,
  card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
  stamp: <><path d="M9 3h6l-1 8h3a2 2 0 0 1 2 2v3H5v-3a2 2 0 0 1 2-2h3L9 3zM5 21h14" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>,
  home: <path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6" />,
  tools: <path d="M14 6a4 4 0 0 0 5 5l-9 9a2.800 2.800 0 0 1-4-4l9-9a4 4 0 0 0-1-1zM4 4l5 5" />,
  window: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M6.500 6.500h.01M9.500 6.500h.01" /></>,
  pipeline: <><circle cx="5" cy="12" r="2.500" /><circle cx="12" cy="12" r="2.500" /><circle cx="19" cy="12" r="2.500" /><path d="M7.500 12h2M14.500 12h2" /></>,
  car: <><path d="M5 16H3v-4l2-5h14l2 5v4h-2M3 12h18M9 16h6" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>,
  wind: <path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7" />,
  bed: <path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11.500h.01" />,
  dock: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M9 4v3h6V4M8 21h8M12 17v4" /></>,
  phone: <><rect x="7" y="2" width="10" height="20" rx="2.500" /><path d="M11 18h2" /></>,
  server: <><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.500h.01M7 16.500h.01" /></>,
  motion: <><circle cx="12" cy="12" r="2" /><path d="M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" /></>,
  remote: <><rect x="8" y="9" width="8" height="13" rx="3" /><path d="M12 13h.01M12 17h.01M8 5a6 6 0 0 1 8 0M10 7a3 3 0 0 1 4 0" /></>,
  keypad: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01" /></>,
  plane: <path d="M10 13L3 10l2-2 8 1 4-5c1-1.500 4-1 3 1l-4 6 1 8-2 2-3-7-3 3v3l-1.500 1-1-3.500L3 16l1-1.500h3l3-1.500z" />,
  blinds: <path d="M4 3h16M5 3v14h14V3M5 7h14M5 11h14M5 15h14M16 17v4" />,
  captions: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M7 14h4M13 14h4M7 11h7M16 11h1" /></>,
  thermo: <path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 10v7" />,
  drop: <path d="M12 3s7 7 7 11.500a7 7 0 0 1-14 0C5 10 12 3 12 3z" />,
  github: <path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-3.200 19.500c.500.100.700-.200.700-.500v-1.700c-2.800.600-3.400-1.300-3.400-1.300-.400-1.200-1.100-1.500-1.100-1.500-.900-.600.100-.600.100-.600 1 .100 1.500 1 1.500 1 .900 1.500 2.300 1.100 2.900.800.100-.600.300-1.100.600-1.300-2.200-.300-4.600-1.100-4.600-5 0-1.100.400-2 1-2.700-.100-.300-.400-1.300.100-2.600 0 0 .800-.300 2.800 1a9.600 9.600 0 0 1 5 0c1.900-1.300 2.700-1 2.700-1 .600 1.400.200 2.400.100 2.600.600.700 1 1.600 1 2.700 0 3.800-2.300 4.700-4.600 4.900.400.300.700.900.700 1.900V21c0 .300.200.600.700.500A10 10 0 0 0 12 2z" />,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v6M8 7.500h.01M12 17v-6M12 13.500c0-3 4.500-3.500 4.500 0V17" /></>,
};

export default function Icon({ name, size = 20, className = "" }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name] || PATHS.code}
    </svg>
  );
}
