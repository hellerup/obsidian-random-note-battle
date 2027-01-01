import * as THREE from "three";
import { createRng } from "./dice";
import {
  backTexture, buildFighter as buildPaper, buildRanged, buildShield, buildWeapon, fighterColor, type FighterModel,
} from "./fighterModel";
import { buildCleric } from "./heroes/cleric";
import { buildFighter } from "./heroes/fighter";
import { createKit, type HeroBuilder } from "./heroes/kit";
import { buildRig, poseRig } from "./heroes/rig";
import { buildRogue } from "./heroes/rogue";
import { buildWizard } from "./heroes/wizard";
import { isRanged, type Gear, type Hero } from "./options";
import type { Fighter } from "./sim";

const BUILDERS: Record<Hero, HeroBuilder> = {
  fighter: buildFighter, wizard: buildWizard, cleric: buildCleric, rogue: buildRogue,
};

/** The same note always gets the same face. */
function seedOf(text: string): number {
  let hash = 2166136261;
  for (const char of text) hash = Math.imul(hash ^ char.codePointAt(0)!, 16777619);
  return hash >>> 0;
}

export function buildCharacter(fighter: Fighter, index: number, size: number, { hero, weapon }: Gear): FighterModel {
  if (hero === "paper") return buildPaper(fighter, index, size, weapon);

  const color = fighterColor(index);
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const rig = buildRig(body);
  const { kit, flash } = createKit(color, createRng(seedOf(fighter.id + fighter.name)), () => backTexture(fighter.name, color));
  const sway = BUILDERS[hero](rig, kit);
  const top = new THREE.Box3().setFromObject(body).max.y;

  const ranged = isRanged(weapon) ? buildRanged(weapon, color) : null;
  rig.rightArm.end.add(ranged?.weapon ?? buildWeapon(weapon, color));
  const twoHanded = weapon === "bow" || weapon === "crossbow";
  if (fighter.ac >= 14 && hero !== "wizard" && !twoHanded) rig.leftArm.end.add(buildShield(color));

  root.scale.setScalar(size);
  return {
    root, body, sword: rig.rightArm.end, shield: rig.leftArm.end, legs: [], weapon, ammo: ranged?.ammo ?? null,
    flash, color, height: top * size,
    pose: (pose) => {
      poseRig(rig, pose);
      if (sway) sway(pose);
    },
  };
}
