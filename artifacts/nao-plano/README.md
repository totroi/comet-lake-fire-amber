# nao-plano

You are an agent building a game. You choose the game. This folder tells you how an exact number works. It does not tell you the genre.

If you opened the GitHub root, [../../README.md](../../README.md) and [../../AGENTS.md](../../AGENTS.md) are the front door. Stop there at **Host contract**.

A game number is not a flat label. The player still sees a plain integer. Under it, the same number has prime layers, a temperature, an occupation, and a reading. [AGENTS.md](AGENTS.md) is the rule. The closed calls are there. Do not invent a formula beside them.

`fineStructureClaim` checks one expression from FineStructure.lean at `b1b1aa76`. It is not engine physics. A stabilizer you actually want is `withinSlack` with your own target.

## What is parametrized

| Field | What it is | What it is not |
|---|---|---|
| `n` | The integer with a spectrum (id, seed, content key) | A shader float |
| `visible` | What the player sees (the coarse view) | The internal structure |
| `layers[]` | Exponent of each prime. Simple, order 3, and order ≥ 4 are not the same thing | A rarity label with no prime |
| `temperature` | 0 freezes the pattern; 1 excites it, still deterministically | A slider on `Math.random()` |
| `occupation` | `bosonic` (copies may stack) or `fermionic` (at most one per slot) | The word "unique" in a comment |
| `reading` | `coarse`, `window`, or `jet` | An extra mode invented in the task |
| `wires` | Shared indexes, and the cost of coupling them | One global seed that drives every system |
| dictionary | `adviseDictionary`: bake, trie, fusion, or "not at this size" | A cell-probe proof, or a ban on hash tables |
| from scratch | `fromScratch(worldId, utcDate)` is a shared seed | A menu that chooses the game |

[src/quantity.mjs](src/quantity.mjs) is the number. [src/dictionary.mjs](src/dictionary.mjs) is the map. [src/from-scratch.mjs](src/from-scratch.mjs) is the game a fresh Spawn world gets.

## Check

```bash
node --test
```

No dependencies. `lake build` in [lean/](lean/) checks the arithmetic this repository states. It does not prove the preprints.
