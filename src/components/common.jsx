import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import BrandIcon from "@/components/icons.jsx";

/** Fade-and-rise once, when the block scrolls into view. */
export function Reveal({ children, delay = 0, className, as = "div", ...rest }) {
  const Tag = motion[as];
  return (
    <Tag className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }} {...rest}>
      {children}
    </Tag>
  );
}

export function Page({ children }) {
  return <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-10 sm:py-14">{children}</main>;
}

export function PageHead({ eyebrow, title, lead }) {
  return (
    <Reveal as="header" className="flex flex-col items-start gap-3">
      <Badge variant="secondary">{eyebrow}</Badge>
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h1>
      {lead && <p className="max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">{lead}</p>}
    </Reveal>
  );
}

export function SectionHead({ title, description, to, action }) {
  return (
    <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        {description && <p className="mt-1 text-muted-foreground">{description}</p>}
      </div>
      {to && <Button asChild variant="outline"><Link to={to}>{action} <ArrowRight /></Link></Button>}
    </Reveal>
  );
}

export function Tags({ items, variant = "secondary" }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((t) => <li key={t}><Badge variant={variant}>{t}</Badge></li>)}
    </ul>
  );
}

export function ProjectLink({ url }) {
  return url && url !== "#" ? (
    <Button asChild variant="outline" size="sm">
      <a href={url} target="_blank" rel="noopener noreferrer"><BrandIcon name="github" size={14} /> View on GitHub</a>
    </Button>
  ) : (
    <Button variant="outline" size="sm" disabled><Lock /> Code is private</Button>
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
  return <span ref={ref}>{n}{String(value).replace(/^\d+/, "")}</span>;
}

export function Timeline({ items }) {
  return (
    <ol className="relative flex flex-col gap-4 border-l pl-6">
      {items.map((j, i) => (
        <Reveal as="li" key={j.years} delay={i * 0.07} className="relative">
          <span className={`absolute top-5 -left-[29px] size-2.5 rounded-full ring-4 ring-background ${j.active ? "bg-primary" : "bg-muted-foreground/40"}`} />
          <Card>
            <CardContent className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={j.active ? "default" : "outline"}>{j.years}</Badge>
                <h3 className="font-medium">{j.title}</h3>
              </div>
              <p className="text-muted-foreground">{j.desc}</p>
            </CardContent>
          </Card>
        </Reveal>
      ))}
    </ol>
  );
}

export function ConnectCard() {
  return (
    <Reveal as="section">
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">Let’s Connect</h2>
            <p className="text-muted-foreground">Have a project in mind or just want to say hello?</p>
          </div>
          <Button asChild size="lg"><Link to="/contact">Get in Touch <ArrowRight /></Link></Button>
        </CardContent>
      </Card>
    </Reveal>
  );
}
