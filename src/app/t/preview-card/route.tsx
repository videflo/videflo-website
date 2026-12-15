/* eslint-disable @next/next/no-img-element -- Satori (ImageResponse) draws plain <img>; next/image does not exist inside it. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/**
 * The link-preview picture for a Tape's watch link when Messages fetches it from this site (a link pasted by hand).
 * The app's *Share Link* sends its own card instead, with the Tape's cover, made on the iPhone
 * (`TapeLinkPreviewArt`); this is the same design with a warm stand-in for the cover (owner, Dec 15, 2026: "make it
 * look consistent with the app ui").
 *
 * **At a fixed address, naming no person and no Tape**, like `/invite/preview-card`: a preview fetcher or an image
 * cache never sees a share token, a title or a face.
 */
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

export async function GET() {
  const wordmark = `data:image/svg+xml;base64,${(
    await readFile(join(process.cwd(), "public/brand/videflo-wordmark.svg"))
  ).toString("base64")}`;

  const play = `data:image/svg+xml;base64,${Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 50"><path d="M4 2.5 Q0 0 0 5 V45 Q0 50 4 47.5 L42 27.5 Q45 25 42 22.5 Z" fill="#191714"/></svg>',
  ).toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#F4EFE6",
        backgroundImage:
          "linear-gradient(180deg, rgba(230,184,92,0.32) 0%, rgba(230,184,92,0.10) 30%, rgba(230,184,92,0) 62%)",
      }}
    >
      <div
        style={{
          width: 640,
          height: 400,
          marginTop: 10,
          borderRadius: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "linear-gradient(135deg, #F6B26B, #E8755A)",
          boxShadow: "0 14px 44px rgba(42, 33, 24, 0.18)",
        }}
      >
        <div
          style={{
            width: 116,
            height: 116,
            borderRadius: 999,
            background: "rgba(251, 248, 242, 0.95)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 24px rgba(0, 0, 0, 0.18)",
          }}
        >
          {/* The play triangle, nudged right like SF Symbols' play.fill. */}
          <img src={play} alt="" width={44} height={50} style={{ marginLeft: 8 }} />
        </div>
      </div>
      <img src={wordmark} alt="" width={200} height={47} style={{ marginTop: 34 }} />
    </div>,
    {
      ...size,
      headers: { "Cache-Control": "public, max-age=86400, immutable" },
    },
  );
}
