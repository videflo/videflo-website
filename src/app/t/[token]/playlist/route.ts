import { fetchSharePlaylist } from "@/lib/sharePlaylist";

/**
 * The watch page's refresh: fresh media addresses before the old ones expire, or after one fails. Same answer as
 * the page itself, never cached, never indexed.
 */
export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const playlist = await fetchSharePlaylist(token);
  const status = playlist.status === "ok" ? 200 : playlist.status === "not_found" ? 404 : 503;
  return Response.json(playlist, {
    status,
    headers: { "cache-control": "no-store", "x-robots-tag": "noindex, nofollow" },
  });
}
