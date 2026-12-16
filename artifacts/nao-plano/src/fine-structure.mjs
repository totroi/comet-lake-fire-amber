/**
 * The claim in DULA2025/prime-inertia-engine FineStructure.lean
 * at b1b1aa76ec00adb1248479f8b47c9e54c5974ab8.
 *
 * dula_alpha_inv = (B * P) / (2π) + 1 / (π²/16)
 * B = 28.87, P = 29.4525, and the file asks that this sit within 0.1 of 137.036.
 *
 * This module evaluates that arithmetic. It does not measure α, and it does not
 * choose a game. A game that wants a stabilizer calls withinSlack on its own target.
 */

export const SPECTRAL_BUFFER = 28.87;
export const MAGIC_PEAK = 29.4525;
export const FINE_STRUCTURE_TARGET = 137.036;
export const FINE_STRUCTURE_SLACK = 0.1;

export function withinSlack(value, target, slack) {
  if (![value, target, slack].every((item) => typeof item === "number" && Number.isFinite(item))) {
    throw new Error("withinSlack: finite numbers");
  }
  if (slack <= 0) throw new Error("withinSlack: slack > 0");
  const gap = Math.abs(value - target);
  return { gap, inside: gap < slack };
}

export function fineStructureClaim() {
  const curvature = 16 / (Math.PI * Math.PI);
  const value = (SPECTRAL_BUFFER * MAGIC_PEAK) / (2 * Math.PI) + curvature;
  const lock = withinSlack(value, FINE_STRUCTURE_TARGET, FINE_STRUCTURE_SLACK);
  return {
    value,
    target: FINE_STRUCTURE_TARGET,
    slack: FINE_STRUCTURE_SLACK,
    curvature,
    buffer: SPECTRAL_BUFFER,
    peak: MAGIC_PEAK,
    ...lock,
  };
}
