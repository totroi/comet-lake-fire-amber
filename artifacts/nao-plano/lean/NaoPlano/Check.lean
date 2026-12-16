import Init.Data.List.Nat.Range

/-
Checked claims of `src/quantity.mjs` against
"Beal's conjecture and primes of order three" (OpenAI, 14 December 2026).

This file does not prove Beal's conjecture, Fermat's Last Theorem, or `M < 2^57`.
The paper's Lean development is a different argument and is not imported.
`Nat.Prime` is absent from the Lean 4.37 prelude, so primality is defined here.
-/

def primeDerivative (p m : Nat) : Nat :=
  if m = 0 then 0 else m * p ^ (m - 1)

/-- `d ≠ 0` matches the code. In `Nat`, every positive `p` divides `0`. -/
def secondLayerLights (p m : Nat) : Prop :=
  let d := primeDerivative p m
  d ≠ 0 ∧ p ∣ d

inductive OrderClass
  | absent | simple | doubled | orderThree | fourOrMore
  deriving DecidableEq, Repr

def orderClass (m : Nat) : OrderClass :=
  if m = 0 then .absent
  else if m = 1 then .simple
  else if m = 2 then .doubled
  else if m = 3 then .orderThree
  else .fourOrMore

def Prime (p : Nat) : Prop :=
  1 < p ∧ ∀ d, d < p → d ∣ p → d = 1

def primeB (p : Nat) : Bool :=
  if 1 < p then
    (List.range p).all fun d => d == 0 || d == 1 || !(decide (d ∣ p))
  else
    false

theorem primeB_iff (p : Nat) : primeB p = true ↔ Prime p := by
  unfold primeB Prime
  by_cases hp : 1 < p
  · rw [if_pos hp, List.all_eq_true]
    constructor
    · intro h
      refine ⟨hp, ?_⟩
      intro d hd hdiv
      have hbool := h d (List.mem_range.mpr hd)
      simp [beq_iff_eq, decide_eq_true hdiv] at hbool
      cases hbool with
      | inl h0 =>
        rw [h0] at hdiv
        have : p = 0 := Nat.zero_dvd.mp hdiv
        exact absurd this (Nat.ne_of_gt (Nat.lt_trans Nat.zero_lt_one hp))
      | inr h1 =>
        exact h1
    · intro h d hd
      rw [List.mem_range] at hd
      by_cases h0 : d = 0
      simp [h0]
      · by_cases hdvd : d ∣ p
        · have := h.2 d hd hdvd
          simp [this]
        · simp [hdvd]
  · rw [if_neg hp]
    constructor
    · intro h
      cases h
    · intro h
      exact absurd h.1 hp

instance (p : Nat) : Decidable (Prime p) :=
  decidable_of_iff _ (primeB_iff p)

/-- Paper, §1.1: a factor of `P(T)` is a prime `p ≥ 5` with order exactly 3. -/
def orderThreeCosts (p e : Nat) : Prop :=
  Prime p ∧ 5 ≤ p ∧ e = 3

/-- Paper: every prime dividing the integer has order at least `r`. The empty list is `1`. -/
def isRFull (layers : List (Nat × Nat)) (r : Nat) : Prop :=
  1 ≤ r ∧ ∀ p e, (p, e) ∈ layers → r ≤ e

/-- One term of the hypothesis. Not the bound `M < 2^57`, which needs two such terms. -/
def fourFullExceptThree (layers : List (Nat × Nat)) : Prop :=
  ∀ p e, (p, e) ∈ layers → p = 3 ∨ 4 ≤ e

def pairedFrequency (p : Nat) (u : Rat) : Rat := (p : Rat) * u

theorem prime_ne_one {p : Nat} (hp : Prime p) : p ≠ 1 := by
  intro h
  have : 1 < 1 := by simpa [h] using hp.1
  exact Nat.lt_irrefl _ this

theorem secondLayerLights_iff {p m : Nat} (hp : Prime p) :
    secondLayerLights p m ↔ 2 ≤ m := by
  unfold secondLayerLights primeDerivative
  constructor
  · intro ⟨hne, hdvd⟩
    cases m with
    | zero => simp at hne
    | succ m =>
      cases m with
      | zero =>
        simp at hdvd
        exact False.elim (prime_ne_one hp hdvd)
      | succ m =>
        exact Nat.succ_le_succ (Nat.succ_le_succ (Nat.zero_le m))
  · intro hm
    cases m with
    | zero =>
      have : 2 ≤ 0 := hm
      exact absurd this (by decide)
    | succ m =>
      cases m with
      | zero =>
        have : 2 ≤ 1 := hm
        exact absurd this (by decide)
      | succ m =>
        simp
        refine ⟨?_, ?_⟩
        · exact Nat.mul_ne_zero (Nat.succ_ne_zero _)
            (Nat.ne_of_gt (Nat.pow_pos (Nat.lt_trans Nat.zero_lt_one hp.1)))
        · have hpos : 0 < m + 1 := Nat.succ_pos m
          exact Nat.dvd_trans (Nat.div_pow_of_pos p (m + 1) hpos) (Nat.dvd_mul_left _ (m + 2))

theorem orderClass_table :
    orderClass 0 = .absent ∧ orderClass 1 = .simple ∧ orderClass 2 = .doubled ∧
      orderClass 3 = .orderThree ∧ orderClass 4 = .fourOrMore := by
  decide

theorem order_three_and_four_both_light {p : Nat} (hp : Prime p) :
    secondLayerLights p 3 ∧ secondLayerLights p 4 ∧ orderClass 3 ≠ orderClass 4 := by
  exact ⟨(secondLayerLights_iff hp).mpr (by decide), (secondLayerLights_iff hp).mpr (by decide), by decide⟩

theorem two_and_three_do_not_cost : ¬ orderThreeCosts 2 3 ∧ ¬ orderThreeCosts 3 3 := by
  constructor
  · intro h
    exact absurd h.2.1 (by decide : ¬ (5 ≤ 2))
  · intro h
    exact absurd h.2.1 (by decide : ¬ (5 ≤ 3))

theorem isRFull_one (r : Nat) (hr : 1 ≤ r) : isRFull [] r :=
  ⟨hr, fun _ _ h => nomatch h⟩

theorem fourFull_is_not_three_full :
    fourFullExceptThree [(3, 1)] ∧ ¬ isRFull [(3, 1)] 3 := by
  constructor
  · intro p e h
    simp at h
    rcases h with ⟨hp, he⟩
    exact Or.inl hp
  · intro h
    have := h.2 3 1 (by simp)
    exact absurd this (by decide : ¬ (3 ≤ 1))

theorem jet_cross (z1 y1 z2 y2 xi : Nat) :
    (z1 + xi * y1) * (z2 + xi * y2) =
      z1 * z2 + xi * (z1 * y2 + y1 * z2) + (xi * xi) * (y1 * y2) := by
  grind

theorem paired_is_product (p : Nat) (u : Rat) : pairedFrequency p u = (p : Rat) * u := rfl

/-- Browkin–Brzeziński, as quoted in the paper. -/
theorem browkin_identity : 919 ^ 3 - 271 ^ 3 = 2 ^ 3 * 3 ^ 5 * 73 ^ 3 := by
  native_decide

/-- The displayed orders. Prime 2 at order 3 is outside `P(T)`, which starts at `p ≥ 5`. -/
theorem browkin_classes :
    ¬ orderThreeCosts 2 3 ∧ orderThreeCosts 73 3 ∧ ¬ orderThreeCosts 3 5 ∧
      isRFull [(2, 3), (3, 5), (73, 3)] 3 ∧
      ¬ isRFull [(2, 3), (3, 5), (73, 3)] 4 ∧
      ¬ fourFullExceptThree [(2, 3), (3, 5), (73, 3)] := by
  refine ⟨?_, ⟨by decide, by decide, rfl⟩, ?_, ?_, ?_, ?_⟩
  · intro h; exact absurd h.2.1 (by decide : ¬ (5 ≤ 2))
  · intro h; exact absurd h.2.1 (by decide : ¬ (5 ≤ 3))
  · refine ⟨by decide, ?_⟩
    intro p e h
    simp at h
    rcases h with h | h | h <;> simp [h]
  · intro h
    exact absurd (h.2 2 3 (by simp)) (by decide : ¬ (4 ≤ 3))
  · intro h
    have := h 2 3 (by simp)
    simp at this

/-- No integer `k ≥ 2` divides both displayed orders `3` and `5`. That is the paper's reason the example is not a perfect power. The general rule `v_p(a^k) = k * v_p(a)` is not proved in this file. -/
theorem no_common_power_exponent (k : Nat) (hk : 2 ≤ k) : ¬ (k ∣ 3 ∧ k ∣ 5) := by
  intro h
  have h1 : k ∣ Nat.gcd 3 5 := Nat.dvd_gcd h.1 h.2
  have hk1 : k = 1 := by
    simpa using (Nat.dvd_one.mp (by simpa using h1))
  exact absurd hk1 (Nat.ne_of_gt (Nat.lt_of_lt_of_le (by decide : 1 < 2) hk))
