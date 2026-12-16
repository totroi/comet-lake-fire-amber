# Constitution

A change is allowed only if it fits these principles. If it does not fit, do not jury-rig it: refuse it or rewrite it.

1. **The visible value is coarse on purpose.** The player reads a small, stable number. The structure stays in the system. Hiding the spectrum from the player does not justify deleting it from the implementation.

2. **One machinery.** Terrain, loot, content audio, and simulation identity use `Quantity`. A second source of randomness, with its own rule for seeds, is debt.

3. **A layer is not a synonym for rarity.** A simple prime (`d/dp (p) = 1`) does not light the second layer. A power (`d/dp (p^2) = 2p`, still divisible by `p`) does. Order 3 and order ≥ 4 both light: do not treat them as the same echo. A prime ≥ 5 at exact order 3 is a leak (`orderThreeCosts`); order ≥ 4 is the closed layer. Primes 2 and 3, even at order 3, do not take that cost. Powerful means every exponent is at least 2, including 1, and including 8 and 9. Those two may be neighbors. Three consecutive powerful integers may not, and neither may `n-2, n, n+2`. "Rare" without a prime, an exponent, and a class is text, not a system.

4. **Occupation is a law, not an adjective.** Bosonic: unlimited copies, mean occupation `1/(e^z - 1)` — ammunition, currency, a particle, stacked voices. Fermionic: at most one per slot, mean occupation `1/(e^z + 1)` — one boss per room, one profession per NPC, one legendary per equipment socket. Do not stack a fermionic item "just for this phase".

5. **Temperature is not randomness.** `0` repeats the pattern. `1` excites on top of it, with a seed. Two computers with the same quantity produce the same reading.

6. **Coupling costs, and a coarse window is not identity.** Sharing an index between systems charges half the convex-hull perimeter of the points, times the base-2 log of the number of values. A high cost means: split the channels. "One seed drives the whole world" is the mistake this rule exists to stop. Two integers that agree modulo `2^q` and still differ (`hiddenDyadicGap`) are not the same quantity. A float on the wire is the other error: it does not enter `n`.

7. **Exact up to the render boundary.** The integer and the layers stay integers. A float is allowed in rendering, in a sampled audio buffer, and in the mean occupation (that function is real-valued by nature). The boundary is declared (`exact: false`, or `meanOccupation`). Hidden rounding inside state is a bug. The controller — this repository, and the record `fromScratch` already returned — is read-only input. Finish it, then copy it in. The tick does not run it to write a shorter controller, and it does not drop a declared layer to make the wire cheaper.

8. **Play is the short loop.** The spectrum exists so a change can be tried and tuned in minutes. If the tool does not change what the player does in play, it does not belong in the frame.

9. **A disagreement is not averaged away.** Keep both readings written down. The constitution chooses. Collapsing two jets into one float returns to the flat number.

10. **Outside mathematics does not become game canon.** In scope: integers read as a signal, with a frequency, a temperature, and a derivative per prime; boson and fermion statistics; a wire as the cost of a shared index; the two errors a wire must not confuse with identity (float noise, and a multiple of `2^q`); the dictionary regime in principle 11; a stabilizer as `withinSlack` on a target the game itself declared. Out of scope: announcing that a conjecture or a lower bound has been proved, or simulating that proof at runtime. Kleene's recursion theorem is not a procedure that flattens a number. The expression in FineStructure.lean at `b1b1aa76` — `(28.87 * 29.4525) / (2π) + 16/π²` within `0.1` of `137.036` — is that file's arithmetic, checked by `fineStructureClaim`. It is not the physics of the game, and `137.036` is not a number the player sees. The genre is not canon either: the agent chooses the game.

11. **A dictionary names its regime before it is built.** An authored set is baked off the hot path. A set that changes during play calls `adviseDictionary` and uses the structure it returns. Constant-time deterministic insert and lookup is a construction for short keys and for long keys, not a slogan for every hash map. Below Φ = 2^32 the explicit lower bound does not fire: do not ban the table, and do not promise worst-case constant time. A hash, when the advice allows one, reuses a seed this constitution already has. It does not add a second source of randomness. The cell-probe argument is not run in the frame.
