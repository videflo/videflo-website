"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { SharePlaylist } from "@/lib/sharePlaylist";

type Ready = Extract<SharePlaylist, { status: "ok" }>;

/**
 * **One Tape, played as one memory.** Every Recording plays in order on one timeline; there is no list, no picker
 * and no per-Recording control, as in the apps.
 *
 * Two `<video>` elements take turns: while one plays, the other loads the next Recording, so a seam is a swap of
 * elements rather than a fresh load. The media addresses expire (about 15 minutes), so the playlist is re-read
 * shortly before that, and once more if an address fails mid-Tape; playback resumes where it was.
 */
export function SharedTapePlayer({ token, initial }: { token: string; initial: Ready }) {
  const [playlist, setPlaylist] = useState<Ready>(initial);
  const items = useMemo(() => playlist.recordings.filter((r) => r.url), [playlist]);
  const [durations, setDurations] = useState<number[]>(() => items.map((r) => r.duration ?? 0));
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState<0 | 1>(0);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  /** The two elements, which Recording each holds, and whether a failed address was already re-read. */
  const media = useRef<{
    el: [HTMLVideoElement | null, HTMLVideoElement | null];
    loaded: [number | null, number | null];
    retried: boolean;
    /** The slot on screen, set before it plays: its play/pause events arrive before React re-renders. */
    active: 0 | 1;
  }>({ el: [null, null], loaded: [null, null], retried: false, active: 0 });
  const video = (slot: 0 | 1) => media.current.el[slot];

  const portrait = playlist.tape.orientation !== "landscape";
  const total = durations.reduce((a, b) => a + b, 0);
  const before = durations.slice(0, index).reduce((a, b) => a + b, 0);
  const position = Math.min(total, before + time);

  const refresh = useCallback(async (): Promise<Ready | null> => {
    try {
      const response = await fetch(`/t/${token}/playlist`, { cache: "no-store" });
      const next = (await response.json()) as SharePlaylist;
      if (next.status === "ok") {
        setPlaylist(next);
        return next;
      }
      if (next.status === "not_found") setProblem("This link isn’t available any more.");
    } catch {
      /* offline: the next attempt tries again */
    }
    return null;
  }, [token]);

  // Fresh addresses two minutes before the current ones expire.
  useEffect(() => {
    const id = window.setTimeout(refresh, Math.max(60, playlist.expiresIn - 120) * 1000);
    return () => window.clearTimeout(id);
  }, [playlist, refresh]);

  /** Puts Recording [i] into slot [slot] at [at] seconds, unless it is already there. */
  const load = useCallback(
    (slot: 0 | 1, i: number, at = 0, force = false) => {
      const v = video(slot);
      const url = items[i]?.url;
      if (!v || !url) return;
      if (force || media.current.loaded[slot] !== i) {
        media.current.loaded[slot] = i;
        v.src = url;
        v.load();
      }
      if (at > 0) v.currentTime = at;
    },
    [items],
  );

  // The visible slot holds the current Recording; the other one prepares the next.
  useEffect(() => {
    load(active, index);
    const other = (active === 0 ? 1 : 0) as 0 | 1;
    if (index + 1 < items.length) load(other, index + 1);
  }, [active, index, items, load]);

  const play = useCallback(() => {
    const v = video(active);
    if (!v) return;
    setStarted(true);
    setEnded(false);
    v.play().catch(() => setPlaying(false));
  }, [active]);

  const advance = useCallback(() => {
    if (index + 1 >= items.length) {
      setPlaying(false);
      setEnded(true);
      return;
    }
    const other = (active === 0 ? 1 : 0) as 0 | 1;
    load(other, index + 1);
    video(active)?.pause();
    media.current.active = other;
    setActive(other);
    setIndex(index + 1);
    setTime(0);
    const next = video(other);
    if (next) {
      next.currentTime = 0;
      next.play().catch(() => setPlaying(false));
    }
  }, [active, index, items.length, load]);

  /** Seek on the Tape's one timeline. */
  const seek = useCallback(
    (seconds: number) => {
      let rest = Math.max(0, Math.min(seconds, total - 0.05));
      let target = 0;
      while (target < durations.length - 1 && rest >= durations[target]) {
        rest -= durations[target];
        target += 1;
      }
      const wasPlaying = playing;
      if (target === index) {
        const v = video(active);
        if (v) v.currentTime = rest;
      } else {
        video(active)?.pause();
        load(active, target, rest);
        setIndex(target);
        if (wasPlaying) window.setTimeout(() => video(active)?.play().catch(() => setPlaying(false)), 0);
      }
      setTime(rest);
      setEnded(false);
    },
    [active, durations, index, load, playing, total],
  );

  const onError = useCallback(async () => {
    if (media.current.retried) {
      setProblem("This part of the Tape couldn’t play. Try again in a moment.");
      return;
    }
    media.current.retried = true;
    const at = video(active)?.currentTime ?? 0;
    const fresh = await refresh();
    if (!fresh) return;
    const url = fresh.recordings.filter((r) => r.url)[index]?.url;
    const v = video(active);
    if (v && url) {
      media.current.loaded[active] = index;
      v.src = url;
      v.load();
      v.currentTime = at;
      if (playing) v.play().catch(() => setPlaying(false));
    }
  }, [active, index, playing, refresh]);

  if (items.length === 0) {
    return (
      <p className="text-ink-muted bg-card border-line rounded-2xl border p-8 text-center">
        This Tape&rsquo;s videos aren&rsquo;t ready to watch yet. Try again a little later.
      </p>
    );
  }

  const toggle = () => {
    const v = video(active);
    if (!v) return;
    if (ended) {
      seek(0);
      play();
    } else if (v.paused) play();
    else v.pause();
  };

  return (
    <figure
      className="mx-auto w-full"
      // The whole picture and its controls fit on a phone screen: a portrait Tape is as wide as 70% of the screen's
      // height allows, so it keeps its 9:16 shape instead of being cropped by a height cap.
      style={{ maxWidth: portrait ? "min(100%, 28rem, calc(70svh * 9 / 16))" : "min(100%, calc(70svh * 16 / 9))" }}
    >
      <div
        className={`relative w-full overflow-hidden rounded-3xl bg-black shadow-[0_24px_60px_-24px_rgb(0_0_0/0.45)] ${portrait ? "aspect-[9/16]" : "aspect-video"}`}
      >
        {([0, 1] as const).map((slot) => (
          <video
            key={slot}
            ref={(node) => { media.current.el[slot] = node; }}
            playsInline
            preload="auto"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-150 ${slot === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
            aria-hidden={slot !== active}
            onClick={toggle}
            onLoadedMetadata={(e) => {
              const i = media.current.loaded[slot];
              const d = e.currentTarget.duration;
              if (i !== null && Number.isFinite(d) && d > 0)
                setDurations((all) => (Math.abs((all[i] ?? 0) - d) < 0.25 ? all : all.map((v, k) => (k === i ? d : v))));
            }}
            onTimeUpdate={(e) => {
              if (slot === media.current.active) setTime(e.currentTarget.currentTime);
            }}
            onPlay={() => slot === media.current.active && setPlaying(true)}
            onPlaying={() => slot === media.current.active && setPlaying(true)}
            onPause={() => slot === media.current.active && setPlaying(false)}
            onEnded={() => slot === active && advance()}
            onError={() => slot === active && onError()}
          />
        ))}

        {/* The cover, cropped like the apps' (a video poster cannot be cropped), until the Tape first plays. */}
        {!started && playlist.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={playlist.cover} alt="" aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
        )}

        {/* The apps' stamp line (owner, Dec 15, 2026, option A): "DEC 15 2026 · 10:11 PM · videflo", bottom-left, the
            Recording's own time where it was filmed. The wordmark is left out when the Tape's owner is Premium and
            turned it off (wordmark1). */}
        <StampLine recording={items[index]} showWordmark={playlist.tape.show_wordmark} />

        {(!playing || ended) && (
          <button
            type="button"
            onClick={toggle}
            className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/30"
            aria-label={ended ? "Watch again" : started ? "Play" : "Play Tape"}
          >
            <span className="bg-cream/95 text-ink flex h-20 w-20 items-center justify-center rounded-full shadow-lg">
              {ended ? <ReplayIcon /> : <PlayIcon />}
            </span>
          </button>
        )}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={toggle}
          className="text-ink hover:bg-card flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <PauseIcon /> : <PlayIcon small />}
        </button>
        <span className="text-ink-muted w-12 text-right text-sm tabular-nums">{clock(position)}</span>
        <input
          type="range"
          min={0}
          max={Math.max(total, 0.1)}
          step={0.1}
          value={position}
          onChange={(e) => seek(Number(e.currentTarget.value))}
          className="accent-gold h-2 flex-1 cursor-pointer"
          aria-label="Position in the Tape"
          aria-valuetext={`${clock(position)} of ${clock(total)}`}
        />
        <span className="text-ink-muted w-12 text-sm tabular-nums">{clock(total)}</span>
      </div>
      {problem && <p className="text-ink-soft mt-3 text-center">{problem}</p>}
    </figure>
  );
}

/** "DEC 15 2026 · 10:11 PM" in the zone the Recording was filmed in, as the apps draw it. */
export function oneLineStamp(capturedAt: string | null, utcOffsetSeconds: number | null): string | null {
  if (!capturedAt) return null;
  const at = new Date(capturedAt);
  if (Number.isNaN(at.getTime())) return null;
  const local = new Date(at.getTime() + (utcOffsetSeconds ?? 0) * 1000);
  const month = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"][local.getUTCMonth()];
  const hours = local.getUTCHours();
  const minutes = String(local.getUTCMinutes()).padStart(2, "0");
  return `${month} ${local.getUTCDate()} ${local.getUTCFullYear()} · ${hours % 12 || 12}:${minutes} ${hours < 12 ? "AM" : "PM"}`;
}

function StampLine({ recording, showWordmark }: { recording: { captured_at: string | null; utc_offset_seconds: number | null } | undefined; showWordmark: boolean }) {
  const stamp = recording ? oneLineStamp(recording.captured_at, recording.utc_offset_seconds) : null;
  if (!stamp && !showWordmark) return null;
  return (
    <div className="pointer-events-none absolute bottom-[4%] left-[4%] flex max-w-[92%] items-baseline gap-[0.35em] text-[11px] font-semibold tracking-[0.5px] whitespace-nowrap text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.5)] sm:text-[13px]">
      {stamp && <span>{stamp}</span>}
      {stamp && showWordmark && <span aria-hidden>·</span>}
      {showWordmark && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/videflo-wordmark-on-video.svg" alt="Videflo" className="h-[1.1em] w-auto drop-shadow-[0_1px_2px_rgb(0_0_0/0.55)]" />
      )}
    </div>
  );
}

function clock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`;
}

function PlayIcon({ small = false }: { small?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={small ? "h-5 w-5" : "ml-1 h-9 w-9"} fill="currentColor">
      <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="currentColor">
      <rect x="6" y="4" width="4" height="16" rx="1" />
      <rect x="14" y="4" width="4" height="16" rx="1" />
    </svg>
  );
}

function ReplayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </svg>
  );
}
