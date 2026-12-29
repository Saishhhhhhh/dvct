import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div className={cn("max-w-[700px]", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 font-body text-[14px] font-semibold tracking-[0.04em] uppercase",
            isDark ? "text-[var(--color-muted-dark)]" : "text-[var(--color-teal)]"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "type-h2",
          isDark ? "text-[var(--color-on-dark)]" : "text-[var(--color-ink)]"
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={cn(
            "type-lead mt-4",
            isDark ? "text-[var(--color-muted-dark)]" : "text-[var(--color-body)]"
          )}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}
