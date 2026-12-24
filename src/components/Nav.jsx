import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, useScroll } from "framer-motion";
import Icon from "./icons.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const { scrollYProgress } = useScroll();

  return (
    <header className="nav">
      <div className="wrap">
        <Link className="logo" to="/" aria-label="Arjun Soundarajan, home">AS</Link>
        <button type="button" className="nav-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} size={22} />
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"}>
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && <motion.span layoutId="nav-underline" className="underline" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <Link className="btn btn-line btn-small talk" to="/contact">Let’s Talk <Icon name="arrow" size={14} /></Link>
      </div>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    </header>
  );
}
