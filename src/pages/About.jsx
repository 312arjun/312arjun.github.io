import { useEffect } from "react";
import Icon from "../components/icons.jsx";
import { Reveal, PageHead, ConnectBand, Chips } from "../components/ui.jsx";
import { ABOUT } from "../data/about.js";
import { SKILL_GROUPS } from "../data/projects.js";

const SERVICE_ICONS = { monitor: "window", gear: "cloud", cube: "home", shield: "shield" };

export default function About() {
  useEffect(() => { document.title = ABOUT.pageTitle; }, []);

  return (
    <main className="wrap">
      <PageHead eyebrow="About" title="Hi, I’m" accent="Arjun." />

      <Reveal as="section" className="bio-row">
        <div>
          <h2>{ABOUT.role}</h2>
          <p>{ABOUT.bio}</p>
        </div>
        <ul className="facts side-facts">
          <li><span className="tile small"><Icon name="pin" size={17} /></span>{ABOUT.location}</li>
          <li><span className="tile small"><Icon name="briefcase" size={17} /></span>Senior Software Developer</li>
          <li><span className="tile small"><Icon name="clock" size={17} /></span>5+ years of experience</li>
        </ul>
      </Reveal>

      <section className="section">
        <Reveal><h2>{ABOUT.servicesTitle}</h2></Reveal>
        <div className="grid grid-2">
          {ABOUT.services.map((s, i) => (
            <Reveal className="card service" key={s.title} delay={i * 0.06}>
              <span className="tile"><Icon name={SERVICE_ICONS[s.icon]} size={26} /></span>
              <div><h3>{s.title}</h3><p>{s.desc}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal><h2>Technologies I Work With</h2></Reveal>
        <div className="grid grid-2">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal className="card skill" key={g.title} delay={i * 0.06}>
              <span className="tile"><Icon name={g.icon} size={26} /></span>
              <h3>{g.title}</h3>
              <Chips items={g.skills} />
            </Reveal>
          ))}
        </div>
      </section>

      <ConnectBand />
    </main>
  );
}
