import type { IntervalSet } from './intervalset.js';
import type { Interval } from './interval.js';

const todo = (name:string): never => { throw new Error(`TODO: ${name}`); };

export class RepMapIntervalSet<Label> implements IntervalSet<Label> {
  // Required public-handout rep shape. Document AF, RI, and rep-exposure safety here.
  private readonly startMap: Map<Label, bigint> = new Map();
  private readonly endMap: Map<bigint, bigint> = new Map();
  public constructor() { void this.startMap; void this.endMap; }
  private checkRep(): void { /* TODO */ }
  public add(start: bigint, end: bigint, label: Label): void { void start; void end; void label; this.checkRep(); todo('RepMapIntervalSet.add'); }
  public interval(label: Label): Interval | undefined { void label; return todo('RepMapIntervalSet.interval'); }
  public labels(): Set<Label> { return todo('RepMapIntervalSet.labels'); }
  public toString(): string { return todo('RepMapIntervalSet.toString'); }
}

export class RepArrayIntervalSet<Label> implements IntervalSet<Label> {
  // Required public-handout rep shape. Decide how valueList encodes interval endpoints.
  private readonly labelList: Array<Label> = [];
  private readonly valueList: Array<bigint> = [];
  public constructor() { void this.labelList; void this.valueList; }
  private checkRep(): void { /* TODO */ }
  public add(start: bigint, end: bigint, label: Label): void { void start; void end; void label; this.checkRep(); todo('RepArrayIntervalSet.add'); }
  public interval(label: Label): Interval | undefined { void label; return todo('RepArrayIntervalSet.interval'); }
  public labels(): Set<Label> { return todo('RepArrayIntervalSet.labels'); }
  public toString(): string { return todo('RepArrayIntervalSet.toString'); }
}

export type IntervalSetCtor = new <Label>() => IntervalSet<Label>;
export function implementationsForTesting(): IntervalSetCtor[] { return [RepMapIntervalSet, RepArrayIntervalSet]; }
