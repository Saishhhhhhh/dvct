import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-[var(--color-paper)] py-20 sm:py-28">
      <Container>
        <div className="max-w-[600px]">
          <p className="font-body text-[14px] font-semibold uppercase tracking-[0.05em] text-[var(--color-teal)]">
            404 — Page not found
          </p>
          <h1 className="type-interior-h1 mt-3 text-[var(--color-ink)]">
            This page is not available yet.
          </h1>
          <p className="type-lead mt-4 text-[var(--color-body)]">
            In Phase 1, the homepage is ready for design review. Interior
            capability, work and contact routes will be built in Phase 2 after
            homepage sign-off.
          </p>
          <div className="mt-8">
            <Button href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to homepage
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
