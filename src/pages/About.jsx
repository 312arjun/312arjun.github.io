import { useEffect } from "react";
import Icon from "../components/icons.jsx";
import { Reveal, PageHead, ConnectBand } from "../components/ui.jsx";
import { ABOUT } from "../data/about.js";
import { SKILL_GROUPS } from "../data/projects.js";
import { asset } from "../data/paths.js";

const SERVICE_ICONS = { monitor: "window", gear: "cloud", cube: "home", shield: "shield" };

export default function About() {
  useEffect(() => { document.title = ABOUT.pageTitle; }, []);

  return (
    <main className="wrap">
      <PageHead eyebrow="About" title="Hi, I’m" accent="Arjun." />

      <Reveal as="section" className="bio-row">
        <div className="portrait"><img src={asset(ABOUT.photo)} alt="Arjun Soundarajan" /></div>
        <div>
          <h2>{ABOUT.role}</h2>
          <p>{ABOUT.bio}</p>
          <p className="with-icon"><Icon name="pin" />{ABOUT.location}</p>
        </div>
      </Reveal>

      <section className="section">
        <Reveal><h2>{ABOUT.servicesTitle}</h2></Reveal>
        <div className="grid grid-2">
          {ABOUT.services.map((s, i) => (
            <Reveal className="card service" key={s.title} delay={i * 0.06}>
              <Icon name={SERVICE_ICONS[s.icon]} size={30} />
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
              <Icon name={g.icon} size={28} />
              <h3>{g.title}</h3>
              <ul className="chips">{g.skills.map((s) => <li key={s}>{s}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </section>

      <ConnectBand />
    </main>
  );
}
