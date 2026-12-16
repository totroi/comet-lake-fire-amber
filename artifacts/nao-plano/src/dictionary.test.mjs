import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  adviseDictionary,
  floorLog2,
  headroom,
  lowerBoundFires,
  phiAtLeast,
  regime,
  tradeoffEpsilon,
} from "./dictionary.mjs";

test("floor log and the trade-off exponent match the paper's A_d", () => {
  assert.equal(floorLog2(1n), 0n);
  assert.equal(floorLog2(64n), 6n);
  assert.equal(floorLog2(2n ** 20n), 20n);
  const oneProbe = tradeoffEpsilon(1);
  assert.equal(oneProbe.underflow, false);
  assert.equal(oneProbe.epsilon, 10 / 160 ** 2);
  assert.equal(oneProbe.epsilon, 1 / 2560);
  assert.equal(tradeoffEpsilon(4).underflow, true);
  assert.equal(tradeoffEpsilon(4).epsilon, 0);
});

test("a million 64-bit keys is the long regime, and Theorem 6.3 does not fire", () => {
  assert.equal(regime(2n ** 20n, 64n), "long");
  assert.equal(lowerBoundFires(2n ** 20n, 64n), false);
  const measured = headroom(2n ** 20n, 64n);
  assert.ok(Math.abs(measured.phi - 20 / 6) < 1e-12);
  const advice = adviseDictionary({ n: 2n ** 20n, wordBits: 64, dynamic: true });
  assert.equal(advice.structure, "fusion");
  assert.equal(advice.seed, "none");
  assert.equal(advice.constantTime, "construction");
});

test("universe N^2 at 2^32 keys is middle, and still below the explicit lower bound", () => {
  assert.equal(regime(2n ** 32n, 64n), "middle");
  assert.equal(lowerBoundFires(2n ** 32n, 64n), false);
  const advice = adviseDictionary({ n: 2n ** 32n, wordBits: 64, dynamic: true });
  assert.equal(advice.structure, "not-forbidden");
  assert.equal(advice.constantTime, "not-at-this-size");
  assert.equal(advice.seed, "existing-quantity-only");
  assert.equal(advice.hotPath, "do-not-rebuild-per-insert");
});

test("an authored table is baked even in the middle regime", () => {
  const advice = adviseDictionary({ n: 2n ** 32n, wordBits: 64, dynamic: false });
  assert.equal(advice.regime, "middle");
  assert.equal(advice.structure, "bake-static");
  assert.equal(advice.hotPath, "read-baked");
  assert.equal(advice.seed, "none");
});

test("short keys take a trie and a too-small universe is refused", () => {
  assert.equal(regime(2n ** 20n, 24n), "short");
  assert.equal(adviseDictionary({ n: 2n ** 20n, wordBits: 24, dynamic: true }).structure, "trie");
  assert.equal(regime(100n, 3n), "universe-too-small");
  assert.equal(adviseDictionary({ n: 100, wordBits: 3, dynamic: true }).structure, "refuse");
});

test("phiAtLeast is monotone in the bound and 64-bit words stay under 2^32", () => {
  assert.equal(phiAtLeast(2n ** 100n, 1024n, 2n), true);
  assert.equal(phiAtLeast(2n ** 20n, 64n, 2n ** 32n), false);
  assert.equal(lowerBoundFires(2n ** 20n, 64n), false);
});

test("the checked-in examples match adviseDictionary", () => {
  const entities = JSON.parse(readFileSync(new URL("../examples/dictionary-entities.json", import.meta.url), "utf8"));
  const loot = JSON.parse(readFileSync(new URL("../examples/dictionary-loot.json", import.meta.url), "utf8"));
  assert.equal(adviseDictionary(entities).structure, "fusion");
  assert.equal(adviseDictionary(loot).structure, "bake-static");
});

