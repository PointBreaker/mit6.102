# PS2 offline specification sheet

## `Interval`
Immutable half-open interval `[start,end)` with `end > start` and readonly bigint endpoints.

## `IntervalSet<Label>`
Mutable mapping from unique labels to non-overlapping half-open intervals. Labels are compared with JavaScript `===` and must not be `null`, `undefined`, or `NaN`.

```ts
interface IntervalSet<Label> {
  add(start: bigint, end: bigint, label: Label): void;
  interval(label: Label): Interval | undefined;
  labels(): Set<Label>;
}
```

`add` is idempotent when the exact same labeled interval already exists. It throws `IntervalConflictError` if the same label already denotes a different interval, or a different label already occupies an overlapping interval. Adjacency is legal because intervals are half-open.

The returned set from `labels()` and returned `Interval` values must not expose mutable representation state.

## Required reps

`RepMapIntervalSet` starts with exactly these conceptual fields:

```ts
startMap: Map<Label,bigint>
endMap: Map<bigint,bigint>
```

`RepArrayIntervalSet` uses exactly:

```ts
labelList: Array<Label>
valueList: Array<bigint>
```

You must determine the AF/RI and how the second map / value array encodes the abstract intervals. Document AF, RI, SRE, implement `checkRep()`, and provide useful `toString()` output.

## `MultiIntervalSet<Label>`
A label may own multiple intervals, but **no intervals overlap globally**, even when labels are the same. Constructor optionally receives an `IntervalSet<Label>` as initial content.

```ts
add(start,end,label): void
clear(): boolean
intervals(label): IntervalSet<number>
labels(): Set<Label>
```

`intervals(label)` returns a fresh interval set whose integer labels 0,1,... enumerate that label's intervals from lowest to highest. `clear()` reports whether anything was removed. Its representation must itself use `IntervalSet` as a building block.

## `similarity`

```ts
type LabelSimilarity = [string,string,number];
similarity(defs, setA, setB): number
```

The client can provide symmetric similarity values in `[0,1]` for selected string-label pairs. Unlisted equal labels have similarity 1; unlisted unequal labels 0. For two nonempty multi-interval sets, partition the overall span at every interval boundary; accumulate each subspan length times the similarity of the labels covering it (0 if one/both sides have no label), then divide by the total span. Two empty sets have similarity 0.

PS2 additionally requires you to design and use a helper ADT that makes `similarity` safer/clearer/more changeable.
