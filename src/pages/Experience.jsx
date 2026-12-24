import { useEffect } from "react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ConnectCard, CountUp, Page, PageHead, Reveal, Timeline } from "@/components/common.jsx";
import { ABOUT } from "@/data/about.js";

export default function Experience() {
  useEffect(() => { document.title = "Arjun Soundarajan — Experience"; }, []);

  return (
    <Page>
      <PageHead eyebrow="Experience" title="My Journey."
        lead="Enterprise, government and healthcare systems by day, and hardware experiments after hours." />
      <Timeline items={ABOUT.journey} />
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {ABOUT.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-4xl! font-semibold tabular-nums"><CountUp value={s.num} /></CardTitle>
                <CardDescription>{s.label}</CardDescription>
              </CardHeader>
            </Card>
          </Reveal>
        ))}
      </section>
      <ConnectCard />
    </Page>
  );
}
