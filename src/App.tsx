import { useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Mail,
  Menu,
  Moon,
  Send,
  Sun,
  X,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { rich } from "@/lib/rich";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { useNow } from "@/hooks/useNow";
import { useTheme } from "@/hooks/useTheme";
import {
  bookTitle,
  deadlines,
  editors,
  posterUrl,
  publisher,
  rules,
  series,
  submissionContents,
  submissionSubject,
  topics,
  type Deadline,
  type RuleGroup,
} from "@/data/call";

type Phase = "open" | "full" | "closed";

const navLinks = [
  { href: "#scope", label: "Aim & Scope" },
  { href: "#topics", label: "Topics" },
  { href: "#dates", label: "Dates" },
  { href: "#submit", label: "Submit" },
  { href: "#editors", label: "Editors" },
  { href: "#biography", label: "Biography" },
  { href: "#rules", label: "Rules" },
];

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "2-digit", year: "numeric" });
const formatDate = (iso: string) => dateFmt.format(new Date(iso));

const editorEmails = editors.map((e) => e.email);
const mailtoHref = `mailto:${editorEmails.join(",")}?subject=${encodeURIComponent(submissionSubject)}`;

function phaseFor(now: Date): Phase {
  const [abstract, full] = deadlines;
  if (now <= new Date(abstract.iso)) return "open";
  if (now <= new Date(full.iso)) return "full";
  return "closed";
}

const phaseCopy: Record<Phase, { badge: string; cta: string; heading: string; body: string }> = {
  open: {
    badge: "Call Open • Accepting Chapter Proposals",
    cta: "Submit Proposal",
    heading: "Send your chapter proposal",
    body: "Email your title, abstract and author details to both editors before the proposal deadline.",
  },
  full: {
    badge: "Proposal Window Closed • Full Chapters Due",
    cta: "Submit Full Chapter",
    heading: "Full chapter submissions are open",
    body: "Proposals are closed. Authors with accepted proposals can email their full chapter to the editors.",
  },
  closed: {
    badge: "Submissions Closed",
    cta: "Submissions Closed",
    heading: "This call has closed",
    body: "Thank you to everyone who contributed. Submissions are no longer accepted.",
  },
};

function daysUntil(iso: string, now: Date) {
  return Math.ceil((new Date(iso).getTime() - now.getTime()) / 86_400_000);
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm text-muted-foreground [list-style:disc] pl-5">
      {items.map((item, i) => (
        <li key={i}>{rich(item)}</li>
      ))}
    </ul>
  );
}

function RuleBlock({ group }: { group: RuleGroup }) {
  return (
    <div className="space-y-4">
      <h3 className="font-semibold text-foreground news-serif flex items-center gap-2">
        <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden />
        {group.title}
      </h3>
      <BulletList items={group.items} />
    </div>
  );
}

/** Text wordmark; swap for <img> by adding files to /public and a src prop. */
function Mark({ children, sub }: { children: string; sub?: string }) {
  return (
    <div className="flex h-16 min-w-[11rem] flex-col items-center justify-center rounded-md border border-foreground/40 bg-cyber-surface px-5">
      <span className="news-serif text-xl font-bold leading-tight">{children}</span>
      {sub && <span className="text-xs text-muted-foreground">{sub}</span>}
    </div>
  );
}

function CopyEmails() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(editorEmails.join(", "));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy the editors' email addresses:", editorEmails.join(", "));
    }
  };
  return (
    <Button variant="cyber-outline" onClick={copy} aria-label="Copy editor email addresses">
      {copied ? <Check className="mr-2" /> : <Copy className="mr-2" />}
      {copied ? "Copied" : "Copy Email Addresses"}
    </Button>
  );
}

function Timeline({ now }: { now: Date }) {
  const nextIndex = deadlines.findIndex((d) => new Date(d.iso) >= now);
  return (
    <ol className="relative space-y-6 border-l-2 border-border pl-6">
      {deadlines.map((d: Deadline, i) => {
        const past = nextIndex === -1 || i < nextIndex;
        const next = i === nextIndex;
        const days = daysUntil(d.iso, now);
        return (
          <li key={d.key} className="relative">
            <span
              aria-hidden
              className={cn(
                "absolute -left-[33px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-foreground bg-background",
                next && "bg-foreground",
                past && "border-muted-foreground bg-muted-foreground/40"
              )}
            />
            <p className={cn("text-sm font-semibold", past ? "text-muted-foreground line-through" : "text-foreground")}>
              {d.label}
            </p>
            <p className="news-serif text-lg font-bold">{formatDate(d.iso)}</p>
            {next && (
              <p className="mt-1 inline-block rounded border border-border bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground">
                {days <= 0 ? "Due today" : `${days} day${days === 1 ? "" : "s"} left`}
              </p>
            )}
          </li>
        );
      })}
    </ol>
  );
}

const App = () => {
  useDocumentMeta();
  const now = useNow();
  const { dark, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const phase = phaseFor(now);
  const copy = phaseCopy[phase];
  const closed = phase === "closed";

  const bioEditors = useMemo(() => editors, []);

  const submitButton = (variant: "cyber" | "cyber-outline") =>
    closed ? (
      <Button variant={variant} disabled aria-label="Submissions closed">
        <Send className="mr-2" /> {copy.cta}
      </Button>
    ) : (
      <a href={mailtoHref} className={buttonVariants({ variant })} aria-label={copy.cta}>
        <Send className="mr-2" /> {copy.cta}
      </a>
    );

  const posterButton = (variant: "cyber" | "cyber-outline") =>
    posterUrl ? (
      <a href={posterUrl} download className={buttonVariants({ variant })} aria-label="Download poster">
        <FileDown className="mr-2" /> Download Poster
      </a>
    ) : null;

  return (
    <div className="relative pt-24 paper-texture bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Top bar */}
      <div className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto max-w-6xl h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="#top" className="text-md font-bold tracking-wide">
            Call for Book Chapters
          </a>
          <div className="flex items-center gap-2">
            <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground" aria-label="Sections">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
                  {l.label}
                </a>
              ))}
            </nav>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggle}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {dark ? <Sun /> : <Moon />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label="Toggle section menu"
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav className="md:hidden border-t border-border bg-background px-4 py-3 grid grid-cols-2 gap-2 text-sm" aria-label="Sections">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="rounded px-2 py-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </div>

      {/* Decorative newspaper background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="paper-fold" />
        <div className="halftone-corner halftone-top-left" />
        <div className="halftone-corner halftone-bottom-right" />
        <div className="paper-grain" />
      </div>

      <header id="top" className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="animate-fade-in text-center mb-6">
            <div className="mb-4">
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium",
                  closed
                    ? "border-border bg-muted/60 text-muted-foreground"
                    : "border-green-500/40 bg-green-500/10 text-green-700 dark:text-green-400"
                )}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden />
                {copy.badge}
              </span>
            </div>
            <div className="inline-flex flex-col items-center gap-2">
              <span className="inline-block rounded-md bg-white px-4 py-2 shadow-sm ring-1 ring-border">
                <img
                  src="/springer-nature-logo.png"
                  alt="Springer Nature"
                  className="h-6 sm:h-7 w-auto"
                />
              </span>
              <span className="text-[11px] uppercase tracking-widest text-muted-foreground">Edited Volume</span>
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight news-serif ink-shadow">
              Call for Book Chapters
            </h1>
            <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Inviting high-quality chapters for our upcoming book titled:
            </p>
            <p className="mt-2 text-xl sm:text-2xl font-semibold text-foreground news-serif">“{bookTitle}”</p>

            <p className="mt-6 text-base sm:text-lg text-muted-foreground">
              This book will be{" "}
              <span className="font-bold text-primary">
                published by {publisher} ({series})
              </span>
              .
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-4">
              <Mark sub={series}>{publisher}</Mark>
              <Mark sub="Indexed on SpringerLink">SpringerLink</Mark>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              {submitButton("cyber")}
              {posterButton("cyber-outline")}
              <a href="#dates" className={buttonVariants({ variant: "cyber-outline" })}>
                <CalendarDays className="mr-2" /> View Deadlines
              </a>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Aim & Scope */}
        <section id="scope" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
          <Card className="border-border bg-cyber-surface/60 backdrop-blur animate-fade-in">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl">Aim &amp; Scope</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p className="drop-cap">
                We invite high-quality original book chapters for an upcoming edited volume on the role of Artificial
                Intelligence in securing, optimizing, and transforming 5G, Beyond 5G, and emerging 6G networks. The book
                brings together researchers, academics, industry professionals, and practitioners working at the
                intersection of AI, wireless communications, network architectures, cybersecurity, privacy, and
                intelligent communication technologies, covering established 5G developments as well as emerging
                directions toward intelligent, autonomous, and secure beyond-5G/6G ecosystems.
              </p>
              <p>
                5G and Beyond-5G networks are enabling highly connected environments involving IoT, edge computing,
                UAVs, autonomous systems, intelligent transportation, industrial applications, and critical
                infrastructures. At the same time, growing network complexity introduces new challenges in security,
                privacy, reliability, resource management, and autonomous network operation. Artificial Intelligence and
                Machine Learning offer new approaches to these challenges through intelligent detection, prediction,
                optimization, automation, and adaptive decision-making.
              </p>
              <p>
                We seek novel methodologies, comprehensive reviews, frameworks, experimental studies, practical
                implementations, datasets, case studies, and emerging research directions related to AI-enabled 5G and
                beyond, with particular emphasis on network intelligence, cybersecurity, privacy protection, threat
                detection, resource optimization, trustworthy communications, and autonomous network management.
              </p>
              <div className="pull-quote">
                “From zero-trust defense to federated learning at the edge, we're curating practical, peer-reviewed
                advances for the networks that will carry tomorrow's critical services.”
              </div>
            </CardContent>
            <p className="mt-2 mb-6 px-6 font-semibold text-center text-primary">
              <span className="font-bold text-red-600 dark:text-red-400">Note: </span>
              All accepted chapters will be published in an edited volume by{" "}
              <span className="font-bold">{publisher}</span> ({series}), ensuring global academic visibility through
              SpringerLink. <span className="font-bold">No publication or processing fees</span> are charged to authors.
            </p>
          </Card>
        </section>

        {/* Topics */}
        <section id="topics" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4">
          <Card className="border-border bg-cyber-surface/60 backdrop-blur animate-fade-in">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl">Topics of Interest</CardTitle>
              <p className="text-sm text-muted-foreground">
                Topics include, but are not limited to, the following chapters.
              </p>
            </CardHeader>
            <CardContent>
              <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                {topics.map((t) => (
                  <li key={t.chapter} className="border-l-2 border-border pl-4">
                    <p className="text-xs font-medium text-muted-foreground">Chapter {t.chapter}</p>
                    <p className="text-sm sm:text-base font-semibold text-foreground news-serif leading-snug">
                      {t.title}
                    </p>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </section>

        {/* Important dates */}
        <section id="dates" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
          <Card className="border-border bg-cyber-surface/60 backdrop-blur animate-fade-in">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl">Important Dates</CardTitle>
            </CardHeader>
            <CardContent>
              <Timeline now={now} />
            </CardContent>
          </Card>
        </section>

        {/* How to submit */}
        <section id="submit" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-4">
          <Card className="border-border bg-cyber-surface/60 backdrop-blur animate-fade-in">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl">How to Submit</CardTitle>
              <p className="text-sm text-muted-foreground">
                Authors submit chapter proposals directly to the book editors by email.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground news-serif flex items-center gap-2">
                    <Mail className="h-5 w-5 text-primary" aria-hidden /> Send to both editors
                  </h3>
                  <ul className="space-y-1 text-sm">
                    {editorEmails.map((email) => (
                      <li key={email}>
                        <a
                          href={`mailto:${email}`}
                          className="font-medium text-foreground underline underline-offset-2 hover:text-muted-foreground"
                        >
                          {email}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="text-sm text-muted-foreground">Use this subject line:</p>
                  <p className="rounded border border-border bg-muted/50 px-3 py-2 text-sm font-medium break-words">
                    {submissionSubject}
                  </p>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-foreground news-serif flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden /> Include in your email
                  </h3>
                  <ul className="space-y-1.5 text-sm text-muted-foreground [list-style:disc] pl-5">
                    {submissionContents.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Researchers and industry professionals are encouraged to contribute their latest research, practical
                experience, and perspectives. All chapters undergo an editorial and peer-review process before final
                acceptance.
              </p>
              <div className="flex flex-wrap gap-3">
                {submitButton("cyber")}
                <CopyEmails />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Editors */}
        <section id="editors" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
          <Card className="border-border bg-cyber-surface/60 backdrop-blur animate-fade-in">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl">Editors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {editors.map((e) => (
                  <div
                    key={e.name}
                    className="rounded-lg border border-border bg-background/50 p-6 transition-shadow duration-300 hover:shadow-blink"
                  >
                    <div className="flex items-start gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarFallback className="text-lg font-semibold">{e.initials}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg text-foreground news-serif">{e.name}</h3>
                        <p className="text-sm text-muted-foreground font-medium mb-2">{e.position}</p>
                        <div className="space-y-1 text-xs text-muted-foreground">
                          <p>
                            <span className="font-medium">Affiliation:</span> {e.affiliation}
                          </p>
                          <p className="break-words">
                            <span className="font-medium">Email:</span>{" "}
                            <a href={`mailto:${e.email}`} className="underline underline-offset-2 hover:text-foreground">
                              {e.email}
                            </a>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Biography */}
        <section id="biography" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
          <Card className="border-border bg-cyber-surface/60 backdrop-blur animate-fade-in">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl">Author/Editors&apos; Biography</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {bioEditors.map((editor, index) => (
                  <div key={editor.name} className="border-l-2 border-border pl-6">
                    <h3 className="font-semibold text-lg text-foreground news-serif mb-3">{editor.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed drop-cap">{editor.biography}</p>
                    {index < bioEditors.length - 1 && <div className="newspaper-rule mt-6" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Rules */}
        <section id="rules" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
          <Card className="border-border bg-cyber-surface/60 backdrop-blur animate-fade-in">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl news-serif ink-shadow">Rules and Regulations</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                Guidelines for chapter submission and publication requirements
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <RuleBlock group={rules.submission} />
                  <RuleBlock group={rules.authors} />
                </div>
                <div className="newspaper-rule my-6" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <RuleBlock group={rules.review} />
                  <RuleBlock group={rules.ethics} />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 pb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-cyber-surface p-5 animate-fade-in">
            <div>
              <h2 className="text-lg font-semibold">{copy.heading}</h2>
              <p className="text-sm text-muted-foreground max-w-xl">{copy.body}</p>
            </div>
            <div className="flex flex-col md:flex-row gap-3">
              {posterButton("cyber-outline")}
              {submitButton("cyber")}
            </div>
            <p className="w-full text-xs text-muted-foreground">
              Published by{" "}
              <span className="font-semibold">
                {publisher} ({series})
              </span>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
