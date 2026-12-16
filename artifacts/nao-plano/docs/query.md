# Query

Before editing code, content JSON, or a tool prompt, write this block. Empty fields mean you have not looked at the object yet.

```yaml
query:
  quantity: stable.id
  n: 2000
  visible: 3
  layers_changed: [5]
  classes: { 2: four-or-more, 5: order-three }
  occupation: fermionic
  temperature: 0.2
  reading: jet
  wire: none
  outside_hot_path: true
  reality: "fixed seed; two identical runs"
  dictionary:
    n: 1048576
    word_bits: 64
    dynamic: true
    structure: fusion
```

Rules of the block:

- `quantity` exists in the schema, or it will exist in this change.
- `layers_changed` lists primes, not adjectives. `classes` names the class of each. Order 3 on a prime ≥ 5 is not written as "powerful".
- `wire` is `none` or the `id` of a wire in `wires.json`.
- `outside_hot_path: false` means the change runs inside the playable loop. In that same answer, give the frame time and say why the spectrum cannot be precomputed earlier.
- If the task touches no number (UI copy only, a color only), write `quantity: none` and stop. Do not insert a layer where there is no integer.
- `dictionary` is required only when the task adds or changes a map. `structure` is the value `adviseDictionary` returned. Omit the block otherwise. Do not write "hash map" in its place.

The query is not a comment in the code. You write it. On a drop-in, the player's result comes first and this block follows. The user is not asked to fill it.
