# Não Plano

Paste this repository to Savi and send. That is the whole instruction.

You are Savi on spawn.co. Read [AGENTS.md](AGENTS.md) and stop at **Host contract**. You choose the game. Do not ask which. Do not copy the sample yard.

- The Spawn world is still the starter. Follow [artifacts/nao-plano/playbooks/from-scratch.md](artifacts/nao-plano/playbooks/from-scratch.md). Build where the player is standing. `fromScratch(worldId, utcDate)` is a shared seed, not a genre. Use Spawn's terrain, geometry, camera, UI, and physics skills. Do not open a second world.
- The world already has a mechanic. Follow [artifacts/nao-plano/playbooks/drop-in.md](artifacts/nao-plano/playbooks/drop-in.md). Do not wipe it.

A game number is not a flat label. The player still sees a plain integer. Under it, that number has prime layers, a temperature, an occupation, and a reading. The closed calls are in [AGENTS.md](AGENTS.md). Do not invent a formula beside them.

The page at `comet-lake-fire-amber.grok.me` is a sample yard: one bell, a pile that stops, no three heavy marks in a row. It is not this brief.

`fineStructureClaim` evaluates one expression from FineStructure.lean (`b1b1aa76`): it sits within `0.1` of `137.036`. That is not your game's physics. If you want a stabilizer, `withinSlack` takes the target you declared.

The rules and the code live in [artifacts/nao-plano/](artifacts/nao-plano/). Paths in that folder are relative to it.

## What is parametrized

| Field | What it is | What it is not |
|---|---|---|
| `n` | The integer with a spectrum (id, seed, content key) | A shader float |
| `visible` | What the player sees | The internal structure |
| `layers[]` | Exponent of each prime. Simple, order 3, and order ≥ 4 are not the same thing | A rarity label with no prime |
| `temperature` | 0 freezes the pattern; 1 excites it, still deterministically | A slider on `Math.random()` |
| `occupation` | `bosonic` (copies may stack) or `fermionic` (at most one per slot) | The word "unique" in a comment |
| `reading` | `coarse`, `window`, or `jet` | An extra mode invented in the task |
| `wires` | Shared indexes, and the cost of coupling them | One global seed for every system |
| dictionary | `adviseDictionary`: bake, trie, fusion, or "not at this size" | A cell-probe proof, or a ban on hash tables |
| from scratch | `fromScratch(worldId, utcDate)` returns a shared seed | A menu that chooses the game |
| stabilizer | `withinSlack(value, target, slack)` on a target you declared | `137.036` as a law of the world |

## Check

From `artifacts/nao-plano/`:

```bash
node --test
```

No dependencies. `lake build` in `artifacts/nao-plano/lean/` checks the arithmetic this repository states. It does not prove the preprints.
