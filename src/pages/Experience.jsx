import { useEffect } from "react";
import { Reveal, PageHead, Timeline, ConnectBand } from "../components/ui.jsx";
import { ABOUT } from "../data/about.js";

export default function Experience() {
  useEffect(() => { document.title = "Arjun Soundarajan — Experience"; }, []);

  return (
    <main className="wrap">
      <PageHead eyebrow="Experience" title="My" accent="Journey."
        lead="Enterprise, government and healthcare systems by day, and hardware experiments after hours." />
      <Timeline items={ABOUT.journey} />
      <section className="section">
        <div className="grid grid-4">
          {ABOUT.stats.map((s, i) => (
            <Reveal className="card stat" key={s.label} delay={i * 0.06}>
              <strong>{s.num}</strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>
      <ConnectBand />
    </main>
  );
}
