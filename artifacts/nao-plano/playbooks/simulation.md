# Playbook — simulation

Use when the task touches a tick, game physics, inventory, or any state that must repeat.

## State

- Entity identity, a stack, and a world key are exact quantities. Identity is `n`, not `n` modulo `2^q`. If `hiddenDyadicGap` is true, they are two quantities. Do not merge them because a coarse window agreed.
- An interpolated position, a render velocity, and an audio sample are a boundary: `exact: false`, and they do not return to state as if they were `n`.
- Two runs with the same input list and the same seeds end with the same `n` and the same `visible`. If they do not, the task broke constitution 5.

## Order

1. Read the input.
2. Update integers and layers with the closed operations.
3. Bake `visible` and the second-layer flags.
4. Only then does render read the bake.

Do not interleave a render float into step 2.

## Occupation on the tick

- Fermionic slot: if there is already an occupant, the second is refused. Do not "resolve" it by adding.
- Bosonic stack: the growth cap uses `meanOccupation(z, "bosonic")` as a continuous factor on a stack integer that is already decided. The factor does not become the item's identity.

## Forbidden

- A wall clock as a seed.
- Comparing a position with `==` between floats and calling that determinism.
- A "small epsilon" inside `n`.
