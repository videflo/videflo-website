import type { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { SharedTapePlayer } from "@/components/share/SharedTapePlayer";
import { CampaignAppStoreLink } from "@/components/ui/CampaignAppStoreLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { appStore, googlePlay, site } from "@/config/site";
import { GOOGLE_PLAY_URL, inviteStoreFor } from "@/lib/inviteStore";
import { SHARE_TOKEN, fetchSharePlaylist, shareAppLink } from "@/lib/sharePlaylist";

/**
 * **A Tape shared with a link** (Send to Family, owner decisions Dec 14, 2026).
 *
 * Anyone with the link watches the whole Tape here, as one continuous memory, with no app and no account. It is
 * watch-only: nothing on this page changes the Tape. One link per Tape; it never expires; the owner turning it off
 * stops it at once (the function answers `not_found`), and turning it on again makes a new link.
 *
 * *Add my video* is the way in for the people who were there: get Videflo, then open this Tape in the app, which
 * offers *Ask [host] to join*. The host approves. Nobody joins from this page.
 *
 * ## Why the app does not claim these links
 *
 * `/t/*` is deliberately absent from `apple-app-site-association` and from the Android app's verified links. A
 * share link is for watching, and most people who get one already have Videflo or soon will: if the app claimed
 * the link, tapping it would open Ask to join instead of the Tape. *Add my video* opens the app on purpose, with
 * the app's own scheme.
 *
 * ## What it does not show
 *
 * No owner name, no account, no Recording titles, no per-Recording list. The preview card is generic: a link pasted
 * into a group chat must not put a family's Tape title in every preview fetcher's cache. The app's *Share Link* sends
 * its own card — who shared, which Tape, its cover — made on the iPhone and carried by Messages; this page's card is
 * the same design without them (`../preview-card/route.tsx`).
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "A Tape shared with you",
  description: `Watch a Tape shared with you on ${site.name}.`,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  referrer: "no-referrer",
  metadataBase: new URL(site.url),
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `A Tape shared with you on ${site.name}`,
    description: "Watch it in your browser. No app needed.",
    images: [{ url: "/t/preview-card", width: 1200, height: 630, alt: `A Tape on ${site.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `A Tape shared with you on ${site.name}`,
    description: "Watch it in your browser. No app needed.",
    images: ["/t/preview-card"],
  },
};

export default async function SharedTapePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  if (!SHARE_TOKEN.test(token)) notFound();

  const [playlist, requestHeaders] = await Promise.all([fetchSharePlaylist(token), headers()]);
  const phone = inviteStoreFor(requestHeaders.get("user-agent"));

  if (playlist.status !== "ok") {
    return (
      <Section>
        <Container className="max-w-xl text-center">
          <Eyebrow className="justify-center">Shared Tape</Eyebrow>
          <h1 className="text-ink mt-4 text-3xl font-semibold tracking-tight">
            {playlist.status === "not_found"
              ? "This link isn’t available any more"
              : "This Tape couldn’t be loaded"}
          </h1>
          <p className="text-ink-muted mt-4 text-lg">
            {playlist.status === "not_found"
              ? "The person who shared it may have turned the link off. Ask them for a new one."
              : "Check your connection and try again in a moment."}
          </p>
        </Container>
      </Section>
    );
  }

  const title = playlist.tape.title?.trim() || "A Videflo Tape";
  const recorded = formatRecordedDate(playlist.tape.date_recorded);

  return (
    <Section>
      <Container className="max-w-3xl">
        <div className="text-center">
          <Eyebrow className="justify-center">Shared with you</Eyebrow>
          <h1 className="text-ink mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h1>
          {recorded && <p className="text-ink-muted mt-2">{recorded}</p>}
        </div>

        <div className="mt-8">
          <SharedTapePlayer token={token} initial={playlist} />
        </div>

        <AddMyVideo token={token} phone={phone} />
      </Container>
    </Section>
  );
}

function AddMyVideo({ token, phone }: { token: string; phone: "appStore" | "googlePlay" | null }) {
  return (
    <section aria-labelledby="add-my-video" className="border-line bg-card mx-auto mt-12 max-w-xl rounded-2xl border p-6 sm:p-8">
      <h2 id="add-my-video" className="text-ink text-xl font-semibold">
        Were you there? Add your videos.
      </h2>
      <p className="text-ink-muted mt-2">
        Get {site.name}, then ask to join this Tape. When they say yes, your videos become part of it.
      </p>

      {phone === null ? (
        <p className="text-ink-soft mt-5 font-medium">Open this link on your phone to add your videos.</p>
      ) : (
        <ol className="mt-6 space-y-5">
          <li>
            <p className="text-ink font-semibold">1. Get {site.name}</p>
            <p className="text-ink-muted mt-1 text-[0.9375rem]">Free to start. Skip this if you have it.</p>
            <div className="mt-3">
              {phone === "appStore" ? (
                <CampaignAppStoreLink
                  newTab
                  className="focus-visible:outline-gold-mark inline-block rounded-[0.55rem] outline-offset-4 focus-visible:outline-2"
                >
                  <Image src="/brand/app-store-badge.svg" alt={appStore.badgeAlt} width={144} height={48} unoptimized className="block h-12 w-auto" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </CampaignAppStoreLink>
              ) : (
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-visible:outline-gold-mark inline-block rounded-[0.55rem] outline-offset-4 focus-visible:outline-2"
                >
                  <Image src="/brand/google-play-badge.png" alt={googlePlay.badgeAlt} width={564} height={168} unoptimized className="block h-12 w-auto" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </li>
          <li>
            <p className="text-ink font-semibold">2. Sign in, then come back to this page</p>
          </li>
          <li>
            <p className="text-ink font-semibold">3. Ask to join</p>
            <a href={shareAppLink(token)} className={`${buttonStyles.primary} mt-3 inline-block px-6 py-3 text-base`}>
              Add my video
            </a>
            <p className="text-ink-muted mt-2 text-[0.9375rem]">Opens this Tape in {site.name}.</p>
          </li>
        </ol>
      )}
    </section>
  );
}

/** "December 13, 2026", from the server's date (YYYY-MM-DD), read as a calendar date with no time zone shift. */
function formatRecordedDate(value: string | null): string | null {
  const match = value?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return null;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(date);
}
