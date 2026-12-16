/**
 * Closed machinery for a non-flat integer.
 * Formulas are locked by src/quantity.test.mjs.
 * Fontaine's p-adic xi is not computed here.
 * The Beal preprint is not a bound: only the order classification is.
 */

export function valuation(n, prime) {
  const value = nonNegativeInteger(n, "n");
  const p = primeInteger(prime);
  if (value === 0n) {
    throw new Error("valuation: n = 0 has no finite valuation in this instrument");
  }
  let v = 0n;
  let x = value;
  while (x % p === 0n) {
    x /= p;
    v += 1n;
  }
  return v;
}

/** d/dp (p^m) = m * p^(m-1). m = 0 returns 0. */
export function primeDerivative(prime, exponent) {
  const p = primeInteger(prime);
  const m = BigInt(exponentInteger(exponent));
  if (m === 0n) return 0n;
  return m * p ** (m - 1n);
}

/**
 * The second layer lights when the derivative is still divisible by the prime.
 * Simple prime (m = 1): derivative is 1, dark.
 * Power (m >= 2): derivative is m*p^(m-1), lit.
 * Order 3 and order >= 4 both light. orderClass separates them.
 */
export function secondLayerLights(prime, exponent) {
  const p = primeInteger(prime);
  const derivative = primeDerivative(p, exponent);
  return derivative !== 0n && derivative % p === 0n;
}

/**
 * Class of the exponent, not of rarity.
 * simple (1) does not light the second layer.
 * doubled (2) lights, and is not yet 4-full.
 * order-three (3) lights, and costs when the prime is >= 5.
 * four-or-more (>= 4) lights and is the closed layer.
 */
export function orderClass(exponent) {
  const m = exponentInteger(exponent);
  if (m === 0) return "absent";
  if (m === 1) return "simple";
  if (m === 2) return "doubled";
  if (m === 3) return "order-three";
  return "four-or-more";
}

/**
 * Prime >= 5 at exact order 3.
 * In the paper this is the local predicate inside a chosen pair of a
 * primitive sum: each such prime costs O(log p), while the losses at 2
 * and at 3 stay bounded. It is not a height bound and it does not
 * compute that cost.
 */
export function orderThreeCosts(prime, exponent) {
  const p = primeInteger(prime);
  return p >= 5n && exponentInteger(exponent) === 3;
}

/** Every present prime has exponent >= r. An empty list is 1: no prime fails. */
export function isRFull(layers, r) {
  const minimum = exponentInteger(r);
  if (minimum < 1) throw new Error("isRFull: r >= 1");
  return layerList(layers).every((item) => item.exponent >= minimum);
}

/**
 * Powerful: every prime occurs at least twice. The empty list is 1, which is powerful.
 * This is 2-full. It is not "order ≥ 4", and it is not "a perfect power".
 */
export function isPowerful(layers) {
  return isRFull(layers, 2);
}

const POWERFUL_GAP_EXPONENT = 1 - 3 / Math.sqrt(10);

function log2Of(n) {
  const value = nonNegativeInteger(n, "n");
  if (value === 0n) throw new Error("log2Of: n >= 1");
  if (value <= 2n ** 53n) return Math.log2(Number(value));
  const floor = value.toString(2).length - 1;
  const shift = BigInt(floor - 52);
  return Math.log2(Number(value >> shift)) + Number(shift);
}

/**
 * Erdős–Mollin–Walsh, as stated on 14 December 2026.
 * If n-d, n, and n+d are powerful and n > d > 0, then d ≥ 3 and
 * d > n^(1 - 3/√10) / 52. This function does not search and does not prove that.
 * For every n a game can store, the second bound is below 3, so the rule that binds
 * is the step: d = 1 and d = 2 are impossible. Two neighbors (8 and 9) are allowed.
 */
export function powerfulProgression(n, d) {
  const value = nonNegativeInteger(n, "n");
  const step = nonNegativeInteger(d, "d");
  if (step < 1n || value <= step) {
    throw new Error("powerfulProgression: n > d > 0");
  }
  const logGap = POWERFUL_GAP_EXPONENT * log2Of(value) - Math.log2(52);
  const stepForbidden = step <= 2n;
  const belowPaperGap = log2Of(step) <= logGap;
  let paperMinGap = null;
  if (value <= 2n ** 53n) {
    paperMinGap = Number(value) ** POWERFUL_GAP_EXPONENT / 52;
  }
  return {
    n: value,
    d: step,
    stepOneOrTwoForbidden: stepForbidden,
    paperMinGap,
    belowPaperGap: stepForbidden || belowPaperGap,
    binding: stepForbidden || (paperMinGap !== null && paperMinGap < 3) ? "step" : "paper-gap",
  };
}


/**
 * Every prime other than 3 has exponent >= 4.
 * Prime 3 may have any exponent. This is the paper's hypothesis for
 * "at most one exponent equal to 3", not the theorem M < 2^57.
 */
export function fourFullExceptThree(layers) {
  return layerList(layers).every((item) => item.prime === 3 || item.exponent >= 4);
}

export function classifyLayer(prime, exponent) {
  const p = primeInteger(prime);
  const m = exponentInteger(exponent);
  return {
    prime: Number(p),
    exponent: m,
    class: orderClass(m),
    secondLayer: secondLayerLights(p, m),
    orderThreeCosts: orderThreeCosts(p, m),
  };
}

/**
 * The next window reads frequency p*u: the same input, not a loose frequency.
 * The preprint's numeric intervals are not copied.
 */
export function pairedFrequency(prime, u) {
  const p = primeInteger(prime);
  if (typeof u !== "number" || !Number.isFinite(u) || u <= 0) {
    throw new Error("pairedFrequency: u > 0");
  }
  return Number(p) * u;
}

/** One period modulo q recovers one residue digit. */
export function residueDigit(n, q) {
  const value = nonNegativeInteger(n, "n");
  const modulus = primeInteger(q);
  return value % modulus;
}

/**
 * True when n and m look alike modulo 2^q and are not the same integer.
 * The difference is then a multiple of 2^q: the large integer error a coarse
 * window misses. A float is the other error, and it is not an argument here.
 * Identity is n === m. The window is not identity.
 */
export function hiddenDyadicGap(n, m, q) {
  const left = nonNegativeInteger(n, "n");
  const right = nonNegativeInteger(m, "m");
  const exponent = exponentInteger(q);
  if (exponent < 1) throw new Error("hiddenDyadicGap: q >= 1");
  const modulus = 1n << BigInt(exponent);
  return left !== right && left % modulus === right % modulus;
}


/**
 * Multiplication gate of two order-1 windows.
 * (z1 + xi y1)(z2 + xi y2) = z1 z2 + xi (z1 y2 + y1 z2) + xi^2 y1 y2.
 * xi is an integer scale declared by the game.
 */
export function jet(z1, y1, z2, y2, xi = 1n) {
  const a = BigInt(z1);
  const b = BigInt(y1);
  const c = BigInt(z2);
  const d = BigInt(y2);
  const scale = BigInt(xi);
  if (scale <= 0n) throw new Error("jet: xi must be a positive integer");
  return {
    value: a * c,
    first: scale * (a * d + b * c),
    second: scale * scale * b * d,
  };
}

/** z > 0. Bosonic mean 1/(e^z - 1). Fermionic mean 1/(e^z + 1). */
export function meanOccupation(z, law) {
  if (typeof z !== "number" || !Number.isFinite(z) || z <= 0) {
    throw new Error("meanOccupation: z > 0");
  }
  const ez = Math.exp(z);
  if (law === "bosonic") return 1 / (ez - 1);
  if (law === "fermionic") return 1 / (ez + 1);
  throw new Error("meanOccupation: unknown law");
}

/**
 * Deterministic reading. Does not use Math.random.
 * temperature 0: visible only.
 * temperature > 0: shifts visible by a stable sign of n, seed, and layers.
 */
export function deterministicReading(quantity, index = 0) {
  const q = validateQuantity(quantity);
  const base = q.visible;
  if (q.temperature === 0 || q.reading === "coarse") {
    return { visible: base, digit: null, secondLayer: secondLayerFlags(q), orders: ordersOf(q) };
  }
  const digit = q.modulus == null ? null : residueDigit(q.n, q.modulus);
  const sign = stableSign(q, index);
  const shift = Math.round(q.temperature * 2 * sign);
  return {
    visible: base + shift,
    digit,
    secondLayer: secondLayerFlags(q),
    orders: ordersOf(q),
  };
}

/**
 * Cost of sharing an index: half the convex-hull perimeter
 * times log2 of the number of possible values.
 */
export function wireCost(points, possibleValues) {
  if (!Number.isInteger(possibleValues) || possibleValues < 2) {
    throw new Error("wireCost: possibleValues >= 2");
  }
  if (!Array.isArray(points) || points.length === 0) return 0;
  const hull = convexHull(points);
  return 0.5 * perimeter(hull) * Math.log2(possibleValues);
}

export function validateQuantity(quantity) {
  if (quantity == null || typeof quantity !== "object") {
    throw new Error("quantity: record missing");
  }
  const id = quantity.id;
  if (typeof id !== "string" || !/^[a-z0-9]+(\.[a-z0-9]+)*$/.test(id)) {
    throw new Error("quantity: invalid id");
  }
  if (!Number.isInteger(quantity.visible)) {
    throw new Error("quantity: visible must be an integer");
  }
  if (quantity.occupation !== "bosonic" && quantity.occupation !== "fermionic") {
    throw new Error("quantity: invalid occupation");
  }
  if (!unitInterval(quantity.temperature)) {
    throw new Error("quantity: temperature outside [0, 1]");
  }
  if (!["coarse", "window", "jet"].includes(quantity.reading)) {
    throw new Error("quantity: invalid reading");
  }
  if (typeof quantity.exact !== "boolean") {
    throw new Error("quantity: exact must be a boolean");
  }

  if (quantity.exact) {
    const n = nonNegativeInteger(quantity.n, "n");
    if (n === 0n) throw new Error("quantity: exact n must be positive");
    if (typeof quantity.seed !== "string" || quantity.seed.length === 0) {
      throw new Error("quantity: seed required when exact");
    }
    assertLayersMatch(n, quantity.layers);
  } else if (quantity.layers != null) {
    throw new Error("quantity: a non-exact boundary does not carry layers");
  }

  if (quantity.reading === "window" || quantity.reading === "jet") {
    primeInteger(quantity.modulus);
    if (!quantity.exact) throw new Error("quantity: window and jet require exact");
  }
  if (quantity.reading === "jet") {
    const xi = quantity.xi ?? 1;
    if (!Number.isInteger(xi) || xi <= 0) throw new Error("quantity: invalid xi");
  }

  return quantity;
}

export function layerProduct(layers) {
  assertLayerShape(layers);
  let product = 1n;
  for (const layer of layers) {
    product *= primeInteger(layer.prime) ** BigInt(layer.exponent);
  }
  return product;
}

function ordersOf(quantity) {
  if (!quantity.layers) return [];
  return quantity.layers.map((item) => classifyLayer(item.prime, item.exponent));
}

function secondLayerFlags(quantity) {
  return ordersOf(quantity).filter((item) => item.secondLayer).map((item) => item.prime);
}

function assertLayersMatch(n, layers) {
  assertLayerShape(layers);
  const product = layerProduct(layers);
  if (product !== n) {
    throw new Error(`quantity: layer product ${product} is not n ${n}`);
  }
  const primes = layers.map((item) => item.prime);
  if (new Set(primes).size !== primes.length) {
    throw new Error("quantity: repeated prime in layers");
  }
}

function assertLayerShape(layers) {
  if (!Array.isArray(layers) || layers.length === 0) {
    throw new Error("quantity: layers required");
  }
  for (const item of layers) {
    primeInteger(item.prime);
    exponentInteger(item.exponent);
  }
}

function layerList(layers) {
  if (layers == null) return [];
  if (!Array.isArray(layers)) throw new Error("layers: list missing");
  if (layers.length === 0) return [];
  assertLayerShape(layers);
  return layers;
}

function stableSign(quantity, index) {
  const text = `${quantity.seed}|${quantity.n}|${quantity.visible}|${index}|${JSON.stringify(quantity.layers)}`;
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return ((hash >>> 0) % 3) - 1;
}

function unitInterval(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 1;
}

function nonNegativeInteger(value, name) {
  if (typeof value === "bigint") {
    if (value < 0n) throw new Error(`${name} is negative`);
    return value;
  }
  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`${name} must be a non-negative integer`);
  }
  return BigInt(value);
}

function primeInteger(value) {
  const p = typeof value === "bigint" ? value : BigInt(value);
  if (p < 2n) throw new Error("prime or modulus < 2");
  if (!isPrime(p)) throw new Error(`not a prime: ${p}`);
  return p;
}

function isPrime(p) {
  if (p < 2n) return false;
  if (p === 2n || p === 3n) return true;
  if (p % 2n === 0n || p % 3n === 0n) return false;
  for (let i = 5n; i * i <= p; i += 6n) {
    if (p % i === 0n || p % (i + 2n) === 0n) return false;
  }
  return true;
}

function exponentInteger(exponent) {
  if (typeof exponent === "bigint") {
    if (exponent < 0n || exponent > BigInt(Number.MAX_SAFE_INTEGER)) {
      throw new Error("exponent out of safe range");
    }
    return Number(exponent);
  }
  if (!Number.isInteger(exponent) || exponent < 0) {
    throw new Error("invalid exponent");
  }
  return exponent;
}

function convexHull(points) {
  const pts = points.map((point) => {
    if (!Array.isArray(point) || point.length !== 2) {
      throw new Error("wireCost: invalid point");
    }
    const [x, y] = point;
    if (typeof x !== "number" || typeof y !== "number") {
      throw new Error("wireCost: invalid coordinate");
    }
    return [x, y];
  });
  const unique = [];
  const seen = new Set();
  for (const [x, y] of pts) {
    const key = `${x},${y}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push([x, y]);
    }
  }
  unique.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (unique.length <= 1) return unique;

  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const p of unique) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }
  const upper = [];
  for (let i = unique.length - 1; i >= 0; i -= 1) {
    const p = unique[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

function perimeter(hull) {
  if (hull.length <= 1) return 0;
  let total = 0;
  for (let i = 0; i < hull.length; i += 1) {
    const a = hull[i];
    const b = hull[(i + 1) % hull.length];
    total += Math.hypot(b[0] - a[0], b[1] - a[1]);
  }
  return total;
}
