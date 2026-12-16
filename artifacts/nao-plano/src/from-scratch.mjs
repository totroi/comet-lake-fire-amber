/**
 * What to build when a Spawn world is still the untouched starter.
 * Same world id and same UTC date → the same game on every machine.
 * A different world, or the next UTC day, → a different game.
 * This is not Math.random. Savi follows these integers if she cannot run the file.
 */

export const PLACES = ["canyon", "shore", "kiln-yard", "orchard", "vault-stair", "causeway"];
export const VERBS = ["gather", "cross", "ring", "stack", "open"];
export const BANDS = [2, 3, 5];
export const CAMERAS = ["behind", "overhead", "side"];
export const NAMES = ["North", "Low", "Far", "Old"];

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
  const n = fnv1a32(`${id}|${date}`);
  const place = PLACES[Number(n % 6n)];
  const verb = VERBS[Number((n / 6n) % 5n)];
  const band = BANDS[Number((n / 30n) % 3n)];
  const camera = CAMERAS[Number((n / 90n) % 3n)];
  const name = NAMES[Number((n / 270n) % 4n)];
  const temperature = n % 2n === 0n ? 0 : 0.15;
  const pile = Number(n % 5n) + 3;
  const title = `${name} ${place}`;
  return {
    n,
    title,
    place,
    verb,
    band,
    camera,
    temperature,
    pile,
    fermionicSlots: 1,
    seedText: `${id}|${date}`,
  };
}
