import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import Icon from "./icons.jsx";
import { ProjectLink } from "./ui.jsx";
import { createCdShelf } from "../lib/cdShelf.js";
import { PERSONAL_PROJECTS } from "../data/projects.js";
import Art from "./art.jsx";

const START = 2;
const ITEMS = PERSONAL_PROJECTS;

/** CD-case carousel of personal projects with the selected project's details below. */
export default function Shelf() {
  const sceneRef = useRef(null);
  const stageRef = useRef(null);
  const shelfRef = useRef(null);
  const [index, setIndex] = useState(START + 6);

  useEffect(() => {
    const shelf = createCdShelf({
      stageEl: stageRef.current,
      sceneEl: sceneRef.current,
      projects: ITEMS,
      startIndex: START + 6,
      onChange: setIndex,
    });
    shelfRef.current = shelf;
    return () => shelf.destroy();
  }, []);

  const seen = useInView(sceneRef, { amount: 0.5 });
  const reduce = useReducedMotion();
  const spun = useRef(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!seen || spun.current) return;
    spun.current = true;
    shelfRef.current?.goToIndex(START, !reduce);
  }, [seen, reduce]);

  // Auto-advance while on screen; pauses on hover or keyboard focus.
  useEffect(() => {
    if (!seen || held || reduce) return;
    const timer = setTimeout(() => shelfRef.current?.nudge(1), 3500);
    return () => clearTimeout(timer);
  }, [seen, held, reduce, index]);

  const p = ITEMS[index] ?? ITEMS[START];

  return (
    <div className="shelf" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="shelf-scene" ref={sceneRef}>
        <div className="cd-stage" ref={stageRef}>
          {ITEMS.map((item) => (
            <button type="button" className="cd-card" key={item.id} aria-label={item.title}>
              <span className="cd-spine" />
              <span className="cd-cover">
                <Art id={item.id} />
                <span className="cd-label"><b>{item.title}</b><small>{item.subtitle}</small></span>
              </span>
            </button>
          ))}
        </div>
        <button type="button" className="shelf-arrow prev" aria-label="Previous project" onClick={() => shelfRef.current?.nudge(-1)}>
          <Icon name="arrow" />
        </button>
        <button type="button" className="shelf-arrow next" aria-label="Next project" onClick={() => shelfRef.current?.nudge(1)}>
          <Icon name="arrow" />
        </button>
      </div>
      <div className="shelf-detail" aria-live={held ? "polite" : "off"}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <div className="kicker">{p.subtitle}</div>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <ProjectLink url={p.github} />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="shelf-count">{index + 1} of {ITEMS.length} · Drag or use the arrows</div>
    </div>
  );
}
