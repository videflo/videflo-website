/* eslint-disable @next/next/no-img-element -- Satori (ImageResponse) draws plain <img>; next/image does not exist inside it. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/**
 * The link-preview card every invitation shows in Messages (owner, Dec 11,
 * 2026: "match the designs like today on the app UI"). It restates the app's
 * own Tape join confirmation (`InviteJoinSheet` / `InviteSheetStyle.swift`):
 * `InviteWarmBackground`'s cream with a gold tint from the top, and the two
 * `InviteFilmStrip`s (sea and sunset) tilted behind an `InviteGoldRing` that
 * holds the Videflo app icon. Every colour is `VidefloTheme`'s, restated,
 * because Satori cannot read Swift.
 *
 * **Art only, no words** (Apple, "Best Practices for Link Previews in
 * Messages": a preview image should not contain text). Messages sets the
 * page's `og:title` and `og:description` beneath the image itself, so the
 * words live in the invite page's metadata, not here. The same art is bundled
 * in the iOS app (`InviteLinkPreviewArt`) for the share sheet's ready-made
 * preview, so the two always match.
 *
 * **At a fixed address with no invite code in it.** Every invitation points at
 * this one image, so a preview fetcher, a CDN log or an image cache never sees
 * an invitation secret. For the same reason it names no person and no Tape:
 * the page never reads the code, so it cannot know either.
 */
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

/** `VidefloTheme.Colors`, light. */
const theme = {
  background: "#F4EFE6",
  card: "#FBF8F2",
  accent: "#E6B85C",
  accentDeep: "#C9974A",
  accentLight: "#EEC06A",
};

/** `InviteFilmStrip`. */
const film = {
  base: "#8A6237",
  sprocket: "#FBEBD0",
  sea: [
    ["#A9D3E0", "#5E9BB2"],
    ["#8FC3D3", "#3E7C94"],
    ["#F3DDB0", "#CFA76A"],
  ],
  sunset: [
    ["#F6B26B", "#E8755A"],
    ["#F7D9A2", "#D8A866"],
    ["#F9E3B8", "#E9B970"],
  ],
};

const file = (path: string) => readFile(join(process.cwd(), path));

/** One tilted film strip, scaled from the app's 58 × 74 point strip. */
function FilmStrip({
  frames,
  rotate,
  left,
}: {
  frames: string[][];
  rotate: number;
  left: number;
}) {
  const holes = Array.from({ length: 10 });
  const sprockets = (side: "left" | "right") => (
    <div
      style={{
        position: "absolute",
        top: 6,
        [side]: 8,
        display: "flex",
        flexDirection: "column",
        gap: 7,
      }}
    >
      {holes.map((_, i) => (
        <div
          key={i}
          style={{
            width: 8,
            height: 11,
            borderRadius: 2,
            background: film.sprocket,
          }}
        />
      ))}
    </div>
  );
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: 64,
        width: 150,
        height: 192,
        display: "flex",
        borderRadius: 14,
        background: film.base,
        transform: `rotate(${rotate}deg)`,
        boxShadow: "0 12px 26px rgba(90, 62, 34, 0.28)",
        overflow: "hidden",
      }}
    >
      {sprockets("left")}
      {sprockets("right")}
      <div
        style={{
          position: "absolute",
          left: 28,
          right: 28,
          top: 14,
          bottom: 14,
          display: "flex",
          flexDirection: "column",
          gap: 9,
        }}
      >
        {frames.map(([from, to], i) => (
          <div
            key={i}
            style={{
              flex: 1,
              borderRadius: 7,
              backgroundImage: `linear-gradient(135deg, ${from}, ${to})`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export async function GET() {
  const icon = `data:image/png;base64,${(
    await file("public/brand/videflo-app-icon.png")
  ).toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: theme.background,
      }}
    >
      {/* InviteWarmBackground: gold from the top, gone by the middle. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1200,
          height: 630,
          display: "flex",
          backgroundImage:
            "linear-gradient(180deg, rgba(230,184,92,0.32) 0%, rgba(230,184,92,0.10) 30%, rgba(230,184,92,0) 62%)",
        }}
      />

      {/* The art, centred: two film strips peeking out behind the gold ring
          that holds the Videflo icon. */}
      <div
        style={{
          position: "absolute",
          left: 365,
          top: 155,
          width: 470,
          height: 320,
          display: "flex",
        }}
      >
        <FilmStrip frames={film.sea} rotate={-12} left={10} />
        <FilmStrip frames={film.sunset} rotate={12} left={310} />
        {/* InviteGoldRing: gold-gradient ring, card fill, soft shadow. */}
        <div
          style={{
            position: "absolute",
            left: 105,
            top: 30,
            width: 260,
            height: 260,
            borderRadius: 999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundImage: `linear-gradient(135deg, ${theme.accentLight}, ${theme.accent}, ${theme.accentDeep})`,
            boxShadow: "0 18px 38px rgba(42, 33, 24, 0.16)",
          }}
        >
          <div
            style={{
              width: 248,
              height: 248,
              borderRadius: 999,
              background: theme.card,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={icon}
              alt=""
              width={176}
              height={176}
              style={{
                width: 176,
                height: 176,
                borderRadius: 40,
                boxShadow: "0 8px 18px rgba(42, 33, 24, 0.22)",
              }}
            />
          </div>
        </div>
      </div>
    </div>,
    {
      ...size,
      headers: { "Cache-Control": "public, max-age=86400, immutable" },
    },
  );
}
