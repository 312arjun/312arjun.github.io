import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, Moon, Search, Sun, Home, User, FolderKanban, Briefcase, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import BrandIcon from "@/components/icons.jsx";
import { CONTACT } from "@/data/contact.js";
import { WORK_PROJECTS, PERSONAL_PROJECTS } from "@/data/projects.js";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "About", icon: User },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/experience", label: "Experience", icon: Briefcase },
  { to: "/contact", label: "Contact", icon: Mail },
];

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* storage blocked */ }
  }, [dark]);
  return [dark, () => setDark((d) => !d)];
}

export default function Nav() {
  const [dark, toggleTheme] = useTheme();
  const [search, setSearch] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearch((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (to) => { setSearch(false); navigate(to); };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-2 px-4">
        <Link to="/" aria-label="ArSo, Arjun Soundarajan, home" className="mr-2 flex h-8 items-center justify-center rounded-lg px-2 bg-primary text-xs font-bold text-primary-foreground">ArSo</Link>
        <nav className="hidden items-center md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"}
              className={({ isActive }) => `relative rounded-lg px-3 py-1.5 text-sm transition-colors ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-lg bg-muted" />}
                  <span className="relative">{l.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5">
          <Button variant="outline" className="w-9 justify-start text-muted-foreground sm:w-52" onClick={() => setSearch(true)} aria-label="Search the site">
            <Search /> <span className="hidden sm:inline">Search…</span>
            <kbd className="ml-auto hidden rounded border bg-muted px-1.5 font-mono text-[10px] sm:inline">Ctrl K</kbd>
          </Button>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button asChild variant="ghost" size="icon">
                <a href={CONTACT.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><BrandIcon name="github" size={16} /></a>
              </Button>
            </TooltipTrigger>
            <TooltipContent>GitHub</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
                {dark ? <Sun /> : <Moon />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{dark ? "Light theme" : "Dark theme"}</TooltipContent>
          </Tooltip>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Menu"><Menu /></Button>
            </SheetTrigger>
            <SheetContent side="right" aria-describedby={undefined}>
              <SheetHeader><SheetTitle>Menu</SheetTitle></SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {links.map((l) => (
                  <SheetClose asChild key={l.to}>
                    <Button asChild variant={pathname === l.to ? "secondary" : "ghost"} size="lg" className="justify-start">
                      <Link to={l.to}><l.icon /> {l.label}</Link>
                    </Button>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      <CommandDialog open={search} onOpenChange={setSearch} title="Search" description="Jump to a page or project">
        <Command>
          <CommandInput placeholder="Jump to a page or project…" />
          <CommandList>
            <CommandEmpty>Nothing found.</CommandEmpty>
            <CommandGroup heading="Pages">
              {links.map((l) => <CommandItem key={l.to} onSelect={() => go(l.to)}><l.icon /> {l.label}</CommandItem>)}
            </CommandGroup>
            <CommandGroup heading="Work projects">
              {WORK_PROJECTS.map((p) => (
                <CommandItem key={p.id} value={`${p.title} ${p.tags.join(" ")}`} onSelect={() => go(`/projects?p=${p.id}`)}>
                  <FolderKanban /> {p.title}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandGroup heading="Personal projects">
              {PERSONAL_PROJECTS.map((p) => (
                <CommandItem key={p.id} value={`${p.title} ${p.tags.join(" ")}`} onSelect={() => go(`/?p=${p.id}`)}>
                  <FolderKanban /> {p.title}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </header>
  );
}
