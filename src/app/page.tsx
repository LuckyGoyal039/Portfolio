import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { CommandMenu } from "@/components/command-menu";
import { Metadata } from "next";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GitPullRequestIcon,
  GlobeIcon,
  MailIcon,
  PhoneIcon,
  SparklesIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { RESUME_DATA } from "@/data/resume-data";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/motion/reveal";
import { Typewriter } from "@/components/motion/typewriter";
import { CountUp } from "@/components/motion/count-up";
import { SpotlightTracker } from "@/components/motion/spotlight-tracker";

export const metadata: Metadata = {
  title: `${RESUME_DATA.name} | ${RESUME_DATA.about}`,
  description: RESUME_DATA.summary,
};

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <h2 className="flex items-baseline gap-x-3 text-xl font-bold">
      <span className="font-mono text-xs font-medium text-muted-foreground">
        {index}
      </span>
      {/* The bar sits under the title only, aligned with its first letter. */}
      <span className="inline-flex flex-col gap-y-2">
        {title}
        <span className="heading-bar h-[3px] w-10 rounded-full bg-gradient-to-r from-[hsl(var(--brand-1))] via-[hsl(var(--brand-2))] to-[hsl(var(--brand-3))] print:hidden" />
      </span>
    </h2>
  );
}

function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden"
    >
      <div className="dot-grid absolute inset-0" />
      <div className="blob left-[-10%] top-[-10%] size-[28rem] bg-[hsl(var(--brand-1))]" />
      <div
        className="blob right-[-12%] top-[20%] size-[24rem] bg-[hsl(var(--brand-2))]"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="blob bottom-[-15%] left-[20%] size-[26rem] bg-[hsl(var(--brand-3))]"
        style={{ animationDelay: "-12s" }}
      />
    </div>
  );
}

export default function Page() {
  return (
    <main className="relative mx-auto w-full scroll-my-12 overflow-hidden px-4 py-8 pb-24 sm:px-6 md:py-14 print:p-12">
      <Background />
      <SpotlightTracker />

      <div className="mx-auto w-full max-w-4xl space-y-14 print:space-y-6">
        {/* ---------- Hero ---------- */}
        <Reveal
          as="section"
          className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex-1 space-y-3">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Hi, I&apos;m{" "}
              <span className="text-gradient">{RESUME_DATA.name}</span>
            </h1>
            <p className="h-6 font-mono text-base text-foreground/90 sm:text-lg">
              <Typewriter words={RESUME_DATA.roles} />
            </p>
            <p className="max-w-lg text-pretty text-sm text-foreground/85">
              {RESUME_DATA.about}.
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              <a
                className="inline-flex items-center gap-x-1.5 leading-none hover:text-foreground hover:underline"
                href={RESUME_DATA.locationLink}
                target="_blank"
                rel="noreferrer"
              >
                <GlobeIcon className="size-3" />
                {RESUME_DATA.location}
              </a>
            </p>
            <div className="flex flex-wrap gap-2 pt-1 print:hidden">
              <Button
                asChild
                className="group gap-1.5 rounded-full bg-gradient-to-r from-[hsl(var(--brand-1))] to-[hsl(var(--brand-2))] text-white dark:text-zinc-950 shadow-lg shadow-[hsl(var(--brand-2)/0.3)] transition-transform hover:-translate-y-0.5"
              >
                <a href={`mailto:${RESUME_DATA.contact.email}`}>
                  <MailIcon className="size-4" />
                  Say hello
                  <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Button>
              {RESUME_DATA.contact.tel ? (
                <Button
                  className="size-10 rounded-full transition-transform hover:-translate-y-0.5"
                  variant="outline"
                  size="icon"
                  asChild
                >
                  <a href={`tel:${RESUME_DATA.contact.tel}`} aria-label="Phone">
                    <PhoneIcon className="size-4" />
                  </a>
                </Button>
              ) : null}
              {RESUME_DATA.contact.social.map((social) => (
                <Button
                  key={social.name}
                  className="size-10 rounded-full transition-transform hover:-translate-y-0.5"
                  variant="outline"
                  size="icon"
                  asChild
                >
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                  >
                    <social.icon className="size-4" />
                  </a>
                </Button>
              ))}
            </div>
            <div className="hidden flex-col gap-x-1 font-mono text-sm text-muted-foreground print:flex">
              <a href={`mailto:${RESUME_DATA.contact.email}`}>
                <span className="underline">{RESUME_DATA.contact.email}</span>
              </a>
              {RESUME_DATA.contact.tel ? (
                <a href={`tel:${RESUME_DATA.contact.tel}`}>
                  <span className="underline">{RESUME_DATA.contact.tel}</span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="relative size-32 shrink-0 self-start sm:size-36 sm:self-center">
            <div className="avatar-ring absolute -inset-1 rounded-full opacity-80 blur-[2px] print:hidden" />
            <Avatar className="relative size-full rounded-full border-4 border-background">
              <AvatarImage alt={RESUME_DATA.name} src={RESUME_DATA.avatarUrl} />
              <AvatarFallback className="rounded-full">
                {RESUME_DATA.initials}
              </AvatarFallback>
            </Avatar>
          </div>
        </Reveal>

        {/* ---------- Stats ---------- */}
        <Reveal
          as="section"
          delay={100}
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 print:hidden"
        >
          {RESUME_DATA.stats.map((stat) => (
            <div
              key={stat.label}
              className="spotlight rounded-xl border bg-background/60 p-4 backdrop-blur"
            >
              <div className="text-gradient text-3xl font-extrabold">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </Reveal>

        {/* ---------- About ---------- */}
        <Reveal as="section" className="space-y-4">
          <SectionHeading index="01" title="About" />
          <p className="text-pretty leading-relaxed text-foreground/90">
            {RESUME_DATA.summary}
          </p>
        </Reveal>

        {/* ---------- Experience ---------- */}
        <section className="space-y-6">
          <Reveal>
            <SectionHeading index="02" title="Experience" />
          </Reveal>
          <ol className="relative space-y-6 border-l border-border pl-6 print:border-0 print:pl-0">
            {RESUME_DATA.work.map((work, i) => (
              <Reveal
                as="li"
                key={work.company}
                delay={i * 80}
                className="relative"
              >
                <span
                  className={`absolute -left-[31px] top-5 size-3 rounded-full ring-4 ring-background print:hidden ${
                    i === 0
                      ? "pulse-dot bg-emerald-500"
                      : "bg-[hsl(var(--brand-2))]"
                  }`}
                />
                <article className="spotlight rounded-xl border bg-background/60 p-5 backdrop-blur print:border-0 print:p-0">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                    <div className="space-y-1">
                      <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold leading-none">
                        {"link" in work ? (
                          <a
                            className="inline-flex items-center gap-0.5 hover:underline"
                            href={work.link}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {work.company}
                            <ArrowUpRightIcon className="size-3.5 text-muted-foreground" />
                          </a>
                        ) : (
                          work.company
                        )}
                        {work.badges.map((badge) => (
                          <Badge
                            variant="secondary"
                            className="text-[10px]"
                            key={badge}
                          >
                            {badge}
                          </Badge>
                        ))}
                      </h3>
                      <p className="font-mono text-sm text-[hsl(var(--brand-2))]">
                        {work.title}
                      </p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {work.start} – {work.end}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/85">
                    {work.highlights.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-[hsl(var(--brand-2))]" />
                        <span className="text-pretty">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1">
                    {work.tech.map((t, j) => (
                      <Badge
                        key={t}
                        variant="outline"
                        className="pop text-[10px]"
                        style={{ "--i": j } as React.CSSProperties}
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* ---------- Shipped / open source ---------- */}
        <section className="space-y-6">
          <Reveal>
            <SectionHeading index="03" title="Open Source & Shipped" />
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {RESUME_DATA.shipped.map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <article className="spotlight flex h-full flex-col rounded-xl border bg-background/60 p-5 backdrop-blur">
                  <h3 className="flex items-center gap-1.5 font-semibold">
                    <SparklesIcon className="size-4 text-[hsl(var(--brand-2))]" />
                    {"link" in item ? (
                      <a
                        href={item.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-0.5 hover:underline"
                      >
                        {item.title}
                        <ArrowUpRightIcon className="size-3.5 text-muted-foreground" />
                      </a>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {item.tagline}
                  </p>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/85">
                    {item.highlights.map((h) => (
                      <li key={h.text} className="flex gap-2">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-[hsl(var(--brand-3))]" />
                        <span className="text-pretty">
                          {h.text}
                          {"href" in h ? (
                            <a
                              href={h.href}
                              target="_blank"
                              rel="noreferrer"
                              className="ml-1.5 inline-flex items-center gap-0.5 rounded-md border px-1.5 py-0.5 align-middle font-mono text-[10px] text-foreground transition-colors hover:border-[hsl(var(--brand-2))] hover:text-[hsl(var(--brand-2))]"
                            >
                              <GitPullRequestIcon className="size-3" />
                              {h.ref}
                            </a>
                          ) : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-1 pt-4">
                    {item.techStack.map((t, j) => (
                      <Badge
                        key={t}
                        variant="outline"
                        className="pop text-[10px]"
                        style={{ "--i": j } as React.CSSProperties}
                      >
                        {t}
                      </Badge>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- Skills ---------- */}
        <Reveal as="section" className="space-y-5">
          <SectionHeading index="04" title="Skills" />
          <div className="space-y-3">
            {RESUME_DATA.skillGroups.map((group, g) => (
              <div
                key={group.label}
                className="flex flex-col gap-2 sm:flex-row sm:items-start"
              >
                <span className="w-32 shrink-0 pt-0.5 font-mono text-xs text-muted-foreground">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill, j) => (
                    <Badge
                      key={skill}
                      className="pop cursor-default transition-transform hover:-translate-y-0.5 hover:scale-105"
                      style={{ "--i": g * 3 + j } as React.CSSProperties}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* ---------- Projects ---------- */}
        <section className="print-force-new-page scroll-mb-16 space-y-6">
          <Reveal>
            <SectionHeading index="05" title="Side Projects" />
          </Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-3 print:gap-2">
            {RESUME_DATA.projects.map((project, i) => (
              <Reveal
                key={project.title}
                delay={(i % 2) * 100}
                className="h-full"
              >
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  tags={project.techStack}
                  link={"link" in project ? project.link.href : undefined}
                />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- Education ---------- */}
        <Reveal as="section" className="space-y-5">
          <SectionHeading index="06" title="Education" />
          {RESUME_DATA.education.map((education) => (
            <article
              key={education.school}
              className="spotlight rounded-xl border bg-background/60 p-5 backdrop-blur print:border-0 print:p-0"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <h3 className="font-semibold">{education.school}</h3>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {education.start} – {education.end}
                </span>
              </div>
              <p className="mt-1 font-mono text-sm text-muted-foreground">
                {education.degree}
              </p>
            </article>
          ))}
        </Reveal>

        {/* ---------- Contact ---------- */}
        <Reveal as="section" className="print:hidden">
          <div className="spotlight relative overflow-hidden rounded-2xl border bg-background/60 p-8 text-center backdrop-blur">
            <h2 className="text-2xl font-bold">
              Let&apos;s build something{" "}
              <span className="text-gradient">remarkable</span>
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              Whether it&apos;s an AI feature, a real-time product or a tricky
              backend, I&apos;d love to hear what you&apos;re working on.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Button
                asChild
                className="group gap-1.5 rounded-full bg-gradient-to-r from-[hsl(var(--brand-1))] to-[hsl(var(--brand-2))] text-white dark:text-zinc-950 shadow-lg shadow-[hsl(var(--brand-2)/0.3)] transition-transform hover:-translate-y-0.5"
              >
                <a href={`mailto:${RESUME_DATA.contact.email}`}>
                  <MailIcon className="size-4" />
                  {RESUME_DATA.contact.email}
                  <ArrowUpRightIcon className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="group gap-1.5 rounded-full bg-background/60 transition-transform hover:-translate-y-0.5"
              >
                {/* Relative path so it also works under the GitHub Pages basePath. */}
                <a href={RESUME_DATA.resumeUrl} download>
                  <DownloadIcon className="size-4 transition-transform group-hover:translate-y-0.5" />
                  Download resume
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>

      <CommandMenu
        links={RESUME_DATA.contact.social.map((socialMediaLink) => ({
          url: socialMediaLink.url,
          title: socialMediaLink.name,
        }))}
      />
    </main>
  );
}
