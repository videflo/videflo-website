import Image from "next/image";
import { cn } from "@/lib/cn";
import {
  WORDMARK_COLORS,
  WORDMARK_PATHS,
  WORDMARK_VIEWBOX,
} from "./wordmarkPaths";

/**
 * The Videflo wordmark: the apps' W1 mark (owner-approved Dec 11, 2026).
 *
 * `vide` in the app's ink, `fl` in Videflo gold, and the record-button "o": a
 * gold ring around a record-red disc, the camera's own button. Drawn from the
 * same vector outlines the iOS and Android launch screens use (Nunito
 * ExtraBold), so the site and the app show one mark, not a font match.
 *
 * On dark surfaces only `vide` changes, to cream; the gold and the red are the
 * mark's own and stay. WCAG 1.4.3 exempts logotypes, and the mark is named
 * "Videflo" for assistive technology.
 *
 * The subtitle keeps its relaxed size: tracked uppercase needs ~10px to stay
 * readable.
 */
export function Wordmark({
  tone = "light",
  className,
  withIcon = false,
  withSubtitle = false,
}: {
  /** Surface the mark sits on. */
  tone?: "light" | "dark";
  className?: string;
  /** Shows the app icon to the left of the mark. */
  withIcon?: boolean;
  /** Adds the "LIFE IN TAPES" line beneath, as on the app launch screen. */
  withSubtitle?: boolean;
}) {
  const mark = (
    <span className="inline-flex flex-col items-start">
      <svg
        role="img"
        aria-label="Videflo"
        viewBox={WORDMARK_VIEWBOX}
        className="h-[17px] w-auto sm:h-[19px]"
      >
        <path
          d={WORDMARK_PATHS.vide}
          fill={tone === "dark" ? "var(--color-paper)" : WORDMARK_COLORS.ink}
        />
        <path d={WORDMARK_PATHS.fl} fill={WORDMARK_COLORS.gold} />
        <path d={WORDMARK_PATHS.ring} fill={WORDMARK_COLORS.gold} />
        <path d={WORDMARK_PATHS.disc} fill={WORDMARK_COLORS.red} />
      </svg>
      {withSubtitle ? (
        <span
          className={cn(
            "mt-2 font-sans text-[0.625rem] leading-none font-semibold tracking-[0.34em] uppercase",
            tone === "dark" ? "text-cream-faint" : "text-ink-faint",
          )}
        >
          Life in Tapes
        </span>
      ) : null}
    </span>
  );

  if (!withIcon) {
    return (
      <span className={cn("inline-flex flex-col items-start", className)}>
        {mark}
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {/*
        The icon source is full-bleed square artwork, exactly as iOS receives it,
        so the rounded corner has to be applied here. 22.37% is Apple's ratio for
        the app-icon mask; as a percentage it stays correct at any rendered size.
      */}
      <Image
        src="/brand/videflo-app-icon.png"
        alt=""
        aria-hidden="true"
        width={36}
        height={36}
        className={cn(
          "size-9 shrink-0 rounded-[22.37%]",
          tone === "dark" ? "ring-1 ring-white/10" : "ring-1 ring-black/5",
        )}
      />
      {mark}
    </span>
  );
}
