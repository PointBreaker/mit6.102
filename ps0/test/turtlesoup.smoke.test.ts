import assert from 'node:assert/strict';
import { describe, it } from 'mocha';
import { RecordingTurtle } from '../src/turtle.js';
import { distance, drawSquare } from '../src/turtlesoup.js';

describe('PS0 smoke checks', () => {
  it('distance handles a 3-4-5 triangle', () => assert.equal(distance({x:0,y:0},{x:3,y:4}), 5));
  it('drawSquare issues four forward moves and returns to its start', () => {
    const turtle = new RecordingTurtle(); drawSquare(turtle, 10);
    assert.equal(turtle.commands.filter(c => c.kind === 'forward').length, 4);
    const [x,y]=turtle.position; assert.ok(Math.abs(x)<1e-9 && Math.abs(y)<1e-9);
  });
});
