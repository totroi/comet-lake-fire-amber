# The object

## In ordinary language

The number written in a game is usually flat: "it is 1, and nothing else." It has no internal parts. Any other 1 is the same 1.

The object here is the opposite. The integer has structure, in the same way a note is not only the name "C" (it has harmonics) and an atom is not only the element's name (it has levels). The "1" on the interface is the low-resolution view. The number does not vibrate at the speed of light while we see only the median. That picture is attractive, and it is wrong. What exists is a spectrum: a window can be read, a temperature can be measured, and a derivative can be taken with respect to a prime.

The prime derivative makes a concrete distinction. A simple factor `p` drops out of the second layer (`d/dp (p) = 1`, and 1 is not divisible by `p`). A doubled factor `p^2` lights the second layer (`d/dp (p^2) = 2p`, still divisible by `p`). That cut is still too coarse. Order 3 and order ≥ 4 both light. The Beal paper uses exactly this cut: a prime of exact order 3, with `p ≥ 5`, is what leaks; order ≥ 4 is what closes. Echoes and sets belong on order ≥ 4. Order 3 on a large prime is a marked slot, not the same echo. A generic rarity label makes none of these distinctions.

## What was parametrized

An exact quantity is a record, not a `number`.

- `n` — the integer. This is what gets factored.
- `visible` — what the UI, the HUD, or the block shows. It may be a small bucket (height, tier, note) derived from `n`. It does not have to equal `n`.
- `layers` — a list `{ prime, exponent }` whose product is `n`.
- `temperature` — from 0 to 1. Zero: the pattern is frozen. One: excited, and still deterministic.
- `occupation` — `bosonic` or `fermionic`.
- `reading` — `coarse` (`visible` only), `window` (one period recovers a residue digit), or `jet` (value and derivative together).
- `exact` — true in state and in content; false only on a declared boundary (render, an audio sample).

## The operations, and only these

All of them live in `src/quantity.mjs`.

1. **Valuation** `v_p(n)`. How many times the prime divides `n`.
2. **Derivative** `d/dp (p^m) = m * p^(m-1)`.
3. **Second layer** lights when the derivative is divisible by the prime. A simple prime stays dark; exponent ≥ 2 lights. This does not distinguish order 3 from order ≥ 4.
4. **Order class.** `absent`, `simple`, `doubled`, `order-three`, `four-or-more`. `orderThreeCosts` is the paper's local predicate: prime ≥ 5 and exponent exactly 3. In a chosen pair of a primitive sum, each such prime costs `O(log p)`; the losses at 2 and at 3 stay bounded. `isRFull` is the paper's *r*-full condition on a declared factorization: every listed prime has exponent ≥ r. The empty list is 1, which is *r*-full because no prime divides it. `isPowerful` is the case r = 2: every prime occurs at least twice. `fourFullExceptThree` is the per-term hypothesis "every prime divisor other than 3 has order at least 4". The bound `M < 2^57` also needs a primitive sum of 3-full integers and at least two such terms. This repository does not check the sum and does not apply the bound. *r*-full is not "perfect power": the paper's example `919^3 - 271^3 = 2^3 · 3^5 · 73^3` is 3-full and not a perfect power, because the orders 3 and 5 are coprime. Powerful is not that example's opposite either: 8 and 9 are powerful, and neither is 4-full.
5. **Window / digit.** Modulo a prime `q`, one period recovers `n mod q`. This is the "logarithmic circle" cut down to what the game uses: one residue digit per period. The logarithm of the period is metadata. It is not the key that decides whether two quantities are equal.
6. **Paired window.** The next reading is at frequency `p*u`, on the same input. Do not copy the preprint's interval `1 ≤ u < 5/4`.
7. **Jet.** Two order-1 windows are multiplied. The cross term reads the value and the derivative together: `(z1 + xi*y1)(z2 + xi*y2)`. The game uses that to react to the quantity and to "this factor repeats" in one step. Here `xi` is an integer scale the game declares. It is not the p-adic period `ξ = p − ⟨p⟩`.
8. **Mean occupation.** Bosonic `1/(e^z - 1)`. Fermionic `1/(e^z + 1)`. `z > 0` is a cost, not a random source. The fermionic mean stays in (0, 1/2) for `z > 0`; it caps the chance of an exclusive slot, it does not create a second item.
9. **Wire cost.** Points in the plane (the places an index is pinned). Cost = half the convex-hull perimeter, times `log2` of the number of possible values. This is the price of two systems sharing one channel.
10. **Powerful progression.** If `n-d`, `n`, and `n+d` are powerful and `n > d > 0`, the 14 December note on Erdős–Mollin–Walsh says `d ≥ 3` and `d > n^(1 - 3/√10) / 52`. `powerfulProgression` reports that comparison. It does not search for a counterexample. Two consecutive powerful integers are allowed; 8 and 9 are the pair. Three consecutive are not.
11. **A window is not identity.** `hiddenDyadicGap(n, m, q)` is true when `n` and `m` agree modulo `2^q` and are not equal. The difference is a multiple of `2^q`. A float on the same wire is the other error, and it never enters `n`. The 16 December note's induction (a controller that reads its own source, a missing dimension, a compressed circuit) is not this function. The function is only the split that note says a wire has to survive.

## Left out on purpose

- The ring of periods `A_inf`, the Teichmüller lift, and the real `ξ = p − ⟨p⟩`.
- Using Kleene's theorem to force a flat number in every dimension, or to compile a smaller copy of the rules at runtime. The controller is read-only. Finish it, then copy its bits in. The tick does not run it.
- The 16 December induction itself: cube exclusion, the factor `31/16`, Batcher, columnsort, Beneš, Valiant, the identity `Z(u) = I + F(u)`, and the claim that a missing dimension breaks the wire-capacity bound. None of that is a game operation. What enters is the split the note names: float noise on one side, a multiple of `2^q` on the other, and neither one is identity.
- The Gaussian cut as entanglement entropy, and Euler's product `πu / sinh(πu)`. The fermionic mean already in `meanOccupation` is `1/(e^z + 1)`. It does not grow a second formula.
- FineStructure.lean's story of a Leech lattice, a holographic residue, and a 4D descent. What enters is the arithmetic `fineStructureClaim` evaluates, and `withinSlack` for a target the game declares. The player does not see `137.036`. The file does not choose the game.
- The Beal preprint's height bound (`M < 2^57`), the finite search, and the Lean formalization. The distinction the preprint makes mandatory does enter: exact order 3 against order ≥ 4. The theorem does not.
- The other three manuscripts filed the same day. Absolute spectral height on the projective line, and simultaneous adelic comparison, stay inside the proof. They are not a second height function. The powerful-progression statement is the part that names a placement. Nagell–Ljunggren and the signed Catalan equation are not searched; 9 − 8 = 1 is the same pair already named, not a scan over the rationals.

Whoever needs those is doing mathematics, not the game. The agent stops and says so.
