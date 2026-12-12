/**
 * Where an invitation link sends a phone that does not have Videflo yet
 * (owner, Dec 11, 2026): straight to its store. An iPhone or iPad goes to the
 * App Store, an Android phone to Google Play, anything else (a computer, a link
 * preview fetcher) stays on the invitation page.
 *
 * Only reached when the app is NOT installed: with Videflo installed, iOS
 * (apple-app-site-association) and Android (verified App Links) open the app
 * before any request reaches this site.
 *
 * The invitation secret never goes with the visitor: the store URL is fixed.
 */
export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.videflo.app";

export type InviteStore = "appStore" | "googlePlay" | null;

/**
 * A link-preview fetcher must see the invitation page and its card, never a
 * store: a preview built from the Play Store listing would replace Videflo's
 * card. Several fetchers identify as a phone (Apple's Messages fetcher reads
 * "Macintosh … facebookexternalhit … Twitterbot"; others carry "Android"), so
 * they are recognised by their own tokens before the phone check runs.
 */
const PREVIEW_FETCHER =
  /facebookexternalhit|Facebot|Twitterbot|WhatsApp|TelegramBot|Slackbot|Discordbot|LinkedInBot|SkypeUriPreview|Google-PageRenderer|GoogleOther|Googlebot|Google-Read-Aloud|Snapchat|Pinterest|redditbot|Iframely|Embedly|bot\b|crawler|spider|preview/i;

export function inviteStoreFor(
  userAgent: string | null | undefined,
): InviteStore {
  const ua = userAgent ?? "";
  if (PREVIEW_FETCHER.test(ua)) return null;
  // Android first: some Android browsers also mention "iPhone"-like tokens in
  // compatibility strings, never the reverse.
  if (/Android/i.test(ua)) return "googlePlay";
  if (/\b(iPhone|iPad|iPod)\b/.test(ua)) return "appStore";
  return null;
}
