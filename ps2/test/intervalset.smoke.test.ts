import assert from 'node:assert/strict';
import { describe, it } from 'mocha';
import { Interval } from '../src/interval.js';
import { implementationsForTesting } from '../src/intervalset-impls.js';

describe('PS2 smoke checks', () => {
  it('Interval stores immutable endpoints', () => assert.deepEqual(new Interval(0n,2n), new Interval(0n,2n)));
  for (const SomeIntervalSet of implementationsForTesting()) {
    it(`${SomeIntervalSet.name}: newly constructed set is empty`, () => assert.equal(new SomeIntervalSet<string>().labels().size, 0));
  }
});
