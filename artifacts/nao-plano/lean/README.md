# Lean check

`lake build` checks the predicates in `src/quantity.mjs` against the definitions in OpenAI's preprint "Beal's conjecture and primes of order three" (14 December 2026).

Checked:

- The second layer lights if and only if the exponent is at least 2. Order 3 and order ≥ 4 both light, and `orderClass` still separates them.
- `orderThreeCosts` is the paper's factor of `P(T)`: a prime `p ≥ 5` with order exactly 3. Primes 2 and 3 do not qualify.
- `isRFull` is *r*-full on a declared factorization. The empty list is 1, which is *r*-full.
- `fourFullExceptThree` is one term of the hypothesis behind `M < 2^57`. It is not that bound, and it does not imply 3-full.
- The jet is the product `(z1 + ξ y1)(z2 + ξ y2)`.
- `pairedFrequency` is multiplication by the prime.
- Browkin–Brzeziński, as quoted: `919^3 - 271^3 = 2^3 · 3^5 · 73^3`. No integer ≥ 2 divides both orders 3 and 5.

Not checked, on purpose: Beal's conjecture, Fermat's Last Theorem, the height bounds, and the paper's own Lean proof, which the repository says is a different argument.
