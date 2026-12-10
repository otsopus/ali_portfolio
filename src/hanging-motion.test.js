import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceMotion, constrainMotion, restingMotion, stringPath } from './hanging-motion.js';

test('a released keepsake swings past rest and settles without an endless loop', () => {
  const state = { ...restingMotion(), x: 70, y: 30, angle: -10, vx: 300, vy: 120 };
  let crossedRest = false, moving = true, frames = 0;
  while (moving && frames++ < 600) {
    moving = advanceMotion(state, 1 / 60);
    crossedRest ||= state.x < 0;
    assert.ok(Object.values(state).every(Number.isFinite));
  }
  assert.ok(crossedRest);
  assert.ok(frames < 300);
  assert.deepEqual(state, restingMotion());
});

test('pointer movement stays bounded and loses velocity at the composition edge', () => {
  const state = { ...restingMotion(), x: 500, y: -500, vx: 350, vy: -250, angle: 90 };
  constrainMotion(state, { minX: -30, maxX: 80, minY: -20, maxY: 40 });
  assert.equal(state.x, 80);
  assert.equal(state.y, -20);
  assert.equal(state.vx, 0);
  assert.equal(state.vy, 0);
  assert.equal(state.angle, 12);
});

test('release remains stable across slow frames', () => {
  const state = { ...restingMotion(), x: -80, y: 50, angle: 12, vx: -350 };
  let moving = true;
  for (let i = 0; i < 300 && moving; i++) moving = advanceMotion(state, .15);
  assert.equal(moving, false);
  assert.deepEqual(state, restingMotion());
});

test('the string terminates at the moved clip rather than its resting position', () => {
  const anchor = { x: 50, y: 20 };
  assert.ok(stringPath(anchor, { x: 90, y: 160 }).startsWith('M 50 20 Q '));
  assert.ok(stringPath(anchor, { x: 90, y: 160 }).endsWith(' 90 160'));
});
