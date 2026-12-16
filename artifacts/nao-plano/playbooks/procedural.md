# Playbook — procedural

Use when the task generates terrain, a plant, a mark, loot, or a visual motif from an integer.

## Terrain

- `n` is the cell key (a stable integer, not the height in meters).
- `visible` is the height bucket the player stands on. Few values. Bake it.
- Layers on the primes 2, 3, and 5 are the first three named bands ("octaves" only as a name, not as a musical interval). Do not add a fourth band without a new prime and a stated reason.
- `reading: window` with a prime modulus `q` reads one residue digit: one decision for that band (valley or not, rock type).
- `reading: jet` only when the extra detail depends on the height and on "this factor repeats" at the same time. Ridge detail is allowed only where `secondLayerLights` is true.
- Keep temperature low (≤ 0.2) in a biome that must stay recognizable from far away. Use a high temperature only for small-scale noise that does not decide collision.

## Loot and marks

- A simple factor: one encounter, no echo.
- Order ≥ 4: echo, a set, a repeated inscription. This is the closed layer.
- Exact order 3 on a prime ≥ 5: the second layer lights, and it is still not an echo. `orderThreeCosts` is that predicate only. It does not compute `O(log p)` and it does not apply `M < 2^57`. Do not merely change the item's color.
- Primes 2 and 3 at order 3 do not take that cost. Name the class instead of inventing another rule.
- Powerful means every exponent is at least 2 (`isPowerful`). 8 = 2³ and 9 = 3² may sit next to each other. Do not place three exact integers n−1, n, n+1 that are all powerful, and do not place n−2, n, n+2 that way either. Call `powerfulProgression`. For a game-sized n the paper's extra gap n^(1−3/√10)/52 is below 3, so it does not ban a wider step. This is not a rule about three rare items.
- Fermionic does not stack and does not duplicate in the same slot. Bosonic stacks; the mean `meanOccupation` limits how far the stack grows with cost `z`. It does not roll the drop by itself.

## Forbidden in this playbook

- One global seed feeding terrain, weather, and loot without three wires (or three separate `n`s).
- `Math.random` to pick a biome.
- Recomputing a layer per vertex in the frame. The mesh reads what was already baked.
