export type Point = { x: number; y: number };
const todo = (name: string): never => { throw new Error(`TODO: specify + implement ${name}`); };

// These deliberately weak/awkward starter signatures mirror the public TypeDoc exercise.
export function bezierInterpolate(controlPoints: Point[], renameMe: 0): Point { void controlPoints; void renameMe; return todo('bezierInterpolate'); }
export function bezierPath(controlPoints: Point[], easing:(ti:number)=>number, renameMe: undefined): Point[] { void controlPoints; void easing; void renameMe; return todo('bezierPath'); }
