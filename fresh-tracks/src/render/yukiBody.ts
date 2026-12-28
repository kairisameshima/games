import { Color, Euler, MathUtils, Mesh, MeshStandardMaterial, Quaternion, Vector3, type Object3D } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import modelUrl from "../assets/yuki.glb?url";
import type { BodyFrame, Pair, RiderBody, RiderBuild } from "./riderBody.ts";
import { lens } from "./riderParts.ts";
import { Chain, type Bumper, type ChainStyle } from "./springs.ts";
import { SurfaceMaterial } from "./surfaceMaterial.ts";
import { YukiFace } from "./yukiFace.ts";

/** How she holds herself. Bone lengths are measured on the model, which is built by art/yuki. */
const CARRIAGE = {
  // Where her shins meet the boots, as in art/yuki/skeleton.py.
  ankle: 0.165,
  heel: 0.04,
  hipHeight: 0.86,
  crouchDrop: 0.335,
  spineBase: 0.05,
  reach: 0.82,
  headRadius: 0.19,
  chestRadius: 0.18,
  hipRadius: 0.16,
  boardScale: 0.95,
};
/** Wrist to the middle of the palm. */
const PALM = 0.05;

const TAIL_LINKS = 4;
const HAIR: ChainStyle = { stiffness: 34, rootHold: 12, damping: 6, air: 0.7, gravity: 9, radius: 0.03 };
const LOCK: ChainStyle = { stiffness: 380, rootHold: 1, damping: 14, air: 0.8, gravity: 3, radius: 0.012 };
const EAR: ChainStyle = { stiffness: 1500, rootHold: 1, damping: 14, air: 1.6, gravity: 0, radius: 0 };
const EAR_LENGTH = 0.1;
const LOCK_LENGTH = 0.13;
const PLUSH: ChainStyle = { stiffness: 900, rootHold: 1, damping: 11, air: 0.4, gravity: 0, radius: 0 };
const PLUSH_LENGTH = 0.16;
const FLIPPER: ChainStyle = { stiffness: 170, rootHold: 1, damping: 6, air: 2.2, gravity: 5, radius: 0.012 };
const FLIPPER_LENGTH = 0.13;
/** The penguin on her back keeps its eyes on the player, as far as its neck turns and nods, radians. */
const PENGUIN_TURN = 1.25;
const PENGUIN_NOD = 0.75;
const PENGUIN_RESPONSE = 5;
/** Share of her stoop the backpack does not follow, because it hangs from its straps. */
const PACK_HANG = 0.42;
const MOST_STOOP = 1.1;

const SCARF = new Color("#ff6472");
const SCARF_STRIPE = new Color("#fff1dc");
const UP = new Vector3(0, 1, 0);
const NO_BUMPERS: readonly Bumper[] = [];

const cloth = new SurfaceMaterial({ wrap: 0.32, rim: 0.75, through: 0.12, fill: 1, crisp: 0.5 });

function find(scene: Object3D, name: string): Object3D {
  const found = scene.getObjectByName(name);
  if (!found) throw new Error(`Yuki's model has no part called ${name}`);
  return found;
}

function findMesh(scene: Object3D, name: string): Mesh {
  const found = find(scene, name);
  if (!(found instanceof Mesh)) throw new Error(`Yuki's ${name} is not a mesh`);
  return found;
}

/** Her right side is toward the nose of the board. */
function pair(scene: Object3D, name: string): Pair {
  return [find(scene, `right${name}`), find(scene, `left${name}`)];
}

function measure(scene: Object3D): RiderBuild {
  const at = (name: string): Vector3 => find(scene, name).position;
  const spineBase = at("waist");
  const boot = at("rightBoot");
  const shin = at("rightShin");
  const upperArm = at("rightUpperArm");
  const forearm = at("rightForearm");
  return {
    ...CARRIAGE,
    thigh: at("rightThigh").distanceTo(shin),
    shin: shin.distanceTo(new Vector3(-CARRIAGE.heel, boot.y + CARRIAGE.ankle, boot.z)),
    upperArm: upperArm.distanceTo(forearm),
    forearm: forearm.distanceTo(at("rightHand")) + PALM,
    hipWidth: at("rightThigh").z,
    stance: boot.z,
    spine: at("chest").distanceTo(spineBase),
    shoulderHeight: upperArm.y - spineBase.y,
    shoulderWidth: upperArm.z,
    neckHeight: at("head").y - spineBase.y,
  };
}

/** Her skin is lit softly and never by hard shadows, so the shade of the hat cannot cut across her eyes. */
function paintFace(face: Mesh, overlay: Mesh): void {
  const picture = (face.material as MeshStandardMaterial).map;
  const skin = new SurfaceMaterial({ wrap: 0.5, rim: 0.3, fill: 1.4, crisp: 0.35 });
  const ink = new SurfaceMaterial({ wrap: 0.5, rim: 0, fill: 1.4 }, { overlay: true });
  for (const [mesh, material] of [[face, skin], [overlay, ink]] as const) {
    material.map = picture;
    material.vertexColors = false;
    mesh.material = material;
  }
}

function bumper(joint: Object3D, offset: [number, number, number], radius: number): Bumper {
  return { joint, offset: new Vector3(...offset), radius, centre: new Vector3() };
}

/** Yuki: a skinned model with hair, ears and a penguin backpack that move on their own. */
export async function loadYuki(): Promise<RiderBody> {
  const { scene } = await new GLTFLoader().loadAsync(modelUrl);
  const body = findMesh(scene, "body");
  const face = findMesh(scene, "face");
  const overlay = findMesh(scene, "paint");
  const goggles = findMesh(scene, "goggles");
  body.material = cloth;
  goggles.material = lens;
  paintFace(face, overlay);
  body.castShadow = body.receiveShadow = true;
  // Its bounds are those of the pose it was modelled in, which says nothing about where it is now.
  body.frustumCulled = false;
  return new Yuki(scene, new YukiFace([face, overlay]));
}

class Yuki implements RiderBody {
  readonly build;
  readonly joints;
  readonly parts;
  readonly board = { deck: "#fff1e2", base: "#ffd3e0", stripes: ["#ff6472", "#ffd15c", "#7fe3cd"], ink: "#4a2f5e", word: "YUKI ♥ POWDER", cat: "#ffb3c8" } as const;
  readonly scarf;
  private readonly face: YukiFace;
  private readonly chains: readonly Chain[];
  private readonly pack: Object3D;
  private readonly packHang: Chain;
  private readonly penguinHead: Object3D;
  private readonly penguinLook: Chain;
  private readonly bumpers: readonly Bumper[];
  private hang = 0;
  private turn = 0;
  private nod = 0;
  private readonly rest = new Quaternion();
  private readonly look = new Euler(0, 0, 0, "YZX");
  private readonly toward = new Vector3();

  constructor(scene: Object3D, face: YukiFace) {
    this.face = face;
    this.parts = [scene];
    this.build = measure(scene);
    this.joints = {
      hips: find(scene, "hips"),
      waist: find(scene, "waist"),
      chest: find(scene, "chest"),
      head: find(scene, "head"),
      thighs: pair(scene, "Thigh"),
      shins: pair(scene, "Shin"),
      boots: pair(scene, "Boot"),
      upperArms: pair(scene, "UpperArm"),
      forearms: pair(scene, "Forearm"),
      hands: pair(scene, "Hand"),
      knees: pair(scene, "Knee"),
      elbows: pair(scene, "Elbow"),
    };
    this.scarf = {
      tails: [
        { style: { links: 12, width: 0.115, phase: 0, color: SCARF, stripe: SCARF_STRIPE }, anchor: new Vector3(-0.085, 0.21, 0.045) },
        { style: { links: 8, width: 0.105, phase: 2.1, color: SCARF, stripe: SCARF_STRIPE }, anchor: new Vector3(-0.085, 0.2, -0.045) },
      ],
      centre: new Vector3(-0.09, 0.06, 0),
      radius: 0.24,
    };
    const { chest, head, upperArms } = this.joints;
    const pack = find(scene, "pack");
    this.pack = pack;
    this.penguinHead = find(scene, "packHead");
    this.bumpers = [
      bumper(head, [-0.01, 0.13, 0], 0.115),
      // Keeps the tails off her face when the wind comes from behind.
      bumper(head, [0.13, 0.06, 0], 0.1),
      bumper(chest, [0, 0.08, 0], 0.15),
      bumper(chest, [0, -0.06, 0], 0.15),
      bumper(upperArms[0], [0, 0, 0], 0.075),
      bumper(upperArms[1], [0, 0, 0], 0.075),
      bumper(pack, [-0.075, -0.01, 0], 0.11),
      bumper(pack, [-0.08, 0.155, 0], 0.08),
    ];
    this.packHang = new Chain([pack], PLUSH_LENGTH, PLUSH);
    this.penguinLook = new Chain([this.penguinHead], PLUSH_LENGTH, PLUSH, 1);
    this.chains = ["right", "left"].flatMap((side, index) => {
      const tail = Array.from({ length: TAIL_LINKS }, (_, link) => find(scene, `${side}Tail${link}`));
      return [
        new Chain([find(scene, `${side}Flipper`)], FLIPPER_LENGTH, FLIPPER, index * 2),
        new Chain([find(scene, `${side}Ear`)], EAR_LENGTH, EAR, index * 1.3),
        new Chain([find(scene, `${side}Lock0`)], LOCK_LENGTH, LOCK, index * 2.2),
        new Chain(tail, tail[TAIL_LINKS - 1].position.length(), HAIR, index * 1.7),
      ];
    });
  }

  follow({ dt, wind, mood, eye }: BodyFrame): void {
    this.hangPack(eye, wind, dt);
    for (const { joint, offset, centre } of this.bumpers) joint.localToWorld(centre.copy(offset));
    for (const chain of this.chains) chain.update(wind, this.bumpers, dt);
    this.face.update(mood, dt);
  }

  /** The pack stays more upright than her back, and the penguin turns its head to the camera. */
  private hangPack(eye: Vector3, wind: Vector3, dt: number): void {
    const blend = 1 - Math.exp(-PENGUIN_RESPONSE * dt);
    const up = this.toward.copy(UP).applyQuaternion(this.joints.chest.getWorldQuaternion(this.rest).invert());
    const stoop = MathUtils.clamp(Math.atan2(-up.x, Math.max(0.1, up.y)), 0, MOST_STOOP);
    this.hang += (stoop * PACK_HANG - this.hang) * blend;
    this.packHang.poseRest(this.rest.setFromEuler(this.look.set(0, 0, this.hang)));
    this.packHang.update(wind, NO_BUMPERS, dt);

    // Its beak points down the pack's -x.
    const toEye = this.pack.worldToLocal(this.toward.copy(eye)).sub(this.penguinHead.position);
    const turn = MathUtils.clamp(Math.atan2(toEye.z, -toEye.x), -PENGUIN_TURN, PENGUIN_TURN);
    const nod = MathUtils.clamp(-Math.atan2(toEye.y, Math.hypot(toEye.x, toEye.z)), -PENGUIN_NOD, PENGUIN_NOD);
    this.turn += (turn - this.turn) * blend;
    this.nod += (nod - this.nod) * blend;
    this.penguinLook.poseRest(this.rest.setFromEuler(this.look.set(0, this.turn, this.nod)));
    this.penguinLook.update(wind, NO_BUMPERS, dt);
  }
}
