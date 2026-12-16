import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  classifyLayer,
  deterministicReading,
  fourFullExceptThree,
  hiddenDyadicGap,
  isPowerful,
  isRFull,
  jet,
  layerProduct,
  meanOccupation,
  orderClass,
  orderThreeCosts,
  pairedFrequency,
  powerfulProgression,
  primeDerivative,
  residueDigit,
  secondLayerLights,
  validateQuantity,
  valuation,
  wireCost,
} from "./quantity.mjs";

test("derivative follows the power rule and separates a simple prime from a power", () => {
  assert.equal(primeDerivative(5, 1), 1n);
  assert.equal(primeDerivative(5, 2), 10n);
  assert.equal(primeDerivative(5, 3), 75n);
  assert.equal(secondLayerLights(5, 1), false);
  assert.equal(secondLayerLights(5, 2), true);
  assert.equal(secondLayerLights(5, 3), true);
  assert.equal(secondLayerLights(2, 0), false);
});

test("valuation is the exponent and the digit is one period's residue", () => {
  assert.equal(valuation(12, 2), 2n);
  assert.equal(valuation(12, 3), 1n);
  assert.equal(valuation(12, 5), 0n);
  assert.equal(residueDigit(12, 5), 2n);
  assert.equal(residueDigit(12 + 5 * 9, 5), 2n);
});

test("jet reads the value and the cross term", () => {
  const read = jet(3, 1, 4, 2, 1);
  assert.deepEqual(read, { value: 12n, first: 10n, second: 2n });
});

test("occupation: a boson diverges as cost cools, a fermion stays below 1/2", () => {
  const warmBoson = meanOccupation(4, "bosonic");
  const coldBoson = meanOccupation(0.1, "bosonic");
  const fermion = meanOccupation(1, "fermionic");
  assert.ok(warmBoson > 0 && warmBoson < 0.02);
  assert.ok(coldBoson > warmBoson);
  assert.ok(fermion > 0 && fermion < 0.5);
  assert.throws(() => meanOccupation(0, "bosonic"));
});

test("wire cost is half the perimeter times log2 of the value count", () => {
  const square = [
    [0, 0],
    [2, 0],
    [2, 1],
    [0, 1],
  ];
  const cost = wireCost(square, 16);
  assert.ok(Math.abs(cost - 0.5 * 6 * 4) < 1e-9);
  assert.equal(wireCost([[1, 1], [1, 1]], 8), 0);
});

test("reading is stable and the loot example separates prime 2 from prime 3", () => {
  const loot = JSON.parse(readFileSync(new URL("../examples/loot.json", import.meta.url), "utf8"));
  validateQuantity(loot);
  assert.deepEqual(
    loot.layers.filter((item) => secondLayerLights(item.prime, item.exponent)).map((item) => item.prime),
    [2],
  );
  const a = deterministicReading(loot, 0);
  const b = deterministicReading(loot, 0);
  assert.deepEqual(a, b);
  assert.deepEqual(a.secondLayer, [2]);
  assert.equal(a.digit, 2n);
});

test("repository examples validate and the layer product is n", () => {
  for (const name of ["loot.json", "terrain.json", "render-boundary.json"]) {
    const quantity = JSON.parse(readFileSync(new URL(`../examples/${name}`, import.meta.url), "utf8"));
    validateQuantity(quantity);
    if (quantity.exact) assert.equal(layerProduct(quantity.layers), BigInt(quantity.n));
  }
});

test("order 3 and order >= 4 both light the second layer and are not the same class", () => {
  assert.equal(orderClass(1), "simple");
  assert.equal(orderClass(2), "doubled");
  assert.equal(orderClass(3), "order-three");
  assert.equal(orderClass(4), "four-or-more");
  assert.equal(secondLayerLights(5, 3), true);
  assert.equal(secondLayerLights(5, 4), true);
  assert.equal(orderThreeCosts(5, 3), true);
  assert.equal(orderThreeCosts(5, 4), false);
  assert.equal(orderThreeCosts(3, 3), false);
  assert.equal(orderThreeCosts(2, 3), false);
  assert.equal(isRFull([{ prime: 2, exponent: 2 }, { prime: 3, exponent: 1 }], 2), false);
  assert.equal(isRFull([{ prime: 2, exponent: 4 }], 4), true);
  assert.equal(isRFull([], 4), true);
  assert.equal(fourFullExceptThree([{ prime: 2, exponent: 4 }, { prime: 3, exponent: 1 }]), true);
  assert.equal(fourFullExceptThree([{ prime: 2, exponent: 4 }, { prime: 5, exponent: 3 }]), false);
  assert.equal(fourFullExceptThree([{ prime: 3, exponent: 3 }]), true);
  assert.equal(pairedFrequency(2, 1), 2);
  assert.equal(pairedFrequency(3, 1.25), 3.75);

  const loose = JSON.parse(readFileSync(new URL("../examples/order-three.json", import.meta.url), "utf8"));
  validateQuantity(loose);
  const classes = loose.layers.map((item) => classifyLayer(item.prime, item.exponent));
  assert.deepEqual(
    classes.map((item) => [item.prime, item.class, item.secondLayer, item.orderThreeCosts]),
    [
      [2, "four-or-more", true, false],
      [5, "order-three", true, true],
    ],
  );
});

test("a disguised flat number is rejected", () => {
  assert.throws(() =>
    validateQuantity({
      id: "item.flat",
      n: 12,
      visible: 1,
      layers: [{ prime: 2, exponent: 1 }],
      occupation: "bosonic",
      temperature: 0,
      reading: "coarse",
      exact: true,
      seed: "x",
    }),
  );
  assert.throws(() =>
    validateQuantity({
      id: "render.fake",
      visible: 1,
      layers: [{ prime: 2, exponent: 1 }],
      occupation: "bosonic",
      temperature: 0,
      reading: "coarse",
      exact: false,
    }),
  );
});

test("8 and 9 are powerful neighbors; a step of 1 or 2 is not a triple", () => {
  assert.equal(isPowerful([{ prime: 2, exponent: 3 }]), true);
  assert.equal(isPowerful([{ prime: 3, exponent: 2 }]), true);
  assert.equal(isPowerful([]), true);
  assert.equal(isPowerful([{ prime: 2, exponent: 1 }, { prime: 5, exponent: 1 }]), false);
  assert.equal(orderClass(3) !== "four-or-more", true);
  const adjacent = powerfulProgression(9, 1);
  assert.equal(adjacent.stepOneOrTwoForbidden, true);
  assert.equal(adjacent.binding, "step");
  assert.ok(adjacent.paperMinGap < 3);
  assert.equal(powerfulProgression(9, 2).stepOneOrTwoForbidden, true);
  const wider = powerfulProgression(2 ** 20, 4);
  assert.equal(wider.stepOneOrTwoForbidden, false);
  assert.equal(wider.belowPaperGap, false);
  assert.equal(wider.binding, "step");
  const huge = powerfulProgression(2n ** 200n, 4n);
  assert.equal(huge.paperMinGap, null);
  assert.equal(huge.belowPaperGap, true);
  assert.equal(huge.binding, "paper-gap");
  assert.equal(powerfulProgression(2n ** 200n, 1000n).belowPaperGap, false);
});

test("a window modulo 2^q is not identity", () => {
  assert.equal(hiddenDyadicGap(5, 13, 3), true);
  assert.equal(hiddenDyadicGap(5, 5, 3), false);
  assert.equal(hiddenDyadicGap(5, 6, 3), false);
  assert.throws(() => hiddenDyadicGap(5, 13, 0));
});
