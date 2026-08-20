# PS4 — Memory Scramble

Official handout: https://web.mit.edu/6.102/www/sp26/psets/ps4/

Public TypeDoc: https://web.mit.edu/6.102/www/sp26/psets/ps4/doc/

## Core stages

1. Design/test a mutable `Board` ADT and `parseFromFile()`.
2. Connect it to the string-based command API: `look()` and `flip()`.
3. Revise the board for concurrent players. A first-card flip may need to wait without busy-waiting.
4. Implement an asynchronous map operation while preserving observable pairwise consistency.
5. Implement watch/change notification.

The official handout gives the board-file grammar, board-state protocol, and detailed multiplayer rules. Read those rules directly before designing your Board API; the public TypeDoc intentionally exposes only `parseFromFile` because most Board operations are student-designed.
