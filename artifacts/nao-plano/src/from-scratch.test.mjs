import assert from "node:assert/strict";
import test from "node:test";
import { fnv1a32, fromScratch } from "./from-scratch.mjs";

test("FNV-1a 32-bit matches the written steps on an empty string", () => {
  assert.equal(fnv1a32(""), 2166136261n);
});

test("one world and one UTC day is one seed; the seed does not name a game", () => {
  const first = fromScratch("spawn.co/@ada/kiln", "2026-12-16");
  const again = fromScratch("spawn.co/@ada/kiln", "2026-12-16");
  const tomorrow = fromScratch("spawn.co/@ada/kiln", "2026-12-17");
  const other = fromScratch("spawn.co/@ada/shore", "2026-12-16");
  assert.deepEqual(first, again);
  assert.notEqual(first.n, tomorrow.n);
  assert.notEqual(first.n, other.n);
  assert.equal(first.game, "yours");
  assert.equal(first.seedText, "spawn.co/@ada/kiln|2026-12-16");
});

test("a missing world id is refused", () => {
  assert.throws(() => fromScratch("  ", "2026-12-16"));
  assert.throws(() => fromScratch("world", "16-12-2026"));
});
