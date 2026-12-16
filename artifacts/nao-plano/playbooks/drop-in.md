# Drop-in

The user pasted this repository and nothing else. If this Spawn world is still the untouched starter, stop and follow `playbooks/from-scratch.md`. Build there. Do not use this file.

This file is for a game that already has mechanics. Apply the repository to that game. Do not ask what they meant. Do not explain the mathematics. Do not start a second world and do not wipe this one.

## Do not stall

- The genre, the camera, the story, and the verbs stay. This pass does not add a mode, a menu, or a system the game did not already have.
- If no game is open, say so in one line and stop. Do not invent a sample game.
- A pixel offset, a z-index, and a one-off ease are not quantities. Touch a number only when it already decides what the player gets, sees, or repeats.
- Temperature stays 0 on anything the player already recognizes. Raise it only for small detail that does not decide collision, and keep it ≤ 0.2.
- Do not invent a prime. Factor the integer that is already in the game. If it is 1, the layer list is empty.
- You write the query block yourself, then edit. The user never fills a form.

## One pass

1. Find the integers that already decide play: seeds, content ids, loot, cells, enemy and item ids, animation-variant ids, counters that gate a rule.
2. For each, apply the table below. Skip a file that does not contain one of these.
3. Open only the playbook the row names. Do not open the others.
4. Bake `visible` and the layer flags before the frame. A shader, a tween, and a widget read the bake. They do not factor.
5. Play the action the player already repeats. Two runs, same seed, same result.

## Where each number goes

| You found | It becomes | Playbook |
|---|---|---|
| Seed, id, loot key, cell, enemy, item | An exact quantity. `visible` is the coarse number the player already reads | procedural, or simulation if it lives on the tick |
| Damage, price, spawn rate, difficulty | The same quantity, tuned by exponent, `temperature`, or the cost `z` of `meanOccupation`. Not a new float | balance |
| Hit points shown, a color, a shake, a particle lifetime, a tween | A boundary. `exact: false`. Never written back into `n` | simulation |
| `Math.random`, `rand`, `Random.Range` choosing content | Delete it. The quantity's seed and temperature decide, and they repeat | the playbook of that content |
| Ammo, gold, stacked voices | Bosonic. Copies stack. `meanOccupation` caps the growth | simulation |
| Boss, class, legendary socket, one modal of a kind | Fermionic. A second occupant is refused, not merged | simulation |
| A repeated motif, an echo attack, a looped effect | Only where the second layer lights. Order ≥ 4 may repeat. Exact order 3 on a prime ≥ 5 is a different accent, not the same loop and not a recolor | procedural |
| Two systems reading one seed | A wire, costed, or two seeds. Do not leave the share implicit | simulation |
| A map from key to row | Whatever `adviseDictionary` returns. An authored table is baked | dictionary |
| The integers `n-1`, `n`, `n+1` or `n-2`, `n`, `n+2`, all powerful | Break that step. Neighbors 8 and 9 may stay | procedural |

## What the player gets

- **Mechanics.** Identity, loot, and placement follow the table. A fermionic slot does not hold two things. A bosonic stack does not become infinite. An order-3 mark is not played as an order-4 echo.
- **Graphics.** The silhouette and the UI number are `visible`. Finer detail is a baked flag. The frame does not learn a new vocabulary.
- **Animation.** Same seed, same clip, when temperature is 0. A loop plays only on a lit second layer of order ≥ 4. The order-3 accent plays once. A fermionic slot that is full does not start a second clip.
- **UI.** Show `visible`. A stack shows a count. An exclusive slot shows an empty state, never "+1". Do not write jet, layer, Bose, fermion, prime, or p-adic anywhere the player reads.

## Done

Report in the player's words first: what they can now do, see, or no longer see twice. Then the block from `docs/query.md`, filled by you. If a row did not apply, say "none" for it. Do not attach a tour of the repository.
