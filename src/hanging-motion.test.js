import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceMotion, constrainMotion, createHangingLayout, moveTether, pendulumPose, restingMotion, stringPath } from './hanging-motion.js';

const tether = (length = 200) => ({ anchor: { x: 250, y: 29 }, length, width: 150, height: 180, stageWidth: 500 });

test('a released print follows a fixed-length arc around its top anchor and settles', () => {
  const rope = tether();
  const state = { ...restingMotion(), theta: .3, omega: .5 };
  let crossedRest = false, moving = true, frames = 0;
  while (moving && frames++ < 1200) {
    moving = advanceMotion(state, 1 / 60, rope.length);
    const pose = pendulumPose(state, rope);
    assert.ok(Math.abs(Math.hypot(pose.x - rope.anchor.x, pose.y - rope.anchor.y) - rope.length) < 1e-8);
    crossedRest ||= state.theta < 0;
  }
  assert.ok(crossedRest);
  assert.ok(frames < 1200);
  assert.deepEqual(state, restingMotion());
});

test('longer strings swing more slowly', () => {
  const short = { ...restingMotion(), theta: .2 };
  const long = { ...restingMotion(), theta: .2 };
  for (let i = 0; i < 20; i++) { advanceMotion(short, 1 / 60, 60); advanceMotion(long, 1 / 60, 600); }
  assert.ok(short.theta < long.theta);
});

test('vertical dragging changes the string length and release preserves it', () => {
  const rope = tether(120), state = restingMotion();
  moveTether(state, rope, { x: 280, y: 340 }, 700);
  const adjusted = rope.length;
  assert.ok(adjusted > 300);
  for (let i = 0; i < 900; i++) advanceMotion(state, 1 / 60, rope.length);
  assert.equal(rope.length, adjusted);
  assert.ok(Math.abs(pendulumPose(state, rope).y - (rope.anchor.y + adjusted)) < .01);
});

test('a strong flick and a delayed frame remain finite and inside angular bounds', () => {
  const rope = tether();
  const state = { ...restingMotion(), theta: 2, omega: 8, tilt: 50 };
  constrainMotion(state, rope);
  assert.ok(Math.abs(state.theta) <= .55);
  assert.equal(state.omega, 0);
  let moving = true;
  for (let i = 0; i < 1000 && moving; i++) moving = advanceMotion(state, .15, rope.length);
  assert.ok(Object.values(state).every(Number.isFinite));
  assert.equal(moving, false);
});

test('mobile layouts keep every keepsake clear of the portrait and the note below the prints', () => {
  for (const width of [250, 265, 320, 350]) {
    const sizes = [
      { id: 'portrait', width: width * .64, height: 272 },
      { id: 'advocacy', width: width * .42, height: width * .42 + 53 },
      { id: 'paburrito', width: width * .42, height: width * .42 * 1.25 + 53 },
      { id: 'note', width: Math.min(210, width * .76), height: 90 },
    ];
    const layout = createHangingLayout(width, sizes, true);
    const portrait = layout.tethers.find(item => item.id === 'portrait');
    const note = layout.tethers.find(item => item.id === 'note');
    for (const print of layout.tethers.filter(item => item.id !== 'portrait')) {
      assert.ok(print.top >= portrait.top + portrait.height + 32);
    }
    for (const print of layout.tethers.filter(item => item.id === 'advocacy' || item.id === 'paburrito')) {
      assert.ok(note.top >= print.top + print.height + 32);
    }
    assert.ok(layout.height > note.top + note.height);
    assert.ok(layout.tethers.every(item => item.anchor.y < item.top && item.length > 0));
  }
});

test('strings terminate exactly at the current pendulum attachment', () => {
  const rope = tether(), state = { ...restingMotion(), theta: .1 };
  const pose = pendulumPose(state, rope);
  assert.equal(stringPath(rope.anchor, pose), `M 250 29 L ${pose.x} ${pose.y}`);
});
