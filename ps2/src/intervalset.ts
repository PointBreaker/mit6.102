import { Interval } from './interval.js';

export class IntervalConflictError extends Error {}
export interface IntervalSet<Label> {
  add(start: bigint, end: bigint, label: Label): void;
  interval(label: Label): Interval | undefined;
  labels(): Set<Label>;
}

export function makeIntervalSet<Label>(): IntervalSet<Label> {
  throw new Error('TODO: select one completed IntervalSet implementation');
}
