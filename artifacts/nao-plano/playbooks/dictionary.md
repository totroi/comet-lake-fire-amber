# Dictionary

Read this when the task adds or changes a map: entity id to object, loot key to row, cell to chunk, name to asset. One call to `adviseDictionary` in `src/dictionary.mjs`. Do not reimplement Φ beside it.

The source is Yingchareonthawornchai and Zuzic, arXiv:2612.15100. Use the classification. Do not simulate the cell-probe proof, and do not cite the paper to forbid a table it does not reach.

## What to ask

- `n`: how many keys the table must hold, not the hash width.
- `wordBits`: the key width. A 64-bit id is `64`, even if the visible number is small.
- `dynamic`: false when the set is authored with the level. True when the set changes during play.

## What the answer means

| `structure` | Build this | Do not |
|---|---|---|
| `bake-static` | Fredman–Komlós–Szemerédi, or any perfect table, off the hot path. The frame only reads it | Rebuild it on insert |
| `trie` | The paper's short-key trie. Deterministic. No new seed | A hash beside it |
| `fusion` | A fusion tree. Deterministic O(log_w N), which is constant at this declared slack. No new seed | A second seed "to be safe" |
| `trie-or-fusion` | Either construction. Pick one and name it | Both, glued by a new hash |
| `not-forbidden` | A dynamic table is not ruled out at this size. If you hash, the seed is a quantity this constitution already has | Claim worst-case O(1) from this paper. Add `Math.random`. Rebuild a perfect hash per insert |
| `not-constant` | Theorem 6.3 applies: Φ ≥ 2^32. Constant-time deterministic insert and lookup is out | Pretend a 64-bit game id got here. It did not |
| `refuse` | The universe is smaller than `n`. Widen the key or shrink the set | A hash of collisions |

`lowerBoundFires: false` means their explicit probe bound (Φ ≥ 2^32) does not apply. It is not permission to invent a constant-time proof.

## Defaults that matter

- A million keys of 64 bits, set changing in play: `fusion`. The set is still polynomial in the word. Deterministic. No new seed.
- The same table, authored with the level: `bake-static`, even when the regime is `middle`.
- Universe about N² at 2^32 keys of 64 bits: `middle`, `not-forbidden`. Do not ban it. Do not promise O(1). Do not rebuild on every pickup.

## Out of this playbook

Deletions, values stored beside the key, space above O(N), and the Lean proof shipped with the paper. Expected-time hash tables are a different model. This paper does not talk about them.
