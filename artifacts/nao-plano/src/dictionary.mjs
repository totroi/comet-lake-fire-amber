/**
 * Which dictionary a game may claim, from
 * Yingchareonthawornchai and Zuzic, arXiv:2612.15100
 * ("Constant-Time Dynamic Dictionaries Need Randomness", 9 December 2026).
 *
 * This file does not prove their theorems and does not probe cells.
 * It classifies one pair (N, word width) so an agent does not ban a
 * hash table the theorem does not reach, and does not promise worst-case
 * constant time where no construction in the paper applies.
 *
 * Headroom Φ = min(log2 N, w - log2 N) / log2 w, for a universe of 2^w keys.
 * Constant amortized time, deterministically, is possible if and only if
 * Φ = O(1), as a statement about a family of sizes. One pair does not
 * decide an O. The constructions are:
 *   static set  — Fredman–Komlós–Szemerédi, baked off the hot path
 *   short keys  — w ≤ log2 N + O(log log N), a trie
 *   long keys   — N ≤ w^O(1), a fusion tree
 * The explicit lower bound used here (their Theorem 6.3) assumes Φ ≥ 2^32.
 */

function positiveInteger(value, name) {
  if (typeof value === "number" && !Number.isInteger(value)) {
    throw new Error(`${name} must be an integer`);
  }
  const n = typeof value === "bigint" ? value : BigInt(value);
  if (n < 1n) throw new Error(`${name} must be a positive integer`);
  return n;
}

function slackInteger(value, name) {
  const n = positiveInteger(value, name);
  if (n > 64n) throw new Error(`${name} is a declared constant, not a second model`);
  return n;
}

/** floor(log2 n) for n ≥ 1. */
export function floorLog2(n) {
  const value = positiveInteger(n, "n");
  return BigInt(value.toString(2).length - 1);
}

function universeFits(n, wordBits) {
  const logN = floorLog2(n);
  if (wordBits > logN) return true;
  if (wordBits < logN) return false;
  return n === 1n << logN;
}

/**
 * Sufficient condition that Φ ≥ bound, using only integer logs.
 * True is trustworthy. False may be conservative near the boundary.
 */
export function phiAtLeast(n, wordBits, bound) {
  const N = positiveInteger(n, "n");
  const w = positiveInteger(wordBits, "wordBits");
  const bar = positiveInteger(bound, "bound");
  if (w < 2n || !universeFits(N, w)) return false;
  const logN = floorLog2(N);
  const logW = floorLog2(w);
  const threshold = bar * (logW + 1n);
  return logN >= threshold && w >= logN + 1n + threshold;
}

/** Their Theorem 6.3 needs Φ ≥ 2^32 before the stated probe lower bound applies. */
export function lowerBoundFires(n, wordBits) {
  return phiAtLeast(n, wordBits, 2n ** 32n);
}

/**
 * Float Φ when N and w fit in a safe Number. Null when they do not.
 * Not an equality key. The regime predicates do not read it.
 */
export function headroom(n, wordBits) {
  const N = positiveInteger(n, "n");
  const w = positiveInteger(wordBits, "wordBits");
  if (w < 2n) throw new Error("headroom: wordBits >= 2");
  const fits = universeFits(N, w);
  let phi = null;
  if (fits && N <= 2n ** 53n && w <= 2n ** 53n) {
    const logN = Math.log2(Number(N));
    const logW = Math.log2(Number(w));
    phi = Math.min(logN, Number(w) - logN) / logW;
  }
  return {
    n: N,
    wordBits: w,
    universeTooSmall: !fits,
    phi,
    floorLog2N: floorLog2(N),
    floorLog2W: floorLog2(w),
  };
}

/**
 * shortSlack and longSlack are the agent's declared stand-in for the paper's O.
 * Default 4. They are not a constant proved in the paper.
 *   short: w ≤ floor(log2 N) + shortSlack * floor(log2 floor(log2 N)) + 1
 *   long:  floor(log2 N) ≤ longSlack * floor(log2 w)
 */
export function regime(n, wordBits, options = {}) {
  const N = positiveInteger(n, "n");
  const w = positiveInteger(wordBits, "wordBits");
  if (w < 2n) throw new Error("regime: wordBits >= 2");
  if (!universeFits(N, w)) return "universe-too-small";
  const shortSlack = slackInteger(options.shortSlack ?? 4, "shortSlack");
  const longSlack = slackInteger(options.longSlack ?? 4, "longSlack");
  const logN = floorLog2(N);
  const logW = floorLog2(w);
  const logLog = logN <= 1n ? 0n : floorLog2(logN);
  const short = w <= logN + shortSlack * logLog + 1n;
  const long = logN <= longSlack * logW;
  if (short && long) return "either";
  if (short) return "short";
  if (long) return "long";
  return "middle";
}

/**
 * ε_d = 1 / (4 A_d), A_d = 160^(2^d) / 40, so ε_d = 10 / 160^(2^d).
 * Their trade-off: d-probe lookups force about N^{ε_d} cell changes.
 * The paper says this exponent is not tight. d ≥ 4 underflows in float64.
 */
export function tradeoffEpsilon(lookupProbes) {
  const d = positiveInteger(lookupProbes, "lookupProbes");
  if (d > 16n) throw new Error("tradeoffEpsilon: lookupProbes is a small depth, not a loop bound");
  if (d >= 4n) {
    return { probes: d, epsilon: 0, underflow: true };
  }
  const tower = 2 ** Number(d);
  const epsilon = 10 / 160 ** tower;
  return { probes: d, epsilon, underflow: false };
}

/**
 * What to build. `dynamic: false` is an authored set: always bake it.
 * A dynamic middle regime below Φ = 2^32 is not forbidden and is not a proof of O(1).
 */
export function adviseDictionary(input) {
  if (input == null || typeof input !== "object") {
    throw new Error("adviseDictionary: expected an object");
  }
  if (typeof input.dynamic !== "boolean") {
    throw new Error("adviseDictionary: dynamic must be true or false");
  }
  const measured = headroom(input.n, input.wordBits);
  const name = regime(input.n, input.wordBits, input);
  const fires = lowerBoundFires(input.n, input.wordBits);
  const base = {
    n: measured.n,
    wordBits: measured.wordBits,
    dynamic: input.dynamic,
    regime: name,
    phi: measured.phi,
    lowerBoundFires: fires,
  };
  if (measured.universeTooSmall) {
    return { ...base, structure: "refuse", constantTime: "universe-too-small", seed: "none", hotPath: "none" };
  }
  if (!input.dynamic) {
    return { ...base, structure: "bake-static", constantTime: "construction", seed: "none", hotPath: "read-baked" };
  }
  if (name === "short") {
    return { ...base, structure: "trie", constantTime: "construction", seed: "none", hotPath: "update-allowed" };
  }
  if (name === "long") {
    return { ...base, structure: "fusion", constantTime: "construction", seed: "none", hotPath: "update-allowed" };
  }
  if (name === "either") {
    return { ...base, structure: "trie-or-fusion", constantTime: "construction", seed: "none", hotPath: "update-allowed" };
  }
  if (fires) {
    return {
      ...base,
      structure: "not-constant",
      constantTime: "impossible-by-thm-6.3",
      seed: "existing-quantity-only",
      hotPath: "do-not-rebuild-per-insert",
    };
  }
  return {
    ...base,
    structure: "not-forbidden",
    constantTime: "not-at-this-size",
    seed: "existing-quantity-only",
    hotPath: "do-not-rebuild-per-insert",
  };
}
