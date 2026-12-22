import { ArrowUpRightIcon } from "lucide-react";
import { Badge } from "./ui/badge";

interface Props {
  title: string;
  description: string;
  tags: readonly string[];
  link?: string;
}

export function ProjectCard({ title, description, tags, link }: Props) {
  return (
    <article className="spotlight group flex h-full flex-col rounded-xl border bg-background/60 p-5 backdrop-blur print:p-2">
      <h3 className="flex items-center justify-between gap-2 font-semibold">
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 after:absolute after:inset-0 hover:underline"
          >
            {title}
            <span
              className="size-1.5 rounded-full bg-emerald-500"
              title="Live link"
            />
          </a>
        ) : (
          title
        )}
        {link ? (
          <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[hsl(var(--brand-2))] print:hidden" />
        ) : null}
      </h3>
      <div className="hidden font-mono text-xs underline print:block">
        {link?.replace("https://", "").replace("www.", "").replace(/\/$/, "")}
      </div>
      <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <div className="mt-auto flex flex-wrap gap-1 pt-4">
        {tags.map((tag, i) => (
          <Badge
            key={tag}
            variant="secondary"
            className="pop px-1.5 py-0 text-[10px]"
            style={{ "--i": i } as React.CSSProperties}
          >
            {tag}
          </Badge>
        ))}
      </div>
    </article>
  );
}
