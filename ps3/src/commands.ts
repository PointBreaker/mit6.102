import type { MemeExpression } from './expression.js';
import type { ImageLibrary } from './imagelibrary.js';

export function size(expression:MemeExpression, library:ImageLibrary):string {
  void expression; void library; throw new Error('TODO: keep this as glue over your recursive MemeExpression size operation');
}
export function image(expression:MemeExpression, library:ImageLibrary):string {
  void expression; void library; throw new Error('TODO: keep this as glue over your recursive MemeExpression render operation');
}
