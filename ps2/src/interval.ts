export class Interval {
  public constructor(public readonly start: bigint, public readonly end: bigint) {
    if (end <= start) throw new Error('end must be greater than start');
  }
  public toString(): string { return `[${this.start},${this.end})`; }
}
