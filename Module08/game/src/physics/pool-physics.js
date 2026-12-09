import * as CANNON from 'cannon-es';
import { HALF_L, HALF_W, RADIUS, BALL_MASS, POCKETS, RAILS, CUSHION_DEPTH,
  CUSHION_HEIGHT, FIXED_STEP, MAX_SUBSTEPS, MAX_SPEED, STOP_SPEED, REST_TIME,
  ROLL_DECEL, ROLL_DRAG, BALL_RESTITUTION, RAIL_RESTITUTION, rackPositions,
  angleVector, shotSpeed } from './config.js';

export class PoolPhysics {
  constructor(onEvent = () => {}) {
    this.onEvent = onEvent;
    this.world = new CANNON.World({ gravity: new CANNON.Vec3(0, 0, 0) });
    this.world.allowSleep = false;
    this.world.solver.iterations = 30;
    this.world.solver.tolerance = 1e-8;
    this.world.broadphase = new CANNON.SAPBroadphase(this.world);
    this.world.defaultContactMaterial.friction = 0;
    this.ballMaterial = new CANNON.Material('ball');
    this.railMaterial = new CANNON.Material('cushion');
    const options = { friction: 0, contactEquationStiffness: 1e8, contactEquationRelaxation: 3 };
    this.world.addContactMaterial(new CANNON.ContactMaterial(this.ballMaterial, this.ballMaterial,
      { ...options, restitution: BALL_RESTITUTION }));
    this.world.addContactMaterial(new CANNON.ContactMaterial(this.ballMaterial, this.railMaterial,
      { ...options, restitution: RAIL_RESTITUTION }));
    this.rails = RAILS.map(rail => this.createRail(rail));
    this.balls = [];
    this.accumulator = 0;
    this.restElapsed = REST_TIME;
    this.reset();
  }

  createRail(rail) {
    const along = (rail.to - rail.from) / 2;
    const center = (rail.from + rail.to) / 2;
    const edge = rail.edge + rail.sign * CUSHION_DEPTH / 2;
    const half = rail.axis === 'x'
      ? new CANNON.Vec3(along, CUSHION_HEIGHT / 2, CUSHION_DEPTH / 2)
      : new CANNON.Vec3(CUSHION_DEPTH / 2, CUSHION_HEIGHT / 2, along);
    const pos = rail.axis === 'x' ? new CANNON.Vec3(center, CUSHION_HEIGHT/2, edge)
      : new CANNON.Vec3(edge, CUSHION_HEIGHT/2, center);
    const body = new CANNON.Body({ mass: 0, material: this.railMaterial, position: pos,
      shape: new CANNON.Box(half) });
    body.isRail = true;
    this.world.addBody(body);
    return body;
  }

  createBall(point) {
    const body = new CANNON.Body({ mass: BALL_MASS, material: this.ballMaterial,
      position: new CANNON.Vec3(point.x, RADIUS, point.z), shape: new CANNON.Sphere(RADIUS),
      linearDamping: 0, angularDamping: 0, fixedRotation: true,
      linearFactor: new CANNON.Vec3(1, 0, 1), angularFactor: new CANNON.Vec3(0, 0, 0) });
    const ball = { number: point.number, body, pocketed: false, lastX: point.x, lastZ: point.z };
    body.ballNumber = point.number;
    body.addEventListener('collide', ({ body: other, contact }) => {
      const impact = Math.abs(contact.getImpactVelocityAlongNormal());
      // Rule observation is independent of the sound threshold and pair de-duplication.
      if (point.number === 0 && Number.isInteger(other.ballNumber) && other.ballNumber > 0 && this.firstContactPending) {
        this.recordContact(other.ballNumber);
      }
      if (impact < 0.12 || (!other.isRail && body.id > other.id)) return;
      this.onEvent({ type: other.isRail ? 'rail' : 'collision', speed: impact, number: point.number });
    });
    this.world.addBody(body);
    return ball;
  }

  recordContact(number) {
    this.firstContactPending = false;
    this.onEvent({type: 'cue_contact', number});
  }

  reset() {
    this.firstContactPending = false;
    for (const ball of this.balls) if (!ball.pocketed) this.world.removeBody(ball.body);
    this.balls = rackPositions().map(point => this.createBall(point));
    this.accumulator = 0;
    this.restElapsed = REST_TIME;
  }

  get cue() { return this.balls[0]; }
  get remaining() { return this.balls.slice(1).filter(ball => !ball.pocketed).length; }
  get atRest() { return this.restElapsed >= REST_TIME; }
  get active() { return this.balls.filter(ball => !ball.pocketed); }

  canStrike() { return this.atRest && !this.cue.pocketed; }

  strike(angle, power) {
    if (!this.canStrike() || !Number.isFinite(power) || power <= 0) return false;
    const dir = angleVector(angle);
    const speed = shotSpeed(power);
    this.restElapsed = 0;
    this.firstContactPending = true;
    this.cue.body.applyImpulse(new CANNON.Vec3(BALL_MASS * speed * dir.x, 0, BALL_MASS * speed * dir.z));
    return true;
  }

  update(seconds) {
    this.accumulator += Math.min(Math.max(seconds, 0), FIXED_STEP * MAX_SUBSTEPS);
    let steps = 0;
    while (this.accumulator + 1e-10 >= FIXED_STEP && steps < MAX_SUBSTEPS) {
      this.step();
      this.accumulator -= FIXED_STEP;
      steps++;
    }
    return steps;
  }

  step() {
    // Planar approximation: ball centres remain at one radius above the cloth.
    if (this.firstContactPending && !this.cue.pocketed) {
      // Cannon may retain contact across turns. Count a touching ball when the cue moves into it.
      const {position, velocity} = this.cue.body;
      for (const ball of this.active) {
        if (!ball.number) continue;
        const dx = ball.body.position.x - position.x, dz = ball.body.position.z - position.z;
        if (dx * velocity.x + dz * velocity.z > 0 && Math.hypot(dx, dz) <= 2 * RADIUS + 1e-6) {
          this.recordContact(ball.number);
          break;
        }
      }
    }
    this.world.step(FIXED_STEP);
    let moving = false;
    for (const ball of this.active) {
      const b = ball.body;
      b.position.y = RADIUS;
      b.velocity.y = 0;
      b.angularVelocity.setZero();
      if (this.checkPocket(ball)) continue;
      let speed = Math.hypot(b.velocity.x, b.velocity.z);
      if (speed > MAX_SPEED) {
        b.velocity.x *= MAX_SPEED / speed;
        b.velocity.z *= MAX_SPEED / speed;
        speed = MAX_SPEED;
      }
      const remainingSpeed = speed - (ROLL_DECEL + ROLL_DRAG * speed) * FIXED_STEP;
      if (remainingSpeed <= STOP_SPEED) {
        b.velocity.setZero();
      } else {
        const scale = remainingSpeed / speed;
        b.velocity.x *= scale;
        b.velocity.z *= scale;
        moving = true;
      }
      // Keep the simulation bounded if an unusual numerical escape occurs.
      const limits = [[ 'x', HALF_L ], [ 'z', HALF_W ]];
      for (const [axis, half] of limits) {
        if (Math.abs(b.position[axis]) > half + RADIUS * 1.5) {
          const sign = Math.sign(b.position[axis]);
          b.position[axis] = sign * (half - RADIUS);
          if (sign * b.velocity[axis] > 0) b.velocity[axis] *= -RAIL_RESTITUTION;
          b.aabbNeedsUpdate = true;
          this.onEvent({ type: 'boundary_guard', number: ball.number });
        }
      }
    }
    this.restElapsed = moving ? 0 : Math.min(REST_TIME, this.restElapsed + FIXED_STEP);
  }

  checkPocket(ball) {
    const { x, z } = ball.body.position;
    const pocket = POCKETS.find(p => Math.hypot(x - p.x, z - p.z) <= p.radius);
    if (!pocket) return false;
    ball.pocketed = true;
    ball.body.velocity.setZero();
    this.world.removeBody(ball.body);
    this.onEvent({ type: 'pocket', number: ball.number, pocket: pocket.id });
    return true;
  }

  respotCue() { return this.respotBall(0); }
  respotBall(number) {
    const index=this.balls.findIndex(ball=>ball.number===number);
    if (index < 0 || !this.balls[index].pocketed || !this.atRest) return false;
    const safe = (x, z) => Math.abs(x) < HALF_L - 0.12 && Math.abs(z) < HALF_W - 0.12 &&
      this.active.every(({ body }) => Math.hypot(x - body.position.x, z - body.position.z) > RADIUS * 2 + 0.005);
    let spot = null;
    for (let row = 0; row <= 8 && !spot; row++) {
      for (const sign of [1, -1]) {
        const z = sign * row * 0.07;
        for (let col = 0; col < 15; col++) {
          const x = (number===0?-HALF_L/2:0.535) + (col % 2 ? 1 : -1) * Math.ceil(col / 2) * 0.07;
          if (safe(x, z)) { spot = { number, x, z }; break; }
        }
        if (spot) break;
      }
    }
    if (!spot) return false;
    this.balls[index] = this.createBall(spot);
    return true;
  }
}
