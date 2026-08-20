import type { MemeExpression } from './expression.js';

// TODO: design immutable AST variant classes here.
// Every variant should document its abstraction function / immutability argument as appropriate,
// implement structural equalValue(), and produce a parsable toString().
export type AstPlaceholder = MemeExpression;
