export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export const restingMotion = () => ({ x: 0, y: 0, angle: 0, vx: 0, vy: 0, va: 0 });

// Small fixed steps keep the release stable after a slow frame or a fast pointer flick.
export function advanceMotion(state, elapsed) {
  const steps = Math.max(1, Math.ceil(Math.min(elapsed, .05) / (1 / 120)));
  const dt = Math.min(elapsed, .05) / steps;
  for (let i = 0; i < steps; i++) {
    state.vx += (-105 * state.x - 12 * state.vx) * dt;
    state.vy += (-170 * state.y - 19 * state.vy) * dt;
    const tilt = clamp(-state.x * .12 - state.vx * .012, -12, 12);
    state.va += (95 * (tilt - state.angle) - 13 * state.va) * dt;
    state.x += state.vx * dt;
    state.y += state.vy * dt;
    state.angle += state.va * dt;
  }
  if (Math.abs(state.x) + Math.abs(state.y) + Math.abs(state.angle) < .12 &&
      Math.abs(state.vx) + Math.abs(state.vy) + Math.abs(state.va) < .3) {
    Object.assign(state, restingMotion());
    return false;
  }
  return true;
}

export function constrainMotion(state, bounds) {
  const x = clamp(state.x, bounds.minX, bounds.maxX);
  const y = clamp(state.y, bounds.minY, bounds.maxY);
  if (x !== state.x) state.vx = 0;
  if (y !== state.y) state.vy = 0;
  state.x = x;
  state.y = y;
  state.angle = clamp(state.angle, -12, 12);
}

export function stringPath(anchor, clip) {
  const slack = Math.min(8, Math.max(0, (clip.y - anchor.y) * .045));
  return `M ${anchor.x} ${anchor.y} Q ${(anchor.x + clip.x) / 2 + slack} ${(anchor.y + clip.y) / 2} ${clip.x} ${clip.y}`;
}
