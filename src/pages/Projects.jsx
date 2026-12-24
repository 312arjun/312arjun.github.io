import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PageHead, ProjectCard, ConnectBand } from "../components/ui.jsx";
import { PROJECTS_PAGE } from "../data/projectsPage.js";
import { WORK_PROJECTS } from "../data/projects.js";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => { document.title = PROJECTS_PAGE.pageTitle; }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WORK_PROJECTS.filter((p) => {
      if (filter !== "All" && p.filter !== filter) return false;
      return !q || [p.title, p.description, p.category, ...p.tags].join(" ").toLowerCase().includes(q);
    });
  }, [filter, query]);

  return (
    <main className="wrap">
      <PageHead eyebrow="Projects" title="Work I’ve" accent="Done."
        lead="Industry work across enterprise applications, cloud platforms, networking and tools." />

      <div className="toolbar">
        <div className="pills" role="group" aria-label="Filter projects">
          {PROJECTS_PAGE.filters.map((name) => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>{name}</button>
          ))}
        </div>
        <input type="search" placeholder="Search projects" aria-label="Search projects"
          value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <div className="grid grid-3" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div key={p.id} className="fill" layout
              initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.3 }}>
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {filtered.length === 0 && <p className="empty">No projects match your filters.</p>}

      <ConnectBand />
    </main>
  );
}
