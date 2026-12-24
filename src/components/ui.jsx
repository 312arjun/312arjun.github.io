import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import Icon from "./icons.jsx";
import { CONTACT } from "../data/contact.js";

/** Fade-and-rise once, when the block scrolls into view. */
export function Reveal({ children, delay = 0, className, as = "div", ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Chips that pop in one after another. */
export function Chips({ items }) {
  return (
    <motion.ul className="chips" initial="off" whileInView="on" viewport={{ once: true }}
      variants={{ on: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}>
      {items.map((t) => (
        <motion.li key={t} variants={{ off: { opacity: 0, scale: 0.7 }, on: { opacity: 1, scale: 1 } }}>{t}</motion.li>
      ))}
    </motion.ul>
  );
}

/** Counts "8+" up from zero when it scrolls into view. */
export function CountUp({ value }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const target = parseInt(value, 10);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (reduce) return setN(target);
    const run = animate(0, target, { duration: 1.4, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => run.stop();
  }, [seen, reduce, target]);
  return <strong ref={ref}>{n}{String(value).replace(/^\d+/, "")}</strong>;
}

export function TextLink({ to, children }) {
  return (
    <Link className="text-link" to={to}>
      {children} <Icon name="arrow" size={16} />
    </Link>
  );
}

export function PageHead({ eyebrow, title, accent, lead }) {
  return (
    <Reveal as="header" className="page-head">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title} <span className="accent">{accent}</span></h1>
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  );
}

export function ProjectLink({ url }) {
  return url && url !== "#" ? (
    <a className="text-link" href={url} target="_blank" rel="noopener noreferrer">
      <Icon name="github" size={16} /> View on GitHub
    </a>
  ) : (
    <span className="link-off" aria-disabled="true">
      <Icon name="lock" size={15} /> Code is private
    </span>
  );
}

export function ProjectCard({ project }) {
  return (
    <article className="card project">
      <div className={`project-art tone-${project.tone}`}>
        <Icon name={project.icon} size={56} />
      </div>
      <div className="project-body">
        <div className="kicker">{project.category}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <Chips items={project.tags} />
        <ProjectLink url={project.github} />
      </div>
    </article>
  );
}

export function Timeline({ items }) {
  return (
    <ol className="timeline">
      {items.map((j, i) => (
        <Reveal as="li" key={j.years} delay={i * 0.08}>
          <div className="years">{j.years}</div>
          <div>
            <h3>{j.title}</h3>
            <p>{j.desc}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

export function ConnectBand() {
  return (
    <Reveal as="section" className="connect card">
      <div>
        <h2>Let’s Connect</h2>
        <p>Have a project in mind or just want to say hello?</p>
      </div>
      <Link className="btn btn-solid" to="/contact">Get in Touch <Icon name="arrow" size={16} /></Link>
    </Reveal>
  );
}

export function Footer() {
  const { socials, email } = CONTACT;
  return (
    <footer className="footer">
      <div className="wrap">
        <span className="logo">AS</span>
        <span>© {new Date().getFullYear()} Arjun Soundarajan</span>
        <nav aria-label="Social links">
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={`mailto:${email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
