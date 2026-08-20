# PS2 — Multi-Startup Set

Official handout: https://web.mit.edu/6.102/www/sp26/psets/ps2/

Public TypeDoc: https://web.mit.edu/6.102/www/sp26/psets/ps2/doc/

## Required progression

1. Design a legal-client test suite for `IntervalSet<string>`.
2. Implement `RepMapIntervalSet` using the required two-map representation.
3. Generalize it to arbitrary labels compared by `===`.
4. Implement `RepArrayIntervalSet` using the required parallel-array representation.
5. Select one implementation in `makeIntervalSet`.
6. Test/implement `MultiIntervalSet`, whose rep must use `IntervalSet`.
7. Test/specify/implement `similarity`, including a helper ADT of your own design.

For every implementation class, explicitly document AF, RI, `checkRep`, and safety from rep exposure.
