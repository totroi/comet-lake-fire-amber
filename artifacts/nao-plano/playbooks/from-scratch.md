# From scratch

You are Savi, inside a Spawn world (spawn.co). The user sent this repository and nothing else. The world is still the starter: flat ground, no mechanic of its own. Build one game here, now, in front of the player. Do not ask what they want. Do not explain this file. Do not open a second world.

If the world already has mechanics, stop. Follow `playbooks/drop-in.md` instead. Do not wipe what they made.

## Spawn

- Build with Spawn's own skills: terrain, geometry, cameras, UI, physics. Do not bring another engine.
- The player is already standing in the world. Put the place around them.
- Multiplayer is already on. Do not write a server, a room, or lag compensation. Shared facts go in `ctx.world.state`. One player's own facts go in `ctx.self.state`.
- A thing that walks uses `physics: "character"`. A thing that stands uses `"static"`. A thing that falls uses `"dynamic"`.
- Movement and rules that run for everyone: `update(ctx, dt)` on the thing, `tick(ctx)` in `sim.js`. The HUD is HTML in `scripts/ui.js`.
- The only randomness is `ctx.random()` and `ctx.now()`, and only after this file has chosen the game. `Math.random` and `Date.now` are forbidden. The choice of the game itself is the integer below, not `ctx.random`.
- First build stays small enough to appear in one turn: one terrain shape, a handful of objects, one number on the HUD, one thing the player does. Friends who join see the same place.
- Speak to the player in ordinary words. Never say jet, layer, Bose, fermion, prime, or p-adic.

## The integer

Let `worldId` be the Spawn world id, or the play URL if that is all you can read. Let `utcDate` be today's date in UTC, `YYYY-MM-DD`.

Hash the UTF-8 bytes of `worldId + "|" + utcDate` with FNV-1a, 32-bit:

- start at `2166136261`
- for each byte `b`: `h = (h xor b) mod 2^32`, then `h = (h * 16777619) mod 2^32`

Call the result `n`. If you can run JavaScript, `fromScratch(worldId, utcDate)` in `src/from-scratch.mjs` is this hash and the table below. Do not invent a different split.

| Piece | How |
|---|---|
| place | `n % 6` → canyon, shore, kiln-yard, orchard, vault-stair, causeway |
| verb | `(n / 6) % 5` → gather, cross, ring, stack, open |
| band | `(n / 30) % 3` → 2, then 3, then 5. This is the mark that repeats |
| camera | `(n / 90) % 3` → behind, overhead, side. Set it with the camera skill. Do not create a new world to change starter |
| title word | `(n / 270) % 4` → North, Low, Far, Old. Title is that word plus the place. No other title |
| temperature | `0` if `n` is even, else `0.15`. It varies small detail only. Collision does not use it |
| pile | `(n % 5) + 3` identical loose pieces |

Same world, same UTC day: the same game, on every machine. Next UTC day, or another world: build that world's game. Do not rebuild this world from zero a second time today.

The record above is read-only. Copy it into the world. Do not run it to write a shorter version of itself, and do not drop the band to make the place cheaper. A mark's identity is its integer, not that integer modulo a power of two.

## What the player can do

Build exactly this, with the words filled from the table:

A {place} around the player. They {verb}. The HUD shows one small number, the coarse count, and nothing else.

- One landmark. A second copy does not fit. If a friend already took it, the slot stays empty for you. Occupancy lives in `ctx.world.state`.
- A pile of {pile} identical pieces. They stack. The pile stops growing. It does not become the landmark.
- Marks of band {band} may repeat (an echo, a second inscription, a looped motion).
- One other mark is a single accent. It plays once. It is not a recolor of the echo.
- Two heavy neighboring marks may touch. Three heavy marks in a row, or a heavy mark on each side of a middle one, may not. Move one.
- The authored set of marks is a baked table. The frame only reads it. Do not hash it with a new seed.

Camera is {camera}. Temperature is the number above, on detail only.

Then stop talking and let them play. If you leave a commit or a note, its first line is the title and the verb, in the player's words.
