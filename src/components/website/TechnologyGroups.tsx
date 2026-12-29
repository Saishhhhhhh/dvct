import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import type { TechnologyGroup } from "@/content/types";

interface TechnologyGroupsProps {
  groups: TechnologyGroup[];
}

export function TechnologyGroups({ groups }: TechnologyGroupsProps) {
  return (
    <section className="bg-[var(--color-soft)] py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-line)] pb-10 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Technology ecosystem"
            title="The technology behind the work."
            lead="Selected by project requirements, reliability, maintainability and operational fit."
          />
          <Link
            href="/technologies"
            className="inline-flex shrink-0 items-center gap-2 font-heading text-[14px] font-bold uppercase tracking-[0.06em] text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
          >
            Explore technologies
            <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, idx) => (
            <SpotlightCard
              key={group.id}
              tone="light"
              className="group p-7 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-heading text-[12px] font-bold tracking-[0.08em] text-[var(--color-accent)]">
                  0{idx + 1}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 bg-[var(--color-line)] transition-colors group-hover:bg-[var(--color-accent)]"
                />
              </div>
              <h3 className="mt-4 font-heading text-[20px] font-bold text-[var(--color-ink)]">
                {group.category}
              </h3>
              <p className="mt-2 font-body text-[14px] leading-[1.55] text-[var(--color-body)]">
                {group.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2 border-t border-[var(--color-line)] pt-5">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="border border-[var(--color-line)] bg-[var(--color-soft)] px-2.5 py-1 font-body text-[13px] font-semibold text-[var(--color-ink)]"
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
