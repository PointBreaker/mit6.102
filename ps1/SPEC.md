# PS1 offline specification sheet

PS1 is intentionally a **specification + testing** assignment. Some specs below are complete because MIT provides them; the `lerp` and Bézier exercises are intentionally incomplete because strengthening/weakening them is your work.

## Types

```ts
type Color = [number, number, number]; // integer RGB components in 0..255
type Point = { x: number; y: number };
```

Floating-point checks in the assignment use tolerance `0.001`.

## `lerp(v0, v1, t): number`
The starter leaves the detailed spec for you. First create an intentionally weak version useful to `lerpColor`; later strengthen it enough to support `interpolate`. Write distinct legal-client tests for both specs.

## `lerpColor(c0, c1, t): Color`
For `0 <= t <= 1`, interpolate each RGB component linearly and round each result to the nearest integer using half-up behavior.

## `fillGradient(colors: Map<number,Color>): number`
The input map initially contains colors at selected integer steps. Mutate it so every integer key between the initial minimum and maximum exists. Preserve original colors; fill missing steps by linear interpolation between the nearest original lower/higher keys, rounding RGB components half-up. Return how many keys were inserted. The public spec bounds the gap size to keep arithmetic manageable.

## `makePalette(color, n): Color[]`
For nonnegative integer `n`, convert the base color to HSL and return the distinct RGB colors obtained by selecting hues evenly around the 360-degree hue circle while preserving saturation/lightness. Conversion back to RGB is rounded half-up.

## `interpolate(v0, v1, easing, t): number`
`0 <= t <= 1`. Evaluate the easing function at `t`, then linearly interpolate from `v0` to `v1` using that result. The easing result itself is not required to lie in `[0,1]`. Reject `t` outside `[0,1]`.

## Bézier functions

The public starter deliberately gives overly restrictive placeholder parameters (`renameMe: 0` and `renameMe: undefined`). Your task is to rename them and weaken those static preconditions while **strengthening** the overall specs.

`bezierInterpolate` must work as a generally useful helper and must reject an empty control-point list. `bezierPath` receives a nonempty control-point list plus an easing function constrained to map the input interpolation range onto the curve; you decide a stronger useful contract and output sampling contract without adding new exceptional cases.

## Animation toolbox

Design at most three functions that make the two handout animations concise. Specs → tests → implementation. The point is API design, so the starter does not choose those functions for you.
