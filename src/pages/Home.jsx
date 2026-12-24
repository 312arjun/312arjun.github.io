import { Fragment, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Icon from "../components/icons.jsx";
import Shelf from "../components/Shelf.jsx";
import HeroArt from "../components/HeroArt.jsx";
import { Reveal, TextLink, Timeline, ConnectBand } from "../components/ui.jsx";
import { ABOUT } from "../data/about.js";
import { SKILL_GROUPS } from "../data/projects.js";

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
    <main className="wrap home">
      <section className="hero band gray">
        <div>
          <motion.div className="eyebrow" {...rise(0.05)}>Hi, I’m Arjun</motion.div>
          <h1 aria-label="Turning Ideas Into Reality">
            {["Turning", "Ideas", "Into", "Reality"].map((word, i) => (
              <Fragment key={word}>
                <span className="word" aria-hidden="true">
                  <motion.span className={word === "Reality" ? "accent" : undefined}
                    initial={{ y: "110%" }} animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15 + i * 0.11, ease: [0.22, 1, 0.36, 1] }}>
                    {word}
                  </motion.span>
                </span>
                {i === 1 ? <br /> : " "}
              </Fragment>
            ))}
          </h1>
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

      <section className="section band black">
        <Reveal className="section-head">
          <h2>Personal Projects</h2>
          <TextLink to="/projects">View work projects</TextLink>
        </Reveal>
        <Shelf />
      </section>

      <Reveal as="section" className="intro band white">
        <div>
          <h2>About Me</h2>
          <p>
            I build secure, scalable applications for Windows and the web, and spend my own time on home automation
            and embedded projects. I like solving real problems with practical, well-made tools.
          </p>
          <TextLink to="/about">Know more about me</TextLink>
        </div>
        <ul className="facts">
          {FACTS.map((f) => <li key={f.text}><span className="tile small"><Icon name={f.icon} size={17} /></span>{f.text}</li>)}
        </ul>
      </Reveal>

      <section className="section band gray">
        <Reveal><h2>My Skills</h2></Reveal>
        <div className="grid grid-4">
          {SKILL_GROUPS.map((g, i) => (
            <Reveal className="card skill" key={g.title} delay={i * 0.07}>
              <span className="tile"><Icon name={g.icon} size={26} /></span>
              <h3>{g.title}</h3>
              <p>{g.skills.join(", ")}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section band white">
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
