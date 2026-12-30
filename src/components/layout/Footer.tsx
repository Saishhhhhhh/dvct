import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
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
        <Container className="relative z-10 py-10 lg:py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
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

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-[1.45fr_1fr_0.85fr] lg:col-span-8">
              <div>
                <h3 className="inline-flex items-center gap-2 font-heading text-[12px] font-bold uppercase tracking-[0.12em] text-[#0A0A0C]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
                  />
                  Capabilities
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {services.slice(0, 6).map((service) => (
                    <li key={service.id}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="whitespace-nowrap font-body text-[14px] font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent)]"
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="inline-flex items-center gap-2 font-heading text-[12px] font-bold uppercase tracking-[0.12em] text-[#0A0A0C]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
                  />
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
                <h3 className="inline-flex items-center gap-2 font-heading text-[12px] font-bold uppercase tracking-[0.12em] text-[#0A0A0C]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
                  />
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

          <div className="mt-10 flex flex-col gap-5 border-t border-[var(--color-line)] pt-7 sm:flex-row sm:items-end sm:justify-between">
            <Link
              href="/"
              className="font-heading text-[38px] font-extrabold leading-none tracking-[-0.05em] text-[var(--color-accent)] transition-opacity hover:opacity-85 sm:text-[44px]"
            >
              {company.brandShort}
            </Link>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-body text-[13.5px] text-[#52525B]">
              <span className="font-medium text-[#0A0A0C]">
                &copy; {currentYear} {company.brandFull}
              </span>
              <span aria-hidden="true" className="text-[#D4D4D8]">
                /
              </span>
              <Link
                href="/privacy"
                className="font-medium text-[#52525B] underline-offset-4 transition-colors hover:text-[var(--color-accent)] hover:underline"
              >
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="text-[#D4D4D8]">
                /
              </span>
              <Link
                href="/contact"
                className="font-medium text-[#52525B] underline-offset-4 transition-colors hover:text-[var(--color-accent)] hover:underline"
              >
                Contact
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
