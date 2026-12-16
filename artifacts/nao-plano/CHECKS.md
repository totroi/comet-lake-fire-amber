# Checks

Reality reviews the agent. "The code looks right" does not close the task.

## Always

```bash
node --test
```

It must pass. If you change a formula in `src/quantity.mjs` or `src/dictionary.mjs`, change the test in the same commit, and the constitution with it. Otherwise the new formula is outside the contract.

## For each exact quantity the task touched

- The same seed and the same `n` produce the same `deterministicReading` in two processes.
- `validateQuantity` accepts the new JSON.
- If there are `layers`, the product `p^e` is `n` (that is what the validator checks).
- No new `Math.random` / `rand` / `Random.Range` on that quantity's path.

## If the change touches the playable loop

- Record frame time before and after, on the hardware you have. No number, no review.
- The frame does not call `jet`, `primeDerivative`, or factorization. Those were baked earlier.
- Play the core player action once (the thing the player repeats). Say what changed in play, not what changed in the file.

## If the task was a pasted link and nothing else

- Starter world: the game is the one you chose. If you derived shared content from `fromScratch(worldId, utcDate)`, a second client with that same pair sees the same content. No second world was opened. The seed was not required to name a title or a verb.
- A world that already had mechanics: that world changed. It was not wiped. The core action the player already had was played once.
- No new menu of mathematics was added for the player.
- The query block is in your report. The user was not asked to write it.

## If the task was delegated to a Savi or a Wisp

- The delegation was broad (place, temperature, layer), not a step list.
- It is not on the critical path: the playable loop continues without its return.
- When the result comes back, run this list the same way. An agent does not review an agent with prose alone.
