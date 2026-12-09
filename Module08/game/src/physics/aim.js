import { angleVector, HALF_L, HALF_W, RADIUS, RAILS, POCKETS } from './config.js';

// Ray for the moving cue-ball centre, with target balls expanded by its radius.
export function predictAim(origin, angle, balls) {
  const dir = angleVector(angle);
  let best = { distance: Infinity, kind: 'none' };
  for (const ball of balls) {
    if (ball.number === 0 || ball.pocketed) continue;
    const pos = ball.body.position;
    const dx = pos.x - origin.x, dz = pos.z - origin.z;
    const projection = dx * dir.x + dz * dir.z;
    const discriminant = (2 * RADIUS) ** 2 - (dx * dx + dz * dz - projection * projection);
    if (projection <= 0 || discriminant < 0) continue;
    const t = projection - Math.sqrt(Math.max(0, discriminant));
    if (t >= 0 && t < best.distance) best = { distance: t, kind: 'ball', number: ball.number, target: { x: pos.x, z: pos.z } };
  }
  // Cushion faces and rounded segment ends; gaps remain available to pockets.
  for (const rail of RAILS) {
    const along = rail.axis;
    const normal = along === 'x' ? 'z' : 'x';
    const face = rail.edge - rail.sign * RADIUS;
    if (Math.abs(dir[normal]) > 1e-10) {
      const t = (face - origin[normal]) / dir[normal];
      const a = origin[along] + dir[along] * t;
      if (t >= 0 && a >= rail.from && a <= rail.to && t < best.distance) best = { distance: t, kind: 'rail' };
    }
    for (const endpoint of [rail.from, rail.to]) {
      const x = along === 'x' ? endpoint : rail.edge;
      const z = along === 'z' ? endpoint : rail.edge;
      const dx = x - origin.x, dz = z - origin.z;
      const projection = dx * dir.x + dz * dir.z;
      const disc = RADIUS ** 2 - (dx * dx + dz * dz - projection * projection);
      if (projection > 0 && disc >= 0) {
        const t = projection - Math.sqrt(disc);
        if (t >= 0 && t < best.distance) best = { distance: t, kind: 'rail' };
      }
    }
  }
  for (const p of POCKETS) {
    const dx = p.x - origin.x, dz = p.z - origin.z;
    const projection = dx * dir.x + dz * dir.z;
    const disc = p.radius ** 2 - (dx * dx + dz * dz - projection * projection);
    if (projection > 0 && disc >= 0) {
      const t = projection - Math.sqrt(disc);
      if (t >= 0 && t < best.distance) best = { distance: t, kind: 'pocket' };
    }
  }
  if (!Number.isFinite(best.distance)) {
    const exits = [Math.abs(dir.x)>1e-10 ? ((dir.x>0?HALF_L:-HALF_L)-origin.x)/dir.x : Infinity,
      Math.abs(dir.z)>1e-10 ? ((dir.z>0?HALF_W:-HALF_W)-origin.z)/dir.z : Infinity];
    best.distance = Math.min(...exits.filter(t => t >= 0));
  }
  best.point = { x: origin.x + best.distance * dir.x, z: origin.z + best.distance * dir.z };
  return best;
}
