import { useEffect } from "react";
import { AppWindow, Briefcase, Clock, Cloud, Code, Cpu, Globe, MapPin, ShieldCheck, House } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ConnectCard, Page, PageHead, Reveal, SectionHead, Tags } from "@/components/common.jsx";
import { ABOUT } from "@/data/about.js";
import { SKILL_GROUPS } from "@/data/projects.js";

const SERVICE_ICONS = { monitor: AppWindow, gear: Cloud, cube: House, shield: ShieldCheck };
const SKILL_ICONS = { code: Code, web: Globe, cloud: Cloud, chip: Cpu };

export default function About() {
  useEffect(() => { document.title = ABOUT.pageTitle; }, []);

  return (
    <Page>
      <PageHead eyebrow="About" title="Hi, I’m Arjun." />

      <Reveal as="section" className="-mt-8">
        <Card>
          <CardHeader><CardTitle className="text-xl">{ABOUT.role}</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">{ABOUT.bio}</p>
            <Separator />
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li className="flex items-center gap-2"><MapPin className="size-4 text-muted-foreground" />{ABOUT.location}</li>
              <li className="flex items-center gap-2"><Briefcase className="size-4 text-muted-foreground" />Senior Software Developer</li>
              <li className="flex items-center gap-2"><Clock className="size-4 text-muted-foreground" />5+ years of experience</li>
            </ul>
          </CardContent>
        </Card>
      </Reveal>

      <section>
        <SectionHead title={ABOUT.servicesTitle} />
        <div className="grid gap-3 sm:grid-cols-2">
          {ABOUT.services.map((s, i) => {
            const ServiceIcon = SERVICE_ICONS[s.icon] || Code;
            return (
              <Reveal key={s.title} delay={i * 0.06}>
                <Card className="h-full">
                  <CardHeader>
                    <ServiceIcon className="mb-2 size-5 text-muted-foreground" />
                    <CardTitle>{s.title}</CardTitle>
                    <CardDescription>{s.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section>
        <SectionHead title="Technologies I Work With" />
        <div className="grid gap-3 sm:grid-cols-2">
          {SKILL_GROUPS.map((g, i) => {
            const SkillIcon = SKILL_ICONS[g.icon] || Code;
            return (
              <Reveal key={g.title} delay={i * 0.06}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2"><SkillIcon className="size-4 text-muted-foreground" />{g.title}</CardTitle>
                  </CardHeader>
                  <CardContent><Tags items={g.skills} /></CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </section>

      <ConnectCard />
    </Page>
  );
}
