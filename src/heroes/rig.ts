import * as THREE from "three";

/** One arm or leg. Each joint is a group at its pivot, with the limb hanging down along -y. */
export interface Limb {
  /** Shoulder or hip. */
  top: THREE.Group;
  /** Elbow or knee, UPPER below the top. */
  mid: THREE.Group;
  /** Wrist or ankle, LOWER below the middle. */
  end: THREE.Group;
}

/**
 * A humanoid skeleton without any flesh. It faces +z, stands on y = 0 and is about 2.05 tall,
 * so its right side is at -x. Characters hang their meshes on these joints.
 */
export interface Rig {
  body: THREE.Group;
  /** Pelvis, at y = SIZE.hip. */
  hips: THREE.Group;
  /** Waist pivot, at y = SIZE.waist. The torso goes up from here. */
  chest: THREE.Group;
  /** Neck pivot, on the chest. The head goes up from here. */
  head: THREE.Group;
  /** Holds the weapon. */
  rightArm: Limb;
  /** Holds the shield, if there is one. */
  leftArm: Limb;
  rightLeg: Limb;
  leftLeg: Limb;
}

export const SIZE = {
  hip: 0.8, waist: 0.86,
  /** Relative to the chest pivot. */
  shoulderY: 0.5, shoulderX: 0.33, neckY: 0.6,
  upperArm: 0.3, foreArm: 0.27,
  /** Relative to the hips pivot. */
  legX: 0.15, thigh: 0.37, shin: 0.35,
  /** Centre and radius of the head, relative to the neck. */
  headY: 0.27, headR: 0.27,
} as const;

function joint(parent: THREE.Object3D, x: number, y: number, z = 0): THREE.Group {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  parent.add(group);
  return group;
}

function limb(parent: THREE.Object3D, x: number, y: number, upper: number, lower: number): Limb {
  const top = joint(parent, x, y);
  const mid = joint(top, 0, -upper);
  return { top, mid, end: joint(mid, 0, -lower) };
}

export function buildRig(body: THREE.Group): Rig {
  const hips = joint(body, 0, SIZE.hip);
  const chest = joint(body, 0, SIZE.waist);
  return {
    body, hips, chest,
    head: joint(chest, 0, SIZE.neckY),
    rightArm: limb(chest, -SIZE.shoulderX, SIZE.shoulderY, SIZE.upperArm, SIZE.foreArm),
    leftArm: limb(chest, SIZE.shoulderX, SIZE.shoulderY, SIZE.upperArm, SIZE.foreArm),
    rightLeg: limb(hips, -SIZE.legX, 0, SIZE.thigh, SIZE.shin),
    leftLeg: limb(hips, SIZE.legX, 0, SIZE.thigh, SIZE.shin),
  };
}

export interface Pose {
  time: number;
  /** Walk cycle angle, and how far the legs swing (0 standing, 0.9 running). */
  stride: number;
  step: number;
  /** Weapon tilt: -1.1 raised, 0 at rest, 1.8 fully struck. */
  swing: number;
  ranged: boolean;
  /** 1 right after being hit, falling to 0. */
  hurt: number;
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

export function poseRig(rig: Rig, pose: Pose) {
  const { rightArm, leftArm, rightLeg, leftLeg, chest, head } = rig;
  const { stride, step, swing, ranged, hurt } = pose;
  const idle = Math.sin(pose.time * 3);
  const raise = clamp01(-swing / 1.1);
  const strike = clamp01(swing / 1.8);

  const shoulder = ranged ? -1.25 - raise * 0.4 : -0.45 - raise * 1.9 - strike * 0.6;
  const elbow = ranged ? -0.25 : -1.1 - raise * 0.2 + strike * 0.7;
  // Lifted outwards, so the arm does not hide the face.
  const out = 0.14 + raise * 0.4;
  rightArm.top.rotation.set(shoulder, 0, -out);
  rightArm.mid.rotation.x = elbow;
  // The wrist makes up the difference, so the weapon points where the attack says. At rest it
  // leans away from the face.
  rightArm.end.rotation.set((ranged ? 0.08 : 0.35) + swing - shoulder - elbow, 0, out + (ranged ? 0 : 0.2 * (1 - strike)));

  const guard = -0.5 + Math.sin(stride) * step * 0.35 - hurt * 0.5;
  leftArm.top.rotation.set(guard, 0, 0.16);
  leftArm.mid.rotation.x = -0.95;
  leftArm.end.rotation.set(0.95 - guard, 0, -0.16);

  for (const [leg, phase] of [[rightLeg, 0], [leftLeg, Math.PI]] as const) {
    leg.top.rotation.x = -Math.sin(stride + phase) * step;
    leg.mid.rotation.x = Math.max(0, Math.cos(stride + phase)) * step * 1.3 + 0.04;
    leg.end.rotation.x = -(leg.top.rotation.x + leg.mid.rotation.x) * 0.6;
  }
  chest.rotation.set(0.04 + strike * 0.22 - raise * 0.12, raise * -0.3 + strike * 0.3, 0);
  chest.scale.setScalar(1 + idle * 0.01);
  head.rotation.set(-hurt * 0.3 - chest.rotation.x * 0.6, -chest.rotation.y * 0.7, idle * 0.03);
}
