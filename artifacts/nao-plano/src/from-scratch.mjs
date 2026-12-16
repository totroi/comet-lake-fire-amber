/**
 * A shared seed for one Spawn world on one UTC day.
 * It does not choose the game. Savi does.
 * Same world id and same UTC date → the same seed on every machine.
 */

const FNV_OFFSET = 2166136261n;
const FNV_PRIME = 16777619n;
const MASK = 4294967295n;

/** FNV-1a, 32-bit, over UTF-8 bytes. Specified so an agent can repeat it by hand. */
export function fnv1a32(text) {
  const bytes = new TextEncoder().encode(String(text));
  let hash = FNV_OFFSET;
  for (const byte of bytes) {
    hash ^= BigInt(byte);
    hash = (hash * FNV_PRIME) & MASK;
  }
  return hash;
}

function requireDate(utcDate) {
  if (typeof utcDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(utcDate)) {
    throw new Error("fromScratch: utcDate is YYYY-MM-DD in UTC");
  }
  return utcDate;
}

function requireWorld(worldId) {
  const id = String(worldId ?? "").trim();
  if (!id) throw new Error("fromScratch: worldId is the Spawn world id or play URL");
  return id;
}

/**
 * @param {string} worldId Spawn world id, or the play URL if that is all Savi can read
 * @param {string} utcDate YYYY-MM-DD
 */
export function fromScratch(worldId, utcDate) {
  const id = requireWorld(worldId);
  const date = requireDate(utcDate);
  return {
    n: fnv1a32(`${id}|${date}`),
    seedText: `${id}|${date}`,
    game: "yours",
  };
}
