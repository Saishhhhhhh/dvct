import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CompanyProfile } from "@/content/types";

interface ParentAssociationProps {
  company: CompanyProfile;
}

export function ParentAssociation({ company }: ParentAssociationProps) {
  return (
    <section className="border-t border-[var(--color-line)] bg-white py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={company.relationshipLine}
              title="Design thinking meets engineering."
            />
          </div>
          <div className="lg:col-span-6">
            <p className="font-body text-[17px] leading-[1.65] text-[var(--color-body)]">
              DVCT is the technology division of {company.parentName}, created
              to bring software development and digital product engineering into
              focus. We combine an understanding of digital experiences with
              practical engineering.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-heading text-[14px] font-bold uppercase tracking-[0.06em] text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
              >
                About DVCT
                <ArrowRight className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              </Link>
              <a
                href={company.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-heading text-[14px] font-bold uppercase tracking-[0.06em] text-[var(--color-body)] hover:text-[var(--color-ink)] transition-colors"
              >
                Visit {company.parentName}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
