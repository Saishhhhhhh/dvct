import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FooterGradientWave } from "@/components/ui/FooterGradientWave";
import type { CompanyProfile, ProjectItem, ServiceItem } from "@/content/types";

interface FooterProps {
  company: CompanyProfile;
  services: ServiceItem[];
  projects: ProjectItem[];
}

export function Footer({ company, services, projects }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#08080A] px-3 pb-5 pt-4 sm:px-6 sm:pb-7 lg:px-8 lg:pb-8">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[32px] bg-white text-[var(--color-ink)] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
        <FooterGradientWave />

        <Container className="relative z-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <h2 className="font-heading text-[clamp(2rem,1.4rem+1.8vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[var(--color-ink)]">
                It&apos;s time to
                <br />
                build what&apos;s next
              </h2>
              <p className="mt-4 max-w-[360px] font-body text-[15px] leading-[1.6] text-[var(--color-body)]">
                {company.relationshipLine}.{" "}
                <a
                  href={company.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--color-ink)] underline underline-offset-4 hover:text-[var(--color-accent)] transition-colors"
                >
                  {company.parentName}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <h3 className="font-heading text-[13px] font-bold uppercase tracking-[0.06em] text-[var(--color-body)]">
                  Capabilities
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {services.slice(0, 6).map((service) => (
                    <li key={service.id}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="font-body text-[14px] font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-heading text-[13px] font-bold uppercase tracking-[0.06em] text-[var(--color-body)]">
                  Work
                </h3>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <Link
                      href="/work"
                      className="font-body text-[14px] font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      All selected work
                    </Link>
                  </li>
                  {projects.map((project) => (
                    <li key={project.id}>
                      <Link
                        href={`/work/${project.slug}`}
                        className="font-body text-[14px] font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
                      >
                        {project.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-heading text-[13px] font-bold uppercase tracking-[0.06em] text-[var(--color-body)]">
                  Company
                </h3>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <Link
                      href="/technologies"
                      className="font-body text-[14px] font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      Technologies
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="font-body text-[14px] font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      About DVCT
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="font-body text-[14px] font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/privacy"
                      className="font-body text-[14px] font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      Privacy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-6 border-t border-[var(--color-line)] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/"
              className="font-heading text-[26px] font-extrabold tracking-[-0.05em] text-[var(--color-accent)]"
            >
              {company.brandShort}
            </Link>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-body text-[13px] text-[var(--color-body)]">
              <span>&copy; {currentYear} {company.brandFull}</span>
              <Link href="/privacy" className="hover:text-[var(--color-ink)]">
                Privacy Policy
              </Link>
              <span>Development preview &mdash; verified contacts pending</span>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
