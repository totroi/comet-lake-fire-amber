import assert from "node:assert/strict";
import test from "node:test";
import { fineStructureClaim, withinSlack } from "./fine-structure.mjs";

test("the file's expression sits inside its own slack and is not the target", () => {
  const claim = fineStructureClaim();
  assert.equal(claim.inside, true);
  assert.ok(claim.gap < 0.1);
  assert.ok(claim.gap > 0.05);
  assert.notEqual(claim.value, claim.target);
});

test("a stabilizer is a declared target, not 137.036", () => {
  assert.equal(withinSlack(3, 3.04, 0.05).inside, true);
  assert.equal(withinSlack(3, 4, 0.05).inside, false);
  assert.throws(() => withinSlack(1, 1, 0));
});
