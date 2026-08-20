# PS4 offline protocol/rules sheet — Memory Scramble

## Board file

First line is `ROWSxCOLUMNS`, followed by exactly `ROWS*COLUMNS` newline-terminated card lines in row-major order. Rows/columns are nonnegative decimal integers in the grammar; each card token is nonempty and contains no whitespace/newlines. `Board.parseFromFile(filename)` returns a promise for a new board or rejects if the file cannot be read or parsed as a valid board.

## Board-state wire format

The response begins with `ROWSxCOLUMNS`, then one line per space in row-major order:

- `none` — no card remains there
- `down` — face-down card
- `up CARD` — face-up but not controlled by the requesting player
- `my CARD` — face-up and controlled by the requesting player

Player IDs are nonempty alphanumeric/underscore strings.

## Per-player gameplay state

A player is either seeking a first card, or has/just attempted a pair. Cards can be face down, face up uncontrolled, face up controlled by one player, or removed. Your representation and API are yours to design, but the RI must make impossible states (e.g. two controllers for one card, controlled face-down card) unrepresentable or immediately detectable.

## Flip rules, paraphrased

### Attempting a first card

- Empty space: fail.
- Face down: turn it up and give this player control.
- Face up and uncontrolled: give this player control.
- Face up and controlled by somebody else: **wait asynchronously** until the attempt can either acquire the card or fail because the board changed. Other players continue normally while this request waits.

### Attempting a second card

- Empty space: fail and release the first card (which remains face up for now).
- Any currently controlled face-up card (including one's own first card): fail immediately rather than waiting; release the first card.
- Otherwise reveal the candidate if needed. If the two card strings match, retain control of both for now. If they differ, release control of both; they remain face up until the player's next move.

### Before that player's next first-card attempt

Resolve the previous pair:

- If it was a match, remove both cards.
- Otherwise, each previous nonmatching card turns back down only if it still exists, is face up, and is currently uncontrolled. Another player's control prevents it from being turned down.

## Command API

```ts
look(board, playerId): Promise<string>
flip(board, playerId, row, column): Promise<string>
map(board, playerId, f): Promise<string>
watch(board, playerId): Promise<string>
```

`look` returns current board state from that player's perspective.

`flip` executes one flip attempt and returns the resulting perspective; reject the promise on rule-defined failure. Coordinates are zero-based `(row,column)` from top-left and must be in bounds.

`map` asynchronously replaces every card string by `await f(card)` without disturbing game state. Other operations must be able to interleave. If two cards match at the start of a map, players must never observe an intermediate state in which only one has changed (pairwise consistency). Multiple map operations may interleave without unexpected errors or unnecessarily serializing each other.

`watch` waits for a meaningful board change and then returns the new board state from the requesting player's perspective. Design your Board notification mechanism so this is promise-based rather than polling/busy-waiting.

The assignment expects `commands.ts` to remain tiny glue: substantive game logic belongs in well-tested Board operations.
