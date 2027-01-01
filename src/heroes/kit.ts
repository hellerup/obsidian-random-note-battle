import * as THREE from "three";
import type { Pose, Rig } from "./rig";

/** What a character module gets to work with. */
export interface Kit {
  /** The colour that tells this fighter apart. It should be the dominant colour of the outfit. */
  color: THREE.Color;
  /** 0 to 1. Use it, not Math.random, for skin, hair, face and gear, so every fighter differs. */
  rand(): number;
  pick<T>(options: readonly T[]): T;
  /** A matte material that flashes red when the fighter is hit. Reuse materials between meshes. */
  mat(color: THREE.ColorRepresentation, extra?: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial;
  /** An unlit material for things that glow. */
  glow(color: THREE.ColorRepresentation): THREE.MeshBasicMaterial;
  /** Creates a shadow-casting mesh and adds it to the parent. */
  add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x?: number, y?: number, z?: number): THREE.Mesh;
  /**
   * A page with the title of the note, facing +z. Every character carries one on its back, turned
   * to face -z, because that is how you recognise a note from behind.
   */
  page(width: number, height: number): THREE.Mesh;
}

/** Optional movement on top of the shared pose, such as a swaying cape. Called every frame. */
export type Sway = (pose: Pose) => void;

/** Hangs a character on the rig. */
export type HeroBuilder = (rig: Rig, kit: Kit) => Sway | void;

export const SKIN = [0xf6d3b8, 0xe9b48f, 0xc98a5e, 0x9a623f, 0x6b4229] as const;
export const HAIR = [0x2a1d18, 0x5a3520, 0x9a5a2a, 0xd9a441, 0xb9b4ae, 0xa33a22] as const;

export function createKit(
  color: THREE.Color, rand: () => number, pageMap: () => THREE.Texture,
): { kit: Kit; flash: THREE.MeshStandardMaterial[] } {
  const flash: THREE.MeshStandardMaterial[] = [];
  const kit: Kit = {
    color, rand,
    pick: (options) => options[Math.floor(rand() * options.length)],
    mat(tone, extra = {}) {
      const material = new THREE.MeshStandardMaterial({ color: tone, roughness: 0.8, ...extra });
      flash.push(material);
      return material;
    },
    glow: (tone) => new THREE.MeshBasicMaterial({ color: tone }),
    add(parent, geometry, material, x = 0, y = 0, z = 0) {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    },
    page(width, height) {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(width, height, 6, 8),
        kit.mat(0xffffff, { map: pageMap(), side: THREE.DoubleSide }),
      );
      mesh.castShadow = true;
      return mesh;
    },
  };
  return { kit, flash };
}
