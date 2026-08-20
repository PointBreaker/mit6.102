import assert from 'node:assert/strict';
import { describe, it } from 'mocha';
import { parse } from '../src/expression.js';

describe('PS3 smoke checks', () => {
  it('a parsed primitive should round-trip through toString', () => {
    const e=parse('cat.jpg'); assert.ok(e.equalValue(parse(e.toString())));
  });
});
