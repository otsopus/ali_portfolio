export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
export const restingMotion = () => ({ theta: 0, omega: 0, tilt: 0, tiltVelocity: 0 });
const degrees = 180 / Math.PI;
const cordY = ratio => 16 + 52 * ratio * (1 - ratio);

// Give the mobile portrait its own clear tier, with the other keepsakes below.
export function createHangingLayout(width, sizes, compact) {
  const size = id => sizes.find(item => item.id === id);
  const portraitTop = compact ? 70 : 82;
  const portraitBottom = portraitTop + size('portrait').height;
  const tops = {
    portrait: portraitTop,
    advocacy: compact ? portraitBottom + 36 : 120,
    paburrito: compact ? portraitBottom + 60 : 156,
  };
  tops.note = Math.max(portraitBottom, tops.advocacy + size('advocacy').height,
    tops.paburrito + size('paburrito').height) + 36;
  const ratios = compact
    ? { portrait: .5, advocacy: .23, paburrito: .77, note: .5 }
    : { portrait: .5, advocacy: .14, paburrito: .86, note: .5 };
  const tethers = sizes.map(item => {
    const anchor = { x: width * ratios[item.id], y: cordY(ratios[item.id]) };
    return { ...item, anchor, length: tops[item.id] - 12 - anchor.y, top: tops[item.id], stageWidth: width };
  });
  return { tethers, height: Math.ceil(Math.max(...tethers.map(item => item.top + item.height)) + 44) };
}

export function pendulumPose(state, tether) {
  return {
    x: tether.anchor.x + Math.sin(state.theta) * tether.length,
    y: tether.anchor.y + Math.cos(state.theta) * tether.length,
    rotation: state.tilt,
  };
}

// Gravity acts around the top anchor, never toward an arbitrary x/y collage slot.
export function advanceMotion(state, elapsed, length) {
  const steps = Math.max(1, Math.ceil(Math.min(elapsed, .05) / (1 / 120)));
  const dt = Math.min(elapsed, .05) / steps;
  for (let i = 0; i < steps; i++) {
    state.omega += (-1400 / Math.max(24, length) * Math.sin(state.theta) - 1.9 * state.omega) * dt;
    state.theta += state.omega * dt;
    const tilt = clamp(state.theta * degrees * .65 + state.omega * 3, -10, 10);
    state.tiltVelocity += (65 * (tilt - state.tilt) - 12 * state.tiltVelocity) * dt;
    state.tilt += state.tiltVelocity * dt;
  }
  if (Math.abs(state.theta) < .0002 && Math.abs(state.omega) < .0003 &&
      Math.abs(state.tilt) < .04 && Math.abs(state.tiltVelocity) < .08) {
    Object.assign(state, restingMotion());
    return false;
  }
  return true;
}

export function constrainMotion(state, tether) {
  const edge = tether.width / 2 + 8;
  const minAngle = Math.max(-.55, Math.asin(clamp((edge - tether.anchor.x) / tether.length, -1, 0)));
  const maxAngle = Math.min(.55, Math.asin(clamp((tether.stageWidth - edge - tether.anchor.x) / tether.length, 0, 1)));
  const theta = clamp(state.theta, minAngle, maxAngle);
  if (theta !== state.theta) state.omega = 0;
  state.theta = theta;
  state.tilt = clamp(state.tilt, -10, 10);
}

export function moveTether(state, tether, point, stageHeight) {
  const x = point.x - tether.anchor.x;
  const y = Math.max(24, point.y - tether.anchor.y);
  // Vertical dragging adjusts the actual string length, which persists after release.
  tether.length = clamp(Math.hypot(x, y), 24, Math.max(24, stageHeight - tether.anchor.y - tether.height - 36));
  state.theta = Math.atan2(x, y);
  constrainMotion(state, tether);
}

export const stringPath = (anchor, clip) => `M ${anchor.x} ${anchor.y} L ${clip.x} ${clip.y}`;
