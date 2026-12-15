import type { ReactNode } from "react";

/** Tiny inline markup: **bold** and [label](url). */
export function rich(text: string): ReactNode[] {
  return text
    .split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
    .filter(Boolean)
    .map((part, i) => {
      if (part.startsWith("**")) {
        return (
          <span key={i} className="font-semibold">
            {part.slice(2, -2)}
          </span>
        );
      }
      const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        return (
          <a
            key={i}
            href={m[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground underline underline-offset-2 hover:text-muted-foreground"
          >
            {m[1]}
          </a>
        );
      }
      return <span key={i}>{part}</span>;
    });
}
