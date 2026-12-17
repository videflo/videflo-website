// Times on the watch page, drawn the way the apps draw them.
//
// A Recording filmed in Videflo carries the UTC offset it was filmed at, and the stamp uses it, so everyone sees the
// time on the clock where it happened. A video added from a phone's gallery carries no zone (the apps store none and
// let the viewing phone's zone present it), and neither does the Tape's own date. For those, the server cannot know
// the viewer's zone, so these functions return null until they are given one: the page draws nothing on the server
// and the viewer's own time once in the browser — never UTC first and a correction after (S6, Dec 16, 2026).

const MONTHS = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

/** Parses an instant from the API: ISO 8601, or PostgreSQL's "YYYY-MM-DD HH:MM:SS[.ffffff]+HH[:MM]". */
export function parseInstant(value: string | null | undefined): Date | null {
  if (!value) return null;
  let text = value.trim().replace(" ", "T");
  text = text.replace(/([+-]\d{2})$/, "$1:00");
  const at = new Date(text);
  return Number.isNaN(at.getTime()) ? null : at;
}

/** The browser's offset east of UTC, in seconds, at that instant (daylight saving included). */
export function viewerOffsetSeconds(at: Date): number {
  return -at.getTimezoneOffset() * 60;
}

/**
 * "DEC 15 2026 · 10:11 PM". The Recording's own offset wins; without one, the viewer's offset is used; with neither
 * (on the server, for a gallery video), null — draw nothing rather than a time in somebody else's zone.
 */
export function oneLineStamp(
  capturedAt: string | null,
  utcOffsetSeconds: number | null,
  viewerOffset: number | null = null,
): string | null {
  const at = parseInstant(capturedAt);
  if (!at) return null;
  const offset = utcOffsetSeconds ?? viewerOffset;
  if (offset === null || offset === undefined) return null;
  const local = new Date(at.getTime() + offset * 1000);
  const hours = local.getUTCHours();
  const minutes = String(local.getUTCMinutes()).padStart(2, "0");
  return `${MONTHS[local.getUTCMonth()]} ${local.getUTCDate()} ${local.getUTCFullYear()} · ${hours % 12 || 12}:${minutes} ${hours < 12 ? "AM" : "PM"}`;
}

/**
 * "December 16, 2026". A plain calendar date (YYYY-MM-DD) is shown as written, anywhere. An instant is a moment, not a
 * day: it needs the viewer's offset, and without one (on the server) the answer is null.
 */
export function recordedDateLabel(
  value: string | null,
  viewerOffset: number | null = null,
): string | null {
  if (!value) return null;
  const format = (ms: number) =>
    new Intl.DateTimeFormat("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(ms));
  const plain = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (plain)
    return format(
      Date.UTC(Number(plain[1]), Number(plain[2]) - 1, Number(plain[3])),
    );
  const at = parseInstant(value);
  if (!at || viewerOffset === null || viewerOffset === undefined) return null;
  return format(at.getTime() + viewerOffset * 1000);
}
