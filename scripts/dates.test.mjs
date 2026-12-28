import assert from "node:assert/strict";
import test from "node:test";
import { formatDate, viennaDateKey } from "../src/lib/dates.ts";

test("calendar dates retain their day in both site languages", () => {
  assert.equal(formatDate("2024-02-29", "de"), "29. Februar 2024");
  assert.equal(formatDate("2024-02-29", "en"), "29 February 2024");
  assert.equal(formatDate("invalid", "en"), "\u2014");
});

test("Vienna midnight respects winter and summer offsets", () => {
  for (const [instant, expected] of [
    ["2026-12-31T22:59:59.999Z", "2026-12-31"],
    ["2026-12-31T23:00:00Z", "2027-01-01"],
    ["2026-03-29T22:00:00Z", "2026-03-30"],
    ["2026-10-25T22:00:00Z", "2026-10-25"],
  ]) {
    assert.equal(viennaDateKey(new Date(instant)), expected);
    assert.equal(formatDate(instant, "en"), formatDate(expected, "en"));
  }
  assert.match(formatDate("2026-03-29T01:30:00Z", "de", "timestamp"), /03:30/);
});
