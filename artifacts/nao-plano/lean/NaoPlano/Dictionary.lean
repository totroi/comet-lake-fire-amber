/-
Arithmetic behind `src/dictionary.mjs`.
Yingchareonthawornchai and Zuzic, arXiv:2612.15100.

This file does not prove their lower bound. It checks the constants the
advisor quotes, and that a 64-bit word cannot meet the hypothesis Φ ≥ 2^32.
-/

/-- A_d = 160^(2^d) / 40. -/
def paperA (d : Nat) : Nat := 160 ^ (2 ^ d) / 40

theorem paperA_one : paperA 1 = 640 := by native_decide

/-- ε_1 = 1/(4 A_1) = 1/2560. -/
theorem tradeoff_denominator_one : 4 * paperA 1 = 2560 := by native_decide

/-- For a 64-bit word, log2(w) = 6 and the numerator of Φ is at most 32, so Φ ≤ 32/6 < 2^32. -/
theorem word64_phi_below_hypothesis : 32 < 6 * (2 ^ 32) := by native_decide

def longRegime (logN logW slack : Nat) : Prop := logN ≤ slack * logW

/-- A million keys, 64-bit words, declared slack 4: floor(log2 N) ≤ slack * floor(log2 w). -/
theorem million_keys_are_long : longRegime 20 6 4 := by
  unfold longRegime
  decide

/-- Universe N² at N = 2^32, w = 64, slack 4: neither short nor long. -/
theorem universe_squared_is_middle :
    ¬ (64 ≤ 32 + 4 * 5 + 1) ∧ ¬ longRegime 32 6 4 := by
  unfold longRegime
  decide
