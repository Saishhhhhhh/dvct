"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { KineticGrid } from "@/components/ui/kinetic-grid";
import { AnimatedServiceIcon } from "@/components/ui/AnimatedServiceIcon";
import { TechCircuitVisual } from "@/components/ui/TechCircuitVisual";
import { cn } from "@/lib/utils";
import type { ServiceItem } from "@/content/types";

interface HeaderProps {
  services: ServiceItem[];
}

export function Header({ services }: HeaderProps) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = React.useState(false);
  const [activeMenu, setActiveMenu] = React.useState<"capabilities" | "about" | null>(null);
  const [hoveredServiceId, setHoveredServiceId] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const headerRef = React.useRef<HTMLElement>(null);
  const capabilitiesTriggerRef = React.useRef<HTMLButtonElement>(null);
  const aboutTriggerRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!activeMenu) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const refToFocus =
          activeMenu === "capabilities"
            ? capabilitiesTriggerRef
            : aboutTriggerRef;
        setActiveMenu(null);
        refToFocus.current?.focus();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeMenu]);

  const closeAllMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[var(--ease-editorial)]",
        scrolled ? "px-3 pt-3 sm:px-6" : "px-[36px] pt-[36px]"
      )}
    >
      <div
        className={cn(
          "mx-auto flex items-center justify-between gap-4 transition-all duration-300 ease-[var(--ease-editorial)]",
          scrolled
            ? "h-[64px] max-w-[1360px] rounded-full border border-white/15 bg-[#0B0B0F]/90 px-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:px-4"
            : "h-[68px] max-w-[1400px] rounded-full border border-transparent bg-transparent px-1 sm:px-2"
        )}
      >
        {/* Left: Circular Menu Button + Bold DVCT Wordmark */}
        <div className="flex items-center gap-3.5 sm:gap-5">
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu drawer"
                className="group relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-black/55 p-[3px] ring-1 ring-white/15 backdrop-blur-md shadow-[0_6px_22px_rgba(0,0,0,0.3)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-2.5 -top-[1px] h-[1.5px] bg-gradient-to-r from-transparent via-cyan-300/85 to-transparent transition-opacity duration-200 group-hover:opacity-0"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 -top-1 h-2 rounded-full bg-cyan-400/25 blur-sm transition-opacity duration-200 group-hover:opacity-0"
                />
                <span className="pointer-events-none relative flex items-center justify-center overflow-hidden rounded-full bg-white/15 p-[1.5px]">
                  <span
                    aria-hidden="true"
                    className="animate-dvct-spin-border pointer-events-none absolute left-1/2 top-1/2 h-[360%] w-[360%] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    style={{
                      background:
                        "conic-gradient(from 0deg, transparent 0deg, transparent 185deg, #38BDF8 240deg, #4285F4 282deg, #9B72CB 318deg, #D96570 345deg, transparent 360deg)",
                    }}
                  />
                  <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#27272C] via-[#17171B] to-[#0F0F12] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-all duration-200 group-hover:from-[#2C2C32] group-hover:to-[#121216]">
                    <Menu className="h-5 w-5" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </Dialog.Trigger>

            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
              <Dialog.Content
                aria-label="Navigation drawer"
                className="fixed inset-y-0 left-0 z-50 flex w-full max-w-[400px] flex-col border-r border-white/12 bg-[#0A0A0C] text-white shadow-2xl focus:outline-none"
              >
                <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-6">
                  <Dialog.Title className="font-heading text-[24px] font-extrabold tracking-[-0.04em] text-[var(--color-accent)]">
                    DVCT
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close navigation menu"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-[var(--color-accent)] cursor-pointer"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <nav
                  aria-label="Drawer navigation"
                  className="flex-1 overflow-y-auto px-6 py-6"
                >
                  <Accordion.Root
                    type="single"
                    collapsible
                    className="border-b border-white/10"
                  >
                    <Accordion.Item value="capabilities">
                      <Accordion.Header>
                        <Accordion.Trigger className="group flex min-h-[50px] w-full items-center justify-between py-3 font-heading text-[18px] font-semibold text-white cursor-pointer">
                          <span>What we do</span>
                          <ChevronDown
                            className="h-5 w-5 text-[var(--color-accent)] transition-transform duration-200 group-data-[state=open]:rotate-180"
                            aria-hidden="true"
                          />
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content className="pb-4">
                        <ul className="space-y-1">
                          <li>
                            <Link
                              href="/services"
                              onClick={closeAllMenus}
                              className="block rounded-xl px-3 py-2 font-body text-[15px] font-semibold text-[var(--color-accent-coral)]"
                            >
                              All capabilities
                            </Link>
                          </li>
                          {services.map((service) => (
                            <li key={service.id}>
                              <Link
                                href={`/services/${service.slug}`}
                                onClick={closeAllMenus}
                                className="block rounded-xl px-3 py-2 font-body text-[15px] text-[var(--color-muted-dark)] hover:bg-white/5 hover:text-white"
                              >
                                {service.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </Accordion.Content>
                    </Accordion.Item>
                  </Accordion.Root>

                  <ul className="divide-y divide-white/10">
                    {[
                      { label: "Work", href: "/work" },
                      { label: "Technologies", href: "/technologies" },
                      { label: "About us", href: "/about" },
                      { label: "Contact", href: "/contact" },
                    ].map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={closeAllMenus}
                          className="flex min-h-[54px] items-center font-heading text-[18px] font-semibold text-white hover:text-[var(--color-accent-coral)]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <p className="font-body text-[12px] text-[var(--color-muted-dark)]">
                      DV Communication &amp; Technology
                      <br />
                      A technology division of Digital Vigyapan
                    </p>
                  </div>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>

          <Link
            href="/"
            onClick={closeAllMenus}
            className="font-heading text-[24px] font-extrabold tracking-[-0.05em] text-white transition-opacity hover:opacity-90"
            aria-label="DVCT — DV Communication & Technology home"
          >
            DV<span className="text-[var(--color-accent)]">CT</span>
          </Link>
        </div>

        {/* Center: Sleek Frosted Pill Navigation Bar */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/35 bg-white/85 px-2 py-1.5 shadow-sm backdrop-blur-xl lg:flex"
        >
          <button
            ref={capabilitiesTriggerRef}
            type="button"
            aria-expanded={activeMenu === "capabilities"}
            aria-controls="mega-menu-capabilities"
            onClick={() =>
              setActiveMenu((prev) =>
                prev === "capabilities" ? null : "capabilities"
              )
            }
            className={cn(
              "inline-flex h-9 items-center gap-1 rounded-full px-4 font-body text-[14px] font-semibold transition-colors cursor-pointer",
              activeMenu === "capabilities" || pathname.startsWith("/services")
                ? "bg-[#0A0A0C] text-white"
                : "text-[#0A0A0C] hover:bg-black/8"
            )}
          >
            Capabilities
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-200",
                activeMenu === "capabilities" && "rotate-180"
              )}
              aria-hidden="true"
            />
          </button>

          <Link
            href="/work"
            onClick={closeAllMenus}
            className={cn(
              "inline-flex h-9 items-center rounded-full px-4 font-body text-[14px] font-semibold transition-colors",
              pathname.startsWith("/work")
                ? "bg-[#0A0A0C] text-white"
                : "text-[#0A0A0C] hover:bg-black/8"
            )}
          >
            Work
          </Link>

          <Link
            href="/technologies"
            onClick={closeAllMenus}
            className={cn(
              "inline-flex h-9 items-center rounded-full px-4 font-body text-[14px] font-semibold transition-colors",
              pathname.startsWith("/technologies")
                ? "bg-[#0A0A0C] text-white"
                : "text-[#0A0A0C] hover:bg-black/8"
            )}
          >
            Technologies
          </Link>

          <button
            ref={aboutTriggerRef}
            type="button"
            aria-expanded={activeMenu === "about"}
            aria-controls="mega-menu-about"
            onClick={() =>
              setActiveMenu((prev) => (prev === "about" ? null : "about"))
            }
            className={cn(
              "inline-flex h-9 items-center gap-1 rounded-full px-4 font-body text-[14px] font-semibold transition-colors cursor-pointer",
              activeMenu === "about" || pathname.startsWith("/about")
                ? "bg-[#0A0A0C] text-white"
                : "text-[#0A0A0C] hover:bg-black/8"
            )}
          >
            About
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-200",
                activeMenu === "about" && "rotate-180"
              )}
              aria-hidden="true"
            />
          </button>
        </nav>

        {/* Right: Double-bezel Satin Dark Pill CTA */}
        <Button href="/contact" size="xs" wrapperClassName="hover:translate-y-0">
          <span>Discuss a project</span>
          <ArrowRight
            className="h-3.5 w-3.5 text-white/85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
            aria-hidden="true"
          />
        </Button>
      </div>

      {/* Solid Crisp White Mega Menu + Obsidian Kinetic Grid Feature Card */}
      <AnimatePresence>
        {activeMenu === "capabilities" ? (
          <motion.div
            id="mega-menu-capabilities"
            role="region"
            aria-label="Capabilities mega menu"
            initial={reduced ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
            animate={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-3 hidden max-w-[1320px] rounded-3xl border border-[#E4E4E7] bg-white text-[#0A0A0C] shadow-[0_24px_64px_rgba(0,0,0,0.28)] lg:block"
          >
            <Container className="py-7">
              <div className="grid grid-cols-12 gap-7">
                {/* Left Obsidian Card with Interactive Kinetic Grid */}
                <div className="col-span-4">
                  <KineticGrid className="h-full min-h-[300px] border border-black/10 p-7 text-white">
                    <div className="relative z-10 flex h-full flex-col justify-between">
                      <div>
                        <span className="inline-block rounded-full bg-[var(--color-accent)] px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                          Capabilities
                        </span>
                        <h3 className="mt-5 font-heading text-[23px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                          End-to-end engineering built around your product goals.
                        </h3>
                        <p className="mt-3 font-body text-[14px] leading-[1.55] text-[#D4D4D8]">
                          From architecture and accessible interfaces to AI
                          workflows and AWS cloud reliability.
                        </p>
                      </div>

                      <TechCircuitVisual />

                      <div className="flex items-center justify-between border-t border-white/15 pt-4">
                        <Link
                          href="/services"
                          onClick={closeAllMenus}
                          className="inline-flex items-center gap-2 font-body text-[14px] font-semibold text-white transition-colors hover:text-[var(--color-accent-coral)]"
                        >
                          Explore all capabilities
                          <ArrowRight
                            className="h-4 w-4 text-[var(--color-accent)]"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </KineticGrid>
                </div>

                {/* Right Crisp Editorial 2-Column Service Grid (hairline rows, zero generic rounded boxes) */}
                <div className="col-span-8 grid grid-cols-2 content-center gap-x-8 gap-y-1">
                  {services.map((service) => {
                    const isHovered = hoveredServiceId === service.id;
                    return (
                      <Link
                        key={service.id}
                        href={`/services/${service.slug}`}
                        onClick={closeAllMenus}
                        onMouseEnter={() => setHoveredServiceId(service.id)}
                        onMouseLeave={() => setHoveredServiceId(null)}
                        onFocus={() => setHoveredServiceId(service.id)}
                        onBlur={() => setHoveredServiceId(null)}
                        className="group relative flex items-start gap-4 border-b border-[#ECECEF] py-4 pr-2 transition-colors duration-200"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--color-accent)] transition-all duration-300 ease-out group-hover:w-full"
                        />
                        <AnimatedServiceIcon
                          slug={service.slug}
                          hovered={isHovered}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-heading text-[15.5px] font-bold tracking-[-0.01em] text-[#0A0A0C] transition-colors group-hover:text-[var(--color-accent)]">
                              {service.title}
                            </span>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 -translate-x-1.5 text-[var(--color-accent)] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-1 font-body text-[13px] leading-[1.45] text-[#52525B]">
                            {service.shortDescription}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </Container>
          </motion.div>
        ) : null}

        {activeMenu === "about" ? (
          <motion.div
            id="mega-menu-about"
            role="region"
            aria-label="About DVCT mega menu"
            initial={reduced ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
            animate={reduced ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-3 hidden max-w-[1100px] rounded-3xl border border-[#E4E4E7] bg-white text-[#0A0A0C] shadow-[0_24px_64px_rgba(0,0,0,0.28)] lg:block"
          >
            <Container className="py-7">
              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-5">
                  <KineticGrid className="h-full min-h-[200px] p-6 text-white">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <span className="inline-block rounded-full bg-[var(--color-accent)] px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-white">
                          DVCT
                        </span>
                        <h3 className="mt-4 font-heading text-[21px] font-bold text-white">
                          The technology division of Digital Vigyapan.
                        </h3>
                        <p className="mt-2 font-body text-[13px] leading-[1.55] text-[#D4D4D8]">
                          Combining clear product thinking with practical
                          software engineering to build dependable digital
                          systems.
                        </p>
                      </div>
                    </div>
                  </KineticGrid>
                </div>

                <div className="col-span-7 grid grid-cols-2 content-center gap-4">
                  <Link
                    href="/about"
                    onClick={closeAllMenus}
                    className="group rounded-2xl border border-[#E4E4E7] bg-[#FAFAFB] p-6 transition-all hover:border-[var(--color-accent)]/50 hover:bg-white"
                  >
                    <p className="font-heading text-[16px] font-bold text-[#0A0A0C] group-hover:text-[var(--color-accent)]">
                      About DVCT
                    </p>
                    <p className="mt-1.5 font-body text-[13px] leading-[1.5] text-[#52525B]">
                      How we approach discovery, architecture and delivery.
                    </p>
                  </Link>
                  <Link
                    href="/technologies"
                    onClick={closeAllMenus}
                    className="group rounded-2xl border border-[#E4E4E7] bg-[#FAFAFB] p-6 transition-all hover:border-[var(--color-accent)]/50 hover:bg-white"
                  >
                    <p className="font-heading text-[16px] font-bold text-[#0A0A0C] group-hover:text-[var(--color-accent)]">
                      Technology ecosystem
                    </p>
                    <p className="mt-1.5 font-body text-[13px] leading-[1.5] text-[#52525B]">
                      Tools and platforms chosen for reliability and fit.
                    </p>
                  </Link>
                </div>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
