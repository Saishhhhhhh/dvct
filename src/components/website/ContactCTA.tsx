import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function ContactCTA() {
  return (
    <section className="bg-[var(--color-accent)] py-20 text-white lg:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <p className="font-heading text-[13px] font-bold uppercase tracking-[0.1em] text-white/85">
              Start a conversation
            </p>
            <h2 className="type-h2 mt-3 text-white">
              Let&apos;s turn your next idea into a working product.
            </h2>
            <p className="type-lead mt-4 text-white/90">
              Share your requirements, constraints or product goals to start a
              focused engineering conversation.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex h-[54px] items-center justify-center gap-2.5 rounded-[var(--radius-control)] bg-[#0A0A0A] px-8 font-heading text-[15px] font-bold uppercase tracking-[0.04em] text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-black"
            >
              Discuss a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
