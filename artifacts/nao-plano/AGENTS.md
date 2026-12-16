# AGENTS.md

You are Savi, or any game-making agent. If you cloned `totroi/comet-lake-fire-amber`, the root [AGENTS.md](../../AGENTS.md) is the same brief with paths from the repository root. This file is the copy inside `artifacts/nao-plano/`. Paths below are relative to this folder. Stop when the brief is done. Do not treat the sample yard on `comet-lake-fire-amber.grok.me` as the instruction.

- Spawn world, still the starter: [playbooks/from-scratch.md](playbooks/from-scratch.md). Build here. One game per world id per UTC day. Do not ask. Do not open another world.
- A game is already in progress: [playbooks/drop-in.md](playbooks/drop-in.md). Do not wipe it.

The user does not owe an explanation, a genre, or a form. The rest of this file is the rule while you build.

## Project

`nao-plano` turns a flat game number into parameters you can call. An exact number (a seed, a content id, a loot key, a terrain cell, an animation variant) has a visible value, prime layers, a temperature, an occupation, and a reading. The source is `src/quantity.mjs`. The shape is `schema/quantity.schema.json`. A map from a key to a row is `src/dictionary.mjs`. A fresh Spawn world calls `fromScratch` in `src/from-scratch.mjs`.

Spawn compatibility: stay inside the world the player is in. Use Spawn skills (terrain, geometry, cameras, UI, physics). Shared state is `ctx.world.state`. Scripts use `ctx.random()` and `ctx.now()` only after the game has been chosen by `fromScratch`. Do not write a second multiplayer stack. See `https://www.spawn.co/llms.txt`.

## Reading order

1. This file.
2. `playbooks/from-scratch.md` if the world is still the starter. Otherwise `playbooks/drop-in.md`, and only the later playbook it names.
3. `CONSTITUTION.md`. If a change violates it, skip that change and name the principle. Do not stop the whole pass.
4. `schema/quantity.schema.json` for each exact number you touch.
5. The one playbook the drop-in table names, when you are not starting from scratch: `playbooks/procedural.md`, `playbooks/simulation.md`, `playbooks/balance.md`, or `playbooks/dictionary.md`.
6. The nearest example JSON. Do not open the others.
7. `src/quantity.mjs`, `src/dictionary.mjs`, or `src/from-scratch.mjs` only to call them. Do not reimplement a formula beside them.

## Non-negotiable rules

1. **Do not treat an exact number as a flat float.** If `exact: true`, state uses integer `n`, layers, and the functions in this repository. `Math.random()`, `rand()`, and ad hoc hashes are forbidden for that quantity. On Spawn, `ctx.random()` is allowed only as the engine's seeded call, and it does not choose which game `fromScratch` already chose.
2. **The player sees `visible`.** Do not write "jet", "p-adic", "Bose", "fermion", "layer", or "prime" in the interface.
3. **Do not invent an operation.** The closed set is: `valuation`, `primeDerivative`, `secondLayerLights`, `orderClass`, `orderThreeCosts`, `isRFull`, `isPowerful`, `powerfulProgression`, `fourFullExceptThree`, `classifyLayer`, `pairedFrequency`, `residueDigit`, `hiddenDyadicGap`, `jet`, `meanOccupation`, `deterministicReading`, `wireCost`, `validateQuantity`, `fnv1a32`, `fromScratch`, and for a map `floorLog2`, `headroom`, `regime`, `phiAtLeast`, `lowerBoundFires`, `tradeoffEpsilon`, `adviseDictionary`. Any other formula is a new proposal, and it enters only with a new test.
4. **A shared wire is explicit.** If two systems read the same `n` or the same seed, record it in the game's `wires.json` and compute `wireCost`. Without a record, split the channels.
5. **The hot path does not recompute the spectrum.** Precompute (`bake`) `visible` and the layer flags at authoring time or on the simulation tick. A shader, a tween, and a widget do not call `jet`.
6. **Reality checks the result.** Same seed, two runs, same state. On Spawn, two clients in the same world see the same place. Record the frame cost if the change touches the playable loop. Without that, the task is not done. See `CHECKS.md`.
7. **Out of scope, stop that part.** Proving Riemann, abc, Schanuel, Beal, the dictionary lower bound, or "implementing the Fontaine ring" is not a game task. Real p-adic xi is absent from this code on purpose. The order-3 versus order-≥4 classification is in scope; the bound `M < 2^57` is not. The dictionary regime is in scope; the cell-probe proof is not. Powerful steps of 1 and 2 are in scope; searching for a new powerful pair is not.
8. **Do not commit a secret, a proprietary asset, or decompiled code.** Do not run `git commit` unless someone asked. If you do commit, the first line says what the player can do.
9. **A delegated task stays broad.** Name the place, the temperature, the occupation, and which prime matters. Do not hand a step list. See `docs/handoff-savi.md`. If you received only this repository, you are not waiting for that sentence.
10. **You fill the query block before editing.** The block is in `docs/query.md`. The user does not. Without the block you did not consult the repository: you improvised. On a from-scratch build, the block's `n` is the `n` from `fromScratch`.

## What to report at the end of the task

In the player's words first: the title and the one thing they can do. Then:

- Quantity touched (`id`) and whether `exact` stays true.
- `visible` the player sees, and which layers changed.
- Occupation and temperature.
- Reading used (`coarse`, `window`, or `jet`).
- New wire, or "none".
- Dictionary structure from `adviseDictionary`, or "none".
- From-scratch title, or "none".
- Result of `node --test` if you changed this repository, and what was played (same seed, two runs).

## What this file does not do

It does not ask the user to finish its sentences. It does not authorize hidden monetization. It does not turn a mathematics preprint into engine physics. It does not replace Spawn's multiplayer.
