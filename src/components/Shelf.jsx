import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectLink, Tags } from "@/components/common.jsx";
import Art from "@/components/art.jsx";
import { PERSONAL_PROJECTS as ITEMS } from "@/data/projects.js";

/** CD-case carousel of personal projects with the selected project's details below. */
export default function Shelf() {
  const [params] = useSearchParams();
  const wanted = ITEMS.findIndex((p) => p.id === params.get("p"));
  const [api, setApi] = useState(null);
  const [index, setIndex] = useState(Math.max(wanted, 0));
  const [held, setHeld] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!api) return;
    const sync = () => setIndex(api.selectedScrollSnap());
    api.on("select", sync);
    return () => { api.off("select", sync); };
  }, [api]);

  // A search result jumps to its case.
  useEffect(() => {
    if (!api || wanted < 0) return;
    api.scrollTo(wanted);
    // Wait for the search dialog to release its scroll lock and the page to settle.
    const timer = setTimeout(() => document.getElementById("personal")?.scrollIntoView({ behavior: "smooth" }), 500);
    return () => clearTimeout(timer);
  }, [api, wanted]);

  // Auto-advance; pauses on hover or keyboard focus.
  useEffect(() => {
    if (!api || held || reduce || wanted >= 0) return; // a searched project stays put
    const timer = setTimeout(() => api.scrollNext(), 3500);
    return () => clearTimeout(timer);
  }, [api, held, reduce, wanted, index]);

  const p = ITEMS[index] ?? ITEMS[0];

  return (
    <div className="flex flex-col gap-6" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <Carousel setApi={setApi} opts={{ loop: true, align: "center", startIndex: Math.max(wanted, 0) }} className="mx-auto w-full max-w-[calc(100%-5rem)]">
        <CarouselContent className="py-4">
          {ITEMS.map((item, i) => (
            <CarouselItem key={item.id} className="basis-4/5 sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
              <button type="button" aria-label={item.title} aria-current={i === index}
                onClick={() => api?.scrollTo(i)}
                className={`group cd-case relative flex aspect-[1.08] w-full overflow-hidden rounded-lg border bg-neutral-200 text-left shadow-md transition-all duration-300 ${i === index ? "scale-100" : "scale-90 opacity-50 hover:opacity-80"}`}>
                <span className="cd-spine w-4 shrink-0" />
                <span className="m-1 flex min-w-0 flex-1 flex-col overflow-hidden rounded bg-neutral-900 text-neutral-50">
                  <Art id={item.id} className="min-h-0 flex-1" />
                  <span className="block px-2.5 py-2">
                    <b className="block truncate text-sm">{item.title}</b>
                    <small className="block truncate text-[11px] text-neutral-400">{item.subtitle}</small>
                  </span>
                </span>
              </button>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>

      <Card className="mx-auto w-full max-w-2xl" aria-live={held ? "polite" : "off"}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={p.id} className="flex flex-col gap-(--card-spacing)" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
            <CardHeader>
              <CardDescription>{p.subtitle}</CardDescription>
              <CardTitle className="text-xl">{p.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <p className="text-muted-foreground">{p.description}</p>
              <Tags items={p.tags} />
            </CardContent>
            <CardFooter className="justify-between">
              <ProjectLink url={p.github} />
              <span className="text-xs text-muted-foreground tabular-nums">{index + 1} of {ITEMS.length}</span>
            </CardFooter>
          </motion.div>
        </AnimatePresence>
      </Card>
    </div>
  );
}
