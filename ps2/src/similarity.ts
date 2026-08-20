import type { MultiIntervalSet } from './multiintervalset.js';
export type LabelSimilarity = [string,string,number];
export function similarity(similarities:LabelSimilarity[], setA:MultiIntervalSet<string>, setB:MultiIntervalSet<string>):number {
  void similarities; void setA; void setB; throw new Error('TODO: design helper ADT, test, then implement similarity');
}

// TODO: PS2 explicitly requires you to design one helper ADT here before implementing similarity.
