import assert from 'node:assert/strict';
import { describe, it } from 'mocha';
import { lerpColor } from '../src/colors.js';
import { forTestingOnly } from '../src/lerp.js';

describe('PS1 smoke checks', () => {
  it('a lerp implementation can hit a midpoint', () => assert.equal(forTestingOnly.lerpWeak(0,10,0.5), 5));
  it('lerpColor can interpolate grayscale', () => assert.deepEqual(lerpColor([0,0,0],[128,128,128],0.25), [32,32,32]));
});
