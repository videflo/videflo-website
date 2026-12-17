/**
 * **Send to Family: the watch page's one data source** (share1, owner decisions Dec 14, 2026).
 *
 * A share link is `https://videflo.com/t/<token>`: 64 lowercase hex characters, one link per Tape, watch-only. The
 * page asks Videflo's `share-playlist` Edge Function, which takes the token and answers with the Tape's title and
 * its Recordings as sealed, short-lived media addresses (about 15 minutes). Nothing here can change a Tape, and
 * nothing here learns who owns it.
 *
 * The function's address is production's, except on a Vercel **preview** deployment, which is the website's dev:
 * there it is the development project's, and *Add my video* opens the development app (`videflo-dev`), so a link made
 * in Videflo Dev plays (owner, Dec 15, 2026: "deploy the web page to dev"). `SHARE_PLAYLIST_URL` and
 * `SHARE_APP_SCHEME` override both for a local preview. Neither is a secret.
 */
export const SHARE_TOKEN = /^[0-9a-f]{64}$/;

const PRODUCTION_PLAYLIST_URL =
  "https://kpugkbeyrnbvoxejudia.supabase.co/functions/v1/share-playlist";
const DEVELOPMENT_PLAYLIST_URL =
  "https://wppzfnzulwbxuqyqoshc.supabase.co/functions/v1/share-playlist";

/** Vercel sets this on the server; only `production` serves videflo.com. */
const isPreviewDeployment = () => process.env.VERCEL_ENV === "preview";

export function sharePlaylistUrl(): string {
  return (
    process.env.SHARE_PLAYLIST_URL ||
    (isPreviewDeployment() ? DEVELOPMENT_PLAYLIST_URL : PRODUCTION_PLAYLIST_URL)
  );
}

/** The app's own scheme for *Add my video*: `videflo://t/<token>` opens Ask to join in an installed app. */
export function shareAppLink(token: string): string {
  const scheme =
    process.env.SHARE_APP_SCHEME === "videflo-dev" || isPreviewDeployment() ? "videflo-dev" : "videflo";
  return `${scheme}://t/${token}`;
}

export type SharedRecording = {
  url: string | null;
  duration: number | null;
  captured_at: string | null;
  utc_offset_seconds: number | null;
};

export type SharedTape = {
  title: string | null;
  orientation: string | null;
  date_recorded: string | null;
  /** wordmark1: false only when the Tape's owner is Premium and turned the wordmark off. */
  show_wordmark: boolean;
};

export type SharePlaylist =
  | {
      status: "ok";
      expiresIn: number;
      tape: SharedTape;
      cover: string | null;
      recordings: SharedRecording[];
    }
  | { status: "not_found" }
  | { status: "failed" };

/** Never cached: every answer carries addresses that expire, and a link turned off must stop at once. */
export async function fetchSharePlaylist(token: string): Promise<SharePlaylist> {
  if (!SHARE_TOKEN.test(token)) return { status: "not_found" };
  try {
    const response = await fetch(sharePlaylistUrl(), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    if (response.status === 404) return { status: "not_found" };
    if (!response.ok) return { status: "failed" };
    const body = (await response.json()) as {
      status?: string;
      expires_in?: number;
      tape?: SharedTape;
      cover?: string | null;
      recordings?: SharedRecording[];
    };
    if (body.status !== "ok" || !body.tape || !Array.isArray(body.recordings)) return { status: "failed" };
    return {
      status: "ok",
      expiresIn: typeof body.expires_in === "number" ? body.expires_in : 900,
      tape: {
        title: body.tape.title ?? null,
        orientation: body.tape.orientation ?? null,
        date_recorded: body.tape.date_recorded ?? null,
        show_wordmark: body.tape.show_wordmark !== false,
      },
      cover: typeof body.cover === "string" ? body.cover : null,
      recordings: body.recordings.map((r) => ({
        url: typeof r.url === "string" ? r.url : null,
        duration: typeof r.duration === "number" && r.duration > 0 ? r.duration : null,
        captured_at: r.captured_at ?? null,
        utc_offset_seconds: r.utc_offset_seconds ?? null,
      })),
    };
  } catch {
    return { status: "failed" };
  }
}
