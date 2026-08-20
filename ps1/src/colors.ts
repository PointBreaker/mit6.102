export type Color = [number, number, number];
const todo = (name: string): never => { throw new Error(`TODO: implement ${name}`); };

export function lerpColor(c0: Color, c1: Color, t: number): Color { void c0; void c1; void t; return todo('lerpColor'); }
export function fillGradient(colors: Map<number, Color>): number { void colors; return todo('fillGradient'); }
export function makePalette(color: Color, n: number): Color[] { void color; void n; return todo('makePalette'); }
export function interpolate(v0: number, v1: number, easing: (ti:number)=>number, t:number): number { void v0; void v1; void easing; void t; return todo('interpolate'); }
