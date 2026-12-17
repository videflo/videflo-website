// Regression tests for the watch page's times (S6 production test, Dec 16, 2026).
// Run: npm test   (Node 22.18+ strips the TypeScript types itself.)
//
// Found on production: a gallery video imported on Android at 2:10 PM MST showed "DEC 16 2026 · 9:10 PM" under a
// "December 17, 2026" heading, because the server drew zone-less times in UTC.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  oneLineStamp,
  parseInstant,
  recordedDateLabel,
} from "../src/lib/shareTime.ts";

const MST = -7 * 3600;
const SYDNEY = 11 * 3600;

test("a Recording's own offset wins, whoever is watching", () => {
  assert.equal(
    oneLineStamp("2026-12-16T21:10:00Z", MST),
    "DEC 16 2026 · 2:10 PM",
  );
  assert.equal(
    oneLineStamp("2026-12-16T21:10:00Z", MST, SYDNEY),
    "DEC 16 2026 · 2:10 PM",
  );
});

test("a gallery video (no offset) is drawn in the viewer's zone", () => {
  assert.equal(
    oneLineStamp("2026-12-16T21:10:00Z", null, MST),
    "DEC 16 2026 · 2:10 PM",
  );
  assert.equal(
    oneLineStamp("2026-12-16T21:10:00Z", null, SYDNEY),
    "DEC 17 2026 · 8:10 AM",
  );
});

test("a gallery video is never drawn in UTC on the server", () => {
  assert.equal(oneLineStamp("2026-12-16T21:10:00Z", null), null);
  assert.equal(oneLineStamp("2026-12-16T21:10:00Z", null, null), null);
});

test("an offset of zero is a real offset, not a missing one", () => {
  assert.equal(
    oneLineStamp("2026-12-16T21:10:00Z", 0, MST),
    "DEC 16 2026 · 9:10 PM",
  );
});

test("midnight and noon", () => {
  assert.equal(
    oneLineStamp("2026-12-17T07:00:00Z", MST),
    "DEC 17 2026 · 12:00 AM",
  );
  assert.equal(
    oneLineStamp("2026-12-16T19:05:00Z", MST),
    "DEC 16 2026 · 12:05 PM",
  );
});

test("the Tape's date: an instant needs the viewer's zone", () => {
  // The production Tape: created 8:28 PM MST on Dec 16, which is Dec 17 in UTC.
  assert.equal(
    recordedDateLabel("2026-12-17T03:28:08.378326+00:00", MST),
    "December 16, 2026",
  );
  assert.equal(
    recordedDateLabel("2026-12-17 03:28:08.378326+00", MST),
    "December 16, 2026",
  );
  assert.equal(
    recordedDateLabel("2026-12-17T03:28:08.378326+00:00", null),
    null,
  );
});

test("the Tape's date: a plain calendar date is shown as written, anywhere", () => {
  assert.equal(recordedDateLabel("2026-12-13"), "December 13, 2026");
  assert.equal(recordedDateLabel("2026-12-13", SYDNEY), "December 13, 2026");
});

test("parseInstant reads ISO and PostgreSQL forms, and refuses junk", () => {
  assert.equal(
    parseInstant("2026-12-17 03:28:08+00")?.toISOString(),
    "2026-12-17T03:28:08.000Z",
  );
  assert.equal(
    parseInstant("2026-12-17T03:28:08Z")?.toISOString(),
    "2026-12-17T03:28:08.000Z",
  );
  assert.equal(parseInstant("not a date"), null);
  assert.equal(parseInstant(null), null);
  assert.equal(oneLineStamp(null, MST), null);
});
