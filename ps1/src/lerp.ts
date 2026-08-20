const todo = (name: string): never => { throw new Error(`TODO: implement/specify ${name}`); };

function lerpWeak(v0: number, v1: number, t: number): number { void v0; void v1; void t; return todo('lerpWeak'); }
function lerpStrong(v0: number, v1: number, t: number): number { void v0; void v1; void t; return todo('lerpStrong'); }

// During the assignment, switch which implementation is exported as you strengthen the spec.
export const lerp = lerpWeak;
export const forTestingOnly = { lerpWeak, lerpStrong };
