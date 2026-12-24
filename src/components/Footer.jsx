import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CONTACT } from "@/data/contact.js";

export default function Footer() {
  const { socials, email } = CONTACT;
  return (
    <footer className="mx-auto w-full max-w-6xl px-4 pb-8">
      <Separator className="mb-4" />
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>© {new Date().getFullYear()} Arjun Soundarajan</span>
        <nav aria-label="Social links" className="flex">
          <Button asChild variant="link" className="text-muted-foreground"><a href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></Button>
          <Button asChild variant="link" className="text-muted-foreground"><a href={socials.github} target="_blank" rel="noopener noreferrer">GitHub</a></Button>
          <Button asChild variant="link" className="text-muted-foreground"><a href={`mailto:${email}`}>Email</a></Button>
        </nav>
      </div>
    </footer>
  );
}
