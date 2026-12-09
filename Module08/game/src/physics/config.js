// All dimensions are metres; zero elevation is the cloth surface.
export const LENGTH = 2.540;
export const WIDTH = 1.270;
export const HALF_L = LENGTH / 2;
export const HALF_W = WIDTH / 2;
export const RADIUS = 0.05715 / 2;
export const BALL_MASS = 0.170;
export const POCKET_RADIUS = 0.088;
export const CORNER_GAP = 0.105;
export const SIDE_GAP = 0.108;
export const CUSHION_DEPTH = 0.055;
export const CUSHION_HEIGHT = 0.085;
export const FIXED_STEP = 1 / 360;
export const MAX_SUBSTEPS = 36;
export const MAX_SPEED = 4.7;
export const ROLL_DECEL = 0.32;
export const ROLL_DRAG = 0.055;
export const STOP_SPEED = 0.018;
export const REST_TIME = 0.20;
export const BALL_RESTITUTION = 0.94;
export const RAIL_RESTITUTION = 0.82;
export const MAX_PULLBACK_MM = 250;

export const POCKETS = [
  [-HALF_L, -HALF_W], [0, -HALF_W], [HALF_L, -HALF_W],
  [-HALF_L, HALF_W], [0, HALF_W], [HALF_L, HALF_W],
].map(([x, z], id) => ({ id, x, z, radius: POCKET_RADIUS }));

// Rail noses lie precisely on the playable rectangle; segments leave six gaps.
export const RAILS = [];
for (const sign of [-1, 1]) {
  for (const [a, b] of [[-HALF_L + CORNER_GAP, -SIDE_GAP], [SIDE_GAP, HALF_L - CORNER_GAP]]) {
    RAILS.push({ axis: 'x', from: a, to: b, edge: sign * HALF_W, sign });
  }
  RAILS.push({ axis: 'z', from: -HALF_W + CORNER_GAP, to: HALF_W - CORNER_GAP, edge: sign * HALF_L, sign });
}

export function rackPositions() {
  const spacing = RADIUS * 2 + 0.0008;
  const order = [1, 9, 2, 3, 8, 10, 11, 4, 12, 5, 6, 13, 7, 14, 15];
  const points = [{ number: 0, x: -HALF_L / 2, z: 0 }];
  let index = 0;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col <= row; col++) {
      points.push({ number: order[index++], x: 0.535 + row * spacing * Math.sqrt(3) / 2,
        z: (col - row / 2) * spacing });
    }
  }
  return points;
}

export function shotSpeed(power) {
  return MAX_SPEED * Math.pow(Math.max(0, Math.min(100, power)) / 100, 0.88);
}

export function angleVector(deg) {
  const radians = deg * Math.PI / 180;
  return { x: Math.cos(radians), z: Math.sin(radians) };
}
