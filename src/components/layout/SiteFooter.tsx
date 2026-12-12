import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import { contact, footerNav, googlePlay, site, socials } from "@/config/site";
import { FooterAppStoreLink } from "./FooterAppStoreLink";

export function SiteFooter() {
  // Evaluated when the page is rendered/built, so the year never goes stale in
  // source. Re-deploys pick up the new year automatically.
  const year = new Date().getFullYear();

  return (
    <footer className="border-line bg-shell text-ink border-t">
      <Container>
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:gap-20">
          <div className="max-w-sm">
            <Wordmark withSubtitle />
            <p className="font-display text-ink mt-6 text-xl leading-snug font-semibold">
              {site.tagline}
            </p>
            <p className="text-ink-muted mt-4 text-sm leading-relaxed">
              Questions, feedback, or trouble with the app? Write to us. A
              person reads every message.
            </p>
            <a
              href={`mailto:${contact.supportEmail}`}
              className="text-ink hover:text-ink-muted mt-3 inline-block text-sm font-semibold underline decoration-1 underline-offset-4 transition-colors"
            >
              {contact.supportEmail}
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:gap-16">
            <nav aria-labelledby="footer-nav-heading">
              <h2
                id="footer-nav-heading"
                className="text-ink-faint text-[0.6875rem] font-semibold tracking-[0.22em] uppercase"
              >
                Videflo
              </h2>
              <ul className="mt-5 flex flex-col gap-3.5">
                {/* Text links, not badges: Apple allows one App Store badge
                    per layout, and the page's badges sit higher up. Google
                    Play matches Apple's text link (owner, Dec 12, 2026). */}
                <FooterAppStoreLink />
                {googlePlay.url ? (
                  <li>
                    <a
                      href={googlePlay.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink hover:text-ink-muted text-sm font-semibold transition-colors"
                    >
                      {googlePlay.downloadLabel}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ) : null}
                {footerNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-ink-muted hover:text-ink text-sm transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {socials.length > 0 ? (
              <nav aria-labelledby="footer-social-heading">
                <h2
                  id="footer-social-heading"
                  className="text-ink-faint text-[0.6875rem] font-semibold tracking-[0.22em] uppercase"
                >
                  Elsewhere
                </h2>
                <ul className="mt-5 flex flex-col gap-3.5">
                  {socials.map((social) => (
                    <li key={social.href}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-muted hover:text-ink text-sm transition-colors"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>
        </div>

        <div className="border-line text-ink-faint flex flex-col gap-4 border-t py-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>{site.brandPhrase}</p>
        </div>
      </Container>
    </footer>
  );
}
