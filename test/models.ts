import * as THREE from "three";
import { createRng } from "../src/dice";
import { backTexture, buildRanged, buildWeapon, fighterColor } from "../src/fighterModel";
import { createKit, type HeroBuilder } from "../src/heroes/kit";
import { buildRig, poseRig, type Pose } from "../src/heroes/rig";
import { isRanged, type WeaponKind } from "../src/options";

/** Draws the character several times: turned, in action, and with other random looks. */
export function show(build: HeroBuilder) {
  const query = new URLSearchParams(location.search);
  const weapon = (query.get("weapon") ?? "sword") as WeaponKind;
  const seed = Number(query.get("seed") ?? 1);
  const zoom = Number(query.get("zoom") ?? 1);
  const cells: { label: string; turn: number; seed: number; pose?: Partial<Pose> }[] = [
    { label: "front", turn: 0, seed }, { label: "three-quarter", turn: -0.7, seed },
    { label: "side", turn: -Math.PI / 2, seed }, { label: "back", turn: Math.PI, seed },
    { label: "running", turn: -1.1, seed, pose: { stride: 1, step: 0.9 } },
    { label: "weapon raised", turn: -0.7, seed, pose: { swing: -1.1 } },
    { label: "strike", turn: -0.9, seed, pose: { swing: 1.8, step: 0.5, stride: 1.4 } },
    { label: "hurt", turn: 0.6, seed, pose: { hurt: 1 } },
    ...[1, 2, 3, 4].map((i) => ({ label: `other look ${i}`, turn: 0.35, seed: seed + i })),
  ];
  const [w, h, columns] = [300, 330, 4];
  const rows = Math.ceil(cells.length / columns);
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(w * columns, h * rows);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setScissorTest(true);
  document.body.append(renderer.domElement);

  let info = "";
  cells.forEach((cell, i) => {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x8d93a8);
    scene.add(new THREE.HemisphereLight(0xe4e8ff, 0x7a6a58, 1.8));
    const sun = new THREE.DirectionalLight(0xfff0d8, 2.4);
    sun.position.set(3, 6, 5);
    sun.castShadow = true;
    scene.add(sun);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(1.3, 40), new THREE.MeshStandardMaterial({ color: 0xb59f80 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const color = fighterColor(cell.seed);
    const body = new THREE.Group();
    const rig = buildRig(body);
    const { kit } = createKit(color, createRng(cell.seed * 7919), () => backTexture("The Tax Collector", color));
    const sway = build(rig, kit);
    if (i === 0) {
      let [meshes, triangles] = [0, 0];
      body.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        const g = o.geometry as THREE.BufferGeometry;
        meshes++;
        triangles += (g.index ? g.index.count : g.attributes.position.count) / 3;
      });
      const box = new THREE.Box3().setFromObject(body);
      info = `${meshes} meshes, ${Math.round(triangles)} triangles, height ${box.max.y.toFixed(2)}, lowest ${box.min.y.toFixed(2)} (weapon not counted)`;
    }
    rig.rightArm.end.add(isRanged(weapon) ? buildRanged(weapon, color).weapon : buildWeapon(weapon, color));
    const pose: Pose = { time: 0.4, stride: 0, step: 0, swing: 0, ranged: isRanged(weapon), hurt: 0, ...cell.pose };
    poseRig(rig, pose);
    if (sway) sway(pose);
    body.rotation.y = cell.turn;
    scene.add(body);

    const camera = new THREE.PerspectiveCamera(30, w / h, 0.1, 50);
    camera.position.set(0, 1.9, 5.6);
    camera.zoom = zoom;
    camera.lookAt(0, zoom > 1.4 ? 1.6 : 1.12, 0);
    camera.updateProjectionMatrix();
    const [x, y] = [(i % columns) * w, h * (rows - 1 - Math.floor(i / columns))];
    renderer.setViewport(x, y, w, h);
    renderer.setScissor(x, y, w, h);
    renderer.render(scene, camera);
    const label = document.createElement("span");
    label.textContent = cell.label;
    label.style.cssText = `position:absolute;left:${x + 8}px;top:${Math.floor(i / columns) * h + 6}px`;
    document.body.append(label);
  });
  document.title = info;
  const line = document.createElement("p");
  line.id = "info";
  line.textContent = info;
  document.body.append(line);
}
