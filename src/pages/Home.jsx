import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Code, Cloud, Cpu, Globe, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Shelf from "@/components/Shelf.jsx";
import { ConnectCard, CountUp, Page, Reveal, SectionHead, Tags, Timeline } from "@/components/common.jsx";
import { ABOUT } from "@/data/about.js";
import { SKILL_GROUPS } from "@/data/projects.js";

const SKILL_ICONS = { code: Code, web: Globe, cloud: Cloud, chip: Cpu };

const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Home() {
  useEffect(() => { document.title = "Arjun Soundarajan — Software Developer"; }, []);

  return (
    <Page>
      <section className="relative flex flex-col items-center gap-6 py-8 text-center sm:py-14">
        <div className="dot-grid pointer-events-none absolute -inset-x-[50vw] -top-14 bottom-0 -z-10" aria-hidden="true" />
        <motion.div {...rise(0.05)}>
          <Badge variant="outline" className="bg-background">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
            {ABOUT.status}
          </Badge>
        </motion.div>
        <motion.h1 className="max-w-3xl text-5xl font-semibold tracking-tighter text-balance sm:text-7xl" {...rise(0.12)}>
          Turning Ideas Into Reality
        </motion.h1>
        <motion.p className="max-w-xl text-lg text-pretty text-muted-foreground" {...rise(0.2)}>
          Hi, I’m Arjun. Software developer, builder and problem solver, working across applications, cloud and smart home hardware.
        </motion.p>
        <motion.div className="flex flex-wrap justify-center gap-2" {...rise(0.28)}>
          <Button asChild size="lg"><Link to="/projects">View My Work <ArrowRight /></Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/about">About Me</Link></Button>
        </motion.div>
      </section>

      <motion.section className="-mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="At a glance" {...rise(0.36)}>
        {ABOUT.stats.slice(0, 3).map((s) => (
          <Card key={s.label} size="sm">
            <CardHeader>
              <CardDescription>{s.label}</CardDescription>
              <CardTitle className="text-3xl! font-semibold tabular-nums"><CountUp value={s.num} /></CardTitle>
            </CardHeader>
          </Card>
        ))}
        <Card size="sm">
          <CardContent className="flex h-full flex-col justify-center gap-2 text-sm">
            <span className="flex items-center gap-2"><Briefcase className="size-4 shrink-0 text-muted-foreground" /> Senior Software Developer</span>
            <span className="flex items-center gap-2"><MapPin className="size-4 shrink-0 text-muted-foreground" /> {ABOUT.location}</span>
          </CardContent>
        </Card>
      </motion.section>

      <section id="personal" className="scroll-mt-20">
        <SectionHead title="Personal Projects" description="Home automation and hardware builds. Drag or use the arrows." to="/projects" action="Work projects" />
        <Shelf />
      </section>

      <section>
        <SectionHead title="My Skills" to="/about" action="More about me" />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((g, i) => {
            const SkillIcon = SKILL_ICONS[g.icon] || Code;
            return (
              <Reveal key={g.title} delay={i * 0.06}>
                <Card className="h-full">
                  <CardHeader>
                    <SkillIcon className="mb-2 size-5 text-muted-foreground" />
                    <CardTitle>{g.title}</CardTitle>
                  </CardHeader>
                  <CardContent><Tags items={g.skills} /></CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section>
        <SectionHead title="Experience" to="/experience" action="Full journey" />
        <Timeline items={ABOUT.journey} />
      </section>

      <ConnectCard />
    </Page>
  );
}
