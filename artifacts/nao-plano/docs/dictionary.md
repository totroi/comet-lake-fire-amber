# What was taken from arXiv:2612.15100

Yingchareonthawornchai and Zuzic, "Constant-Time Dynamic Dictionaries Need Randomness", 9 December 2026. The ancillary Lean is theirs. It is not imported here.

Taken, as functions in `src/dictionary.mjs`:

- Φ = min(log₂ N, w − log₂ N) / log₂ w, with universe 2^w.
- Static sets have a deterministic constant-time lookup (Fredman–Komlós–Szemerédi). In this repository that lookup is baked.
- Short keys, w ≤ log₂ N + O(log log N), have a deterministic trie.
- Long keys, N ≤ w^O(1), have deterministic constant time by fusion trees.
- If lookups are at most d probes, some sequence of insertions changes N^{ε_d} cells, with ε_d = 1/(4 A_d) and A_d = 160^(2^d) / 40. The paper says the exponent is not tight. `tradeoffEpsilon` returns that number and nothing else.
- Their explicit "no constant time" hypothesis in Theorem 6.3 needs Φ ≥ 2^32. `lowerBoundFires` is a sufficient integer test for that hypothesis. For every 64-bit word it is false, because Φ ≤ 32/6.

Left out:

- The adversary, pinning, replay, and the induction on lookup depth.
- Any claim that a game hash table is impossible.
- Their Lean development. `lake build` in this repository checks the arithmetic of A_1 and the 64-bit bound, not their proof.
- Randomized expected-time hashing. Constitution principle 2 still forbids a second seed. It does not forbid a hash that reuses a seed the quantity already has, and only when `adviseDictionary` says `existing-quantity-only`.
