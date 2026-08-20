# PS0 offline specification sheet

This is a concise, independently-written reconstruction of the public PS0 API. Use the official TypeDoc in `../SOURCES.md` when available.

## Turtle boundary

`Turtle` supports `color(PenColor)`, `forward(number)`, `turn(number)`, and `getSVG()`. Heading 0 points upward; positive turns are clockwise.

## Functions to implement

### `drawSquare(turtle, sideLength): void`
Draw a square with the given nonnegative side length. Design tests that inspect turtle actions/state rather than pixels when possible.

### `chordLength(radius, angle): number`
Inputs: `radius > 0`, `0 <= angle < π` radians. Return the Euclidean chord length subtended by the angle.

### `drawApproximateCircle(turtle, radius, numSides): void`
Inputs: positive radius and at least 10 sides. Approximate the circle with a regular polygon. Use exactly `numSides` small counterclockwise turns; after drawing, position and heading must be restored.

### `distance(p1, p2): number`
Return Euclidean distance between two Cartesian points.

### `findPath(points): number[]`
For N target points, return `2N+1` values alternating turn/move and ending with a final turn. Starting at the origin facing +y, executing those commands must visit the targets in order and finish facing +y. Consecutive targets are distinct; the first target is not the origin.

### `drawPersonalArt(turtle): void`
Open-ended turtle drawing. The beta revision emphasizes eliminating unexplained magic numbers and making relationships between constants explicit.
