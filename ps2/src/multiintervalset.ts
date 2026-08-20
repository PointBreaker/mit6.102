import type { IntervalSet } from './intervalset.js';
const todo = (name:string): never => { throw new Error(`TODO: ${name}`); };

export class MultiIntervalSet<Label> {
  // TODO: the official assignment requires IntervalSet to appear in this representation.
  public constructor(initial?: IntervalSet<Label>) { void initial; }
  public add(start:bigint,end:bigint,label:Label):void { void start;void end;void label;todo('MultiIntervalSet.add'); }
  public clear():boolean { return todo('MultiIntervalSet.clear'); }
  public intervals(label:Label):IntervalSet<number> { void label; return todo('MultiIntervalSet.intervals'); }
  public labels():Set<Label> { return todo('MultiIntervalSet.labels'); }
  public toString():string { return todo('MultiIntervalSet.toString'); }
}
