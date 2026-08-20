import assert from 'node:assert/strict';
import { describe, it } from 'mocha';
import { Board } from '../src/board.js';

describe('PS4 smoke checks', () => {
  it('parses a valid tiny board', async () => { const b=await Board.parseFromFile(new URL('../boards/tiny.txt', import.meta.url).pathname); assert.ok(b instanceof Board); });
});
