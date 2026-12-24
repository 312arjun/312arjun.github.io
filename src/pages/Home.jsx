import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Icon from "../components/icons.jsx";
import HeroArt from "../components/HeroArt.jsx";
import { Reveal, TextLink, ProjectCard, Timeline, ConnectBand } from "../components/ui.jsx";
import { ABOUT } from "../data/about.js";
import { FEATURED, SKILL_GROUPS } from "../data/projects.js";
import { asset } from "../data/paths.js";

const FACTS = [
  { icon: "pin", text: "Bengaluru, India" },
  { icon: "briefcase", text: "Senior Software Developer" },
  { icon: "layers", text: "Windows · Web · Cloud · IoT" },
  { icon: "clock", text: "5+ years of experience" },
];

const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Home() {
  useEffect(() => { document.title = "Arjun Soundarajan — Software Developer"; }, []);

  return (
    <main className="wrap">
      <section className="hero">
        <div>
          <motion.div className="eyebrow" {...rise(0.05)}>Hi, I’m Arjun</motion.div>
          <motion.h1 {...rise(0.12)}>Turning Ideas<br />Into <span className="accent">Reality</span></motion.h1>
          <motion.p className="lead" {...rise(0.2)}>
            Software developer, builder and problem solver, working across applications, cloud and smart home hardware.
          </motion.p>
          <motion.div className="actions" {...rise(0.28)}>
            <Link className="btn btn-solid" to="/projects">View My Work <Icon name="arrow" size={16} /></Link>
            <Link className="btn btn-line" to="/about">About Me</Link>
          </motion.div>
        </div>
        <motion.div {...rise(0.25)}><HeroArt /></motion.div>
      </section>

      <Reveal as="section" className="intro">
        <div className="portrait"><img src={asset(ABOUT.photo)} alt="Arjun Soundarajan" /></div>
        <div>
          <h2>About Me</h2>
          <p>
            I build secure, scalable applications for Windows and the web, and spend my own time on home automation
            and embedded projects. I like solving real problems with practical, well-made tools.
          </p>
          <TextLink to="/about">Know more about me</TextLink>
        </div>
        <ul className="facts">
          {FACTS.map((f) => <li key={f.text}><Icon name={f.icon} />{f.text}</li>)}
        </ul>
      </Reveal>

      <section className="section">
        <Reveal><h2>My Skills</h2></Reveal>
        <div className="grid grid-4">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal className="card skill" key={g.title} delay={i * 0.07}>
              <Icon name={g.icon} size={28} />
              <h3>{g.title}</h3>
              <p>{g.skills.join(", ")}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal className="section-head">
          <h2>Featured Projects</h2>
          <TextLink to="/projects">View All Projects</TextLink>
        </Reveal>
        <div className="grid grid-3">
          {FEATURED.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className="fill"><ProjectCard project={p} /></Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Reveal className="section-head">
          <h2>Experience</h2>
          <TextLink to="/experience">Full journey</TextLink>
        </Reveal>
        <Timeline items={ABOUT.journey} />
      </section>

      <ConnectBand />
    </main>
  );
}
