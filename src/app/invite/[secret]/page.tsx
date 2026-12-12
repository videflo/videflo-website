import type { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { CampaignAppStoreLink } from "@/components/ui/CampaignAppStoreLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { appStore, googlePlay, site } from "@/config/site";
import { GOOGLE_PLAY_URL, inviteStoreFor } from "@/lib/inviteStore";

/**
 * The fallback for a Videflo invitation link, and only the fallback.
 *
 * When Videflo is installed, iOS reads `/.well-known/apple-app-site-association`
 * and opens the app directly — this page is never rendered. It exists for the
 * one case the app cannot handle: a person who does not have Videflo yet.
 *
 * A link under `/invite/` is one of two things, and this page cannot tell which
 * (the app asks the server once the person is signed in): an invitation to add
 * to a Shared Tape, or an invitation to connect as Friends & Family. The copy
 * therefore says "invited on Videflo" rather than naming either.
 *
 * ## What it deliberately does not know
 *
 * The invitation secret is in the URL, and this page never reads it, renders it,
 * logs it, or sends it anywhere. It is a single-use credential for joining
 * somebody's private memory, and the only thing entitled to redeem it is the app
 * on the recipient's phone, after they have signed in.
 *
 * For the same reason there is no lookup. Naming the Tape or the person who sent
 * the invitation would mean a public endpoint that turns a secret into somebody's
 * display name and the title of their family memory — readable by anyone who
 * intercepted, forwarded or guessed a link. The text message the visitor is
 * holding already says who invited them and to what; this page does not need to
 * repeat it, and could not do so safely.
 *
 * ## Phones go straight to their store (owner, Dec 11, 2026)
 *
 * On an iPhone or iPad this page redirects to the App Store, and on Android to
 * Google Play (`src/lib/inviteStore.ts`). The page below is what a computer
 * sees. The redirect carries nothing from the URL.
 *
 * ## The step that makes it work
 *
 * Installing Videflo does not carry the invitation across: there is no install
 * attribution, deliberately. The invitation is still in the visitor's text, and
 * tapping it again after installing opens the app (iOS universal links, Android
 * verified App Links). So "go back to your text and tap the link again" is the
 * page's main instruction: a numbered step of its own, highlighted, with a
 * picture of what to tap, and repeated at the top for people who already have
 * the app.
 *
 * ## Google Play
 *
 * Videflo for Android is live on Google Play, so an Android visitor gets a real
 * link here. It is Videflo's own text button, not Google's badge artwork. The
 * site-wide `googlePlay.url` (header, home page, "Android coming soon") is a
 * separate change and is not switched on by this page.
 *
 * `params` is therefore accepted and ignored. Next.js requires the dynamic
 * segment for the route to exist at all; nothing reads it, which is the point.
 */
export const metadata: Metadata = {
  title: `You're invited`,
  description: `Someone invited you on ${site.name}.`,
  /*
    Never indexed. These URLs are private one-time links; a crawler following one
    would put it in a search index, and a search result for an invitation is an
    invitation handed to a stranger.
  */
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  /*
    The branded card Messages shows instead of the bare address (owner, Dec 11,
    2026). One fixed image with no invite code in its address, naming no person
    and no Tape: see `../preview-card/route.tsx`.
  */
  metadataBase: new URL(site.url),
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `You're invited to a Tape on ${site.name}`,
    description: "Add your videos. It's free to join.",
    images: [
      {
        url: "/invite/preview-card",
        width: 1200,
        height: 630,
        alt: `You're invited on ${site.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `You're invited to a Tape on ${site.name}`,
    description: "Add your videos. It's free to join.",
    images: ["/invite/preview-card"],
  },
};

/**
 * A phone without Videflo goes straight to its store (owner, Dec 11, 2026);
 * see `inviteStoreFor`. A computer, or anything unrecognised, sees the page.
 */
export default async function InvitePage() {
  const store = inviteStoreFor((await headers()).get("user-agent"));
  if (store === "appStore" && appStore.url) redirect(appStore.url);
  if (store === "googlePlay") redirect(GOOGLE_PLAY_URL);

  return (
    <Section>
      <Container className="max-w-xl">
        <Eyebrow>Invitation</Eyebrow>

        <h1 className="text-ink mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          You&rsquo;ve been invited on {site.name}
        </h1>

        <p className="text-ink-muted mt-5 text-lg">
          Someone wants to share memories with you on {site.name}, a private
          video archive kept by the few people who were actually there.
        </p>

        <div className="border-gold bg-card mt-6 flex gap-3 rounded-2xl border-2 p-4">
          <TapIcon />
          <p className="text-ink-soft text-[0.9375rem]">
            {/* Word for word the line in the invite text itself (owner, Dec 11, 2026). */}
            <span className="text-ink block font-semibold">
              New to {site.name}? Download it first, then come back to this text
              and tap Join.
            </span>
            That&rsquo;s what opens your invitation. Already have {site.name}?
            Tap Join in your text now.
          </p>
        </div>

        <ol className="mt-10 space-y-5">
          <Step number={1} title={`Get ${site.name}`}>
            <p className="text-ink-muted">For iPhone and Android.</p>
            <ul className="mt-4 flex flex-wrap items-center gap-4">
              <li>
                <CampaignAppStoreLink
                  newTab
                  className="focus-visible:outline-gold-mark block rounded-[0.55rem] outline-offset-4 focus-visible:outline-2"
                >
                  <Image
                    src="/brand/app-store-badge.svg"
                    alt={appStore.badgeAlt}
                    width={144}
                    height={48}
                    unoptimized
                    className="block h-12 w-auto"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </CampaignAppStoreLink>
              </li>
              <li>
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-visible:outline-gold-mark block rounded-[0.55rem] outline-offset-4 focus-visible:outline-2"
                >
                  <Image
                    src="/brand/google-play-badge.png"
                    alt={googlePlay.badgeAlt}
                    width={564}
                    height={168}
                    unoptimized
                    className="block h-12 w-auto"
                  />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </Step>

          <Step number={2} title="Sign in">
            <p className="text-ink-muted">
              Open {site.name}, sign in with Apple or Google, and set up your
              profile.
            </p>
          </Step>

          <Step
            number={3}
            title="Go back to your text and tap the link again"
            highlight
            id="return-to-text"
          >
            <p className="text-ink-soft">
              This is the step that opens your invitation. Installing{" "}
              {site.name} doesn&rsquo;t bring the invite with it, so return to
              the message you got and tap the same link once more. It opens
              right in {site.name}.
            </p>
            <MessagePicture />
          </Step>
        </ol>
      </Container>
    </Section>
  );
}

function Step({
  number,
  title,
  highlight = false,
  id,
  children,
}: {
  number: number;
  title: string;
  highlight?: boolean;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <li
      id={id}
      className={
        highlight
          ? "border-gold bg-card rounded-2xl border-2 p-6 shadow-[0_10px_30px_-12px_rgb(244_163_64/0.45)]"
          : "border-line bg-card rounded-2xl border p-6"
      }
    >
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={
            highlight
              ? "bg-gold text-on-gold flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
              : "bg-shell text-ink-soft flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
          }
        >
          {number}
        </span>
        <h2 className="text-ink text-lg font-semibold">
          <span className="sr-only">Step {number}: </span>
          {title}
        </h2>
      </div>
      <div className="mt-3">{children}</div>
    </li>
  );
}

/**
 * A drawing of the visitor's own text with the link to tap. Generic on
 * purpose: it never shows the visitor's real link, sender or Tape.
 */
function MessagePicture() {
  return (
    <div aria-hidden="true" className="bg-shell mt-5 rounded-xl p-4">
      <div className="bg-card text-ink-muted max-w-[17rem] rounded-2xl rounded-bl-md px-4 py-3 text-[0.9375rem] shadow-sm">
        You&rsquo;ve been invited to a Tape on {site.name}!
        <span className="text-ink decoration-gold mt-1 flex items-center gap-1.5 font-semibold underline decoration-2 underline-offset-4">
          videflo.com/invite/&hellip;
          <TapIcon className="size-5" />
        </span>
      </div>
      <p className="text-ink-faint mt-3 text-sm">
        Tap the link in your message.
      </p>
    </div>
  );
}

/** A pointing finger: "tap here". Decorative. */
function TapIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`text-gold shrink-0 ${className}`}
      fill="currentColor"
    >
      <path d="M8.5 2.75a1.25 1.25 0 0 1 2.5 0v6.1l3.9.78A2 2 0 0 1 16.5 11.6v1.4a5 5 0 0 1-5 5h-1.2a5 5 0 0 1-3.95-1.94L3.9 12.9a1.3 1.3 0 0 1 1.95-1.7l2.65 2.3Z" />
    </svg>
  );
}
