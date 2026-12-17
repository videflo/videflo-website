"use client";

import {
  parseInstant,
  recordedDateLabel,
  viewerOffsetSeconds,
} from "@/lib/shareTime";
import { useHydrated } from "@/lib/useHydrated";

/**
 * The Tape's date under its title, in the viewer's own zone. The server draws a same-height blank line rather than a
 * date that would be a day off for anyone evening-side of UTC.
 */
export function RecordedDate({ value }: { value: string | null }) {
  const hydrated = useHydrated();
  const at = parseInstant(value);
  const label = recordedDateLabel(
    value,
    hydrated && at ? viewerOffsetSeconds(at) : null,
  );
  if (!value) return null;
  if (!label) {
    return (
      <p className="text-ink-muted mt-2" aria-hidden>
        &nbsp;
      </p>
    );
  }
  return <p className="text-ink-muted mt-2">{label}</p>;
}
