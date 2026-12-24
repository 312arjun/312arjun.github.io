import { useEffect, useState } from "react";
import { Clock, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import BrandIcon from "@/components/icons.jsx";
import { Page, PageHead, Reveal } from "@/components/common.jsx";
import { CONTACT } from "@/data/contact.js";

const FIELDS = [
  { name: "name", label: "Name", type: "text", placeholder: "Your name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", placeholder: "your.email@example.com", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", placeholder: "Project discussion, Job opportunity, etc." },
  { name: "message", label: "Message", placeholder: "Write your message here..." },
];

export default function Contact() {
  const [status, setStatus] = useState({ type: "", message: "" });
  const [invalid, setInvalid] = useState({});
  const [sending, setSending] = useState(false);

  useEffect(() => { document.title = CONTACT.pageTitle; }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(FIELDS.map((f) => [f.name, form.elements[f.name].value.trim()]));
    const { name, email, subject, message } = values;
    const next = {};
    for (const f of FIELDS) if (!values[f.name]) next[f.name] = `${f.label} is required.`;
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    setInvalid(next);
    if (Object.keys(next).length) {
      setStatus({ type: "", message: "" });
      return;
    }

    const key = CONTACT.web3formsAccessKey;
    if (!key) {
      // Fallback: no form backend configured, open the visitor's own email client.
      const body = `Hi Arjun,\n\n${message}\n\n— ${name}\n${email}`;
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ type: "ok", message: "Opening your email client…" });
      return;
    }

    setSending(true);
    setStatus({ type: "", message: "" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          name,
          email,
          subject: `Portfolio contact: ${subject}`,
          message,
          from_name: "arjun.runs-on.dev",
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "Submission failed");
      setStatus({ type: "ok", message: "Message sent — I'll get back to you soon!" });
      form.reset();
    } catch {
      setStatus({ type: "error", message: "Couldn't send that — please try emailing me directly instead." });
    } finally {
      setSending(false);
    }
  }

  const details = [
    { icon: <Mail />, text: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: <MapPin />, text: CONTACT.location },
    { icon: <Clock />, text: CONTACT.timezone },
    { icon: <BrandIcon name="github" size={16} />, text: "github.com/312arjun", href: CONTACT.socials.github },
    { icon: <BrandIcon name="linkedin" size={16} />, text: "LinkedIn", href: CONTACT.socials.linkedin },
  ];

  return (
    <Page>
      <PageHead eyebrow="Contact" title="Let’s Build Something Great." lead={CONTACT.bio} />
      <div className="-mt-8 grid items-start gap-4 lg:grid-cols-[1fr_1.5fr]">
        <Reveal as="section" aria-label="Contact details">
          <Card>
            <CardContent>
              <ul className="flex flex-col gap-1">
                {details.map((d) => (
                  <li key={d.text}>
                    {d.href ? (
                      <Button asChild variant="ghost" size="lg" className="w-full justify-start">
                        <a href={d.href} target={d.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">{d.icon}<span className="truncate">{d.text}</span></a>
                      </Button>
                    ) : (
                      <span className="flex h-9 items-center gap-1.5 px-2.5 text-muted-foreground [&_svg]:size-4">{d.icon}{d.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Reveal>
        <Reveal as="section" delay={0.1}>
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">{CONTACT.formTitle}</CardTitle>
              <CardDescription>{CONTACT.formHelper}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSubmit} noValidate>
                <FieldGroup>
                  {FIELDS.map((f) => {
                    const Control = f.name === "message" ? Textarea : Input;
                    return (
                      <Field key={f.name} data-invalid={!!invalid[f.name]}>
                        <FieldLabel htmlFor={f.name}>{f.label}</FieldLabel>
                        <Control id={f.name} name={f.name} type={f.type} placeholder={f.placeholder} autoComplete={f.autoComplete}
                          required aria-invalid={!!invalid[f.name]} className={f.name === "message" ? "min-h-32" : undefined} />
                        {invalid[f.name] && <FieldError>{invalid[f.name]}</FieldError>}
                      </Field>
                    );
                  })}
                  <Button type="submit" size="lg" disabled={sending}>
                    {sending ? <><Spinner /> Sending…</> : <><Send /> Send Message</>}
                  </Button>
                  <p role="status" className={status.type === "error" ? "text-destructive" : "text-muted-foreground"}>{status.message}</p>
                </FieldGroup>
              </form>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </Page>
  );
}
