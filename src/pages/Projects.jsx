import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import Art from "@/components/art.jsx";
import { ConnectCard, Page, PageHead, ProjectLink, Tags } from "@/components/common.jsx";
import { PROJECTS_PAGE } from "@/data/projectsPage.js";
import { WORK_PROJECTS } from "@/data/projects.js";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [params, setParams] = useSearchParams();
  const open = WORK_PROJECTS.find((p) => p.id === params.get("p"));
  // Keeps the dialog's content in place while it animates closed.
  const [shown, setShown] = useState(open);
  if (open && open !== shown) setShown(open);

  useEffect(() => { document.title = PROJECTS_PAGE.pageTitle; }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WORK_PROJECTS.filter((p) => {
      if (filter !== "All" && p.filter !== filter) return false;
      return !q || [p.title, p.description, p.category, ...p.tags].join(" ").toLowerCase().includes(q);
    });
  }, [filter, query]);

  return (
    <Page>
      <PageHead eyebrow="Projects" title="Work I’ve Done."
        lead="Industry work across enterprise applications, cloud platforms, networking and tools." />

      <div className="-mt-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToggleGroup type="single" variant="outline" spacing={1.5} value={filter} onValueChange={(v) => v && setFilter(v)}
            aria-label="Filter projects" className="flex-wrap">
            {PROJECTS_PAGE.filters.map((name) => <ToggleGroupItem key={name} value={name}>{name}</ToggleGroupItem>)}
          </ToggleGroup>
          <InputGroup className="w-full sm:w-64">
            <InputGroupInput type="search" placeholder="Search projects" aria-label="Search projects"
              value={query} onChange={(e) => setQuery(e.target.value)} />
            <InputGroupAddon><Search /></InputGroupAddon>
          </InputGroup>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.3 }}>
                <Card className="h-full pt-0">
                  <Art id={p.id} className="h-44 shrink-0" />
                  <CardHeader>
                    <CardDescription>{p.category}</CardDescription>
                    <CardTitle>{p.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-3">
                    <p className="text-muted-foreground">{p.description}</p>
                    <Tags items={p.tags} />
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" size="sm" onClick={() => setParams({ p: p.id })}>Details</Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon"><SearchX /></EmptyMedia>
              <EmptyTitle>No projects match</EmptyTitle>
              <EmptyDescription>Try a different search or category.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline" onClick={() => { setQuery(""); setFilter("All"); }}>Clear filters</Button>
            </EmptyContent>
          </Empty>
        )}
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setParams({}, { replace: true })}>
        <DialogContent className="sm:max-w-lg">
          {shown && (
            <>
              <Art id={shown.id} className="mt-6 h-52 rounded-lg" />
              <DialogHeader>
                <DialogTitle>{shown.title}</DialogTitle>
                <DialogDescription>{shown.description}</DialogDescription>
              </DialogHeader>
              <Tags items={shown.tags} />
              <div><ProjectLink url={shown.github} /></div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <ConnectCard />
    </Page>
  );
}
