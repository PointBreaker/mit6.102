# MIT 6.102 Spring 2026 — Self-Study Starter

A **clean-room self-study scaffold** for the public MIT 6.102 Spring 2026 problem sets.

This repository is intentionally **not** a copy of MIT's private `github.mit.edu` starter repositories and contains **no student solutions**. It reconstructs the public API surface, exercise sequence, runnable TypeScript setup, and a small amount of original smoke-test infrastructure from publicly visible handouts and TypeDoc documentation.

## What is included

| Problem set | Theme | Local scaffold |
|---|---|---|
| PS0 — Turtle Graphics | TypeScript, Git, Mocha, basic functions | `ps0/` |
| PS1 — Specific Graphics | specifications, test-first programming, interpolation, Bézier curves | `ps1/` |
| PS2 — Multi-Startup Set | mutable ADTs, AF/RI, rep exposure, generic types | `ps2/` |
| PS3 — Memely | immutable recursive ADTs, equality, grammar & parsing | `ps3/` |
| PS4 — Memory Scramble | async/concurrency, shared mutable state, HTTP/message passing | `ps4/` |

## Setup

Requires Node.js 22+ (Node 20 should also be fine).

```bash
npm install
npm run typecheck
```

Run a single problem set:

```bash
npm run test:ps0
npm run test:ps1
npm run test:ps2
npm run test:ps3
npm run test:ps4
```

The starter implementations deliberately throw `TODO` errors. That is expected. The provided `*.smoke.test.ts` files are **minimal sanity checks**, not full solutions to the testing exercises. Add your own partition-based tests before implementing each function/ADT.

## Recommended workflow

1. Read the corresponding 6.102 reading(s).
2. Read `psN/ASSIGNMENT.md` plus the offline `psN/SPEC.md`; follow the official links when accessible.
3. Before coding, write partitions/spec notes in `psN/NOTES.md`.
4. Write your own tests in the `*.student.test.ts` files.
5. Implement only enough to pass the tests you have justified.
6. Commit frequently. The course intentionally emphasizes small, test-first commits.

## Important fidelity note

The public site exposes assignment handouts and TypeDoc, but MIT's actual starting-code repos are on authenticated `github.mit.edu`. This project therefore aims for **semantic fidelity**, not byte-for-byte fidelity. Where the public handout intentionally asks the student to design an API or strengthen a specification, this scaffold preserves that design work instead of guessing an answer.

See [`SOURCES.md`](SOURCES.md) for the exact public source pages used.
