import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";

/**
 * **A Share Link that leads nowhere** — turned off by its owner, never issued, or malformed. All three answer the
 * same page with HTTP 404, so the response says nothing about which tokens ever existed, and a revoked link drops out
 * of search results instead of living on as a 200 (S6 finding, Dec 16, 2026).
 */
export const metadata: Metadata = {
  title: "Link not available",
  robots: { index: false, follow: false },
};

export default function ShareLinkNotFound() {
  return (
    <Section>
      <Container className="max-w-xl text-center">
        <Eyebrow className="justify-center">Shared with you</Eyebrow>
        <h1 className="text-ink mt-4 text-3xl font-semibold tracking-tight">This link isn’t available any more</h1>
        <p className="text-ink-muted mt-4 text-lg">
          The person who shared it may have turned the link off. Ask them for a new one.
        </p>
      </Container>
    </Section>
  );
}
