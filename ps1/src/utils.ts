import assert from 'node:assert/strict';
import type { Color } from './colors.js';

export const TOLERANCE = 0.001;
export function assertApproxEqual(actual:number, expected:number, tolerance=TOLERANCE): void {
  assert.ok(Math.abs(actual-expected) <= tolerance, `expected ${actual} ≈ ${expected}`);
}

// Clean-room utility replacements for the color-conversion helpers the handout says are provided.
export function rgbToHsl([r0,g0,b0]: Color): [number,number,number] {
  const r=r0/255,g=g0/255,b=b0/255, max=Math.max(r,g,b), min=Math.min(r,g,b), d=max-min;
  let h=0; const l=(max+min)/2; const s=d===0?0:d/(1-Math.abs(2*l-1));
  if(d!==0){ if(max===r) h=60*(((g-b)/d)%6); else if(max===g) h=60*((b-r)/d+2); else h=60*((r-g)/d+4); }
  if(h<0) h+=360; return [h,s,l];
}
export function hslToRgb([h,s,l]: [number,number,number]): Color {
  h=((h%360)+360)%360; const c=(1-Math.abs(2*l-1))*s, x=c*(1-Math.abs((h/60)%2-1)), m=l-c/2;
  let rp=0,gp=0,bp=0;
  if(h<60)[rp,gp,bp]=[c,x,0]; else if(h<120)[rp,gp,bp]=[x,c,0]; else if(h<180)[rp,gp,bp]=[0,c,x]; else if(h<240)[rp,gp,bp]=[0,x,c]; else if(h<300)[rp,gp,bp]=[x,0,c]; else [rp,gp,bp]=[c,0,x];
  return [Math.round((rp+m)*255),Math.round((gp+m)*255),Math.round((bp+m)*255)];
}
