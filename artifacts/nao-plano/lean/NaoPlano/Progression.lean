/-
Placement facts taken from the 14 December 2026 note on
Erdős–Mollin–Walsh. This file does not prove the conjecture.
It checks the witness pair and the naming of a powerful factorization.
-/

def powerful (layers : List (Nat × Nat)) : Prop :=
  ∀ p e, (p, e) ∈ layers → 2 ≤ e

theorem one_is_powerful : powerful [] := by
  intro _ _ h
  cases h

theorem eight_and_nine :
    powerful [(2, 3)] ∧ powerful [(3, 2)] ∧ ¬ powerful [(2, 1), (5, 1)] := by
  refine ⟨?_, ?_, ?_⟩
  · intro _ _ h
    simp at h
    omega
  · intro _ _ h
    simp at h
    omega
  · intro h
    have := h 2 1 (by simp)
    omega

theorem eight_times_nine : 8 * 9 = 72 ∧ 9 - 8 = 1 := by
  decide
