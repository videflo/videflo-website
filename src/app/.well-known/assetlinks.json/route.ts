import { NextResponse } from "next/server";
import links from "./assetlinks.json";

// Android App Links for videflo.com/invite/…, the counterpart of
// apple-app-site-association. Served as JSON, cacheable, never gated.
export function GET() {
  return NextResponse.json(links, {
    headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=3600" },
  });
}
