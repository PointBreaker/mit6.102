export interface MemeExpression {
  equalValue(that: MemeExpression): boolean;
  toString(): string;
}

export function parse(input:string): MemeExpression { void input; throw new Error('TODO: parse'); }
