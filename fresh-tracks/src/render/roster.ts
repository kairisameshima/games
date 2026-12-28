import type { RiderState } from "../sim/rider.ts";
import type { RiderBody } from "./riderBody.ts";
import { RiderModel } from "./riderModel.ts";
import type { Stage } from "./scene.ts";
import { createSol } from "./solBody.ts";
import { loadYuki } from "./yukiBody.ts";

export const RIDER_IDS = ["yuki", "sol"] as const;
export type RiderId = (typeof RIDER_IDS)[number];

const BODIES: Record<RiderId, () => Promise<RiderBody>> = {
  sol: async () => createSol(),
  // Her model is most of a megabyte, so it is only fetched for players who ride as her.
  yuki: loadYuki,
};

/** The snow stays empty this long for the first rider to load, before Sol steps in, ms. */
const PATIENCE = 2500;

/** Keeps the riders that have been loaded and puts the chosen one on the snow. */
export class Roster {
  /** Sol is built in code, so there is always someone to ride. */
  current: RiderModel;
  private readonly stage: Stage;
  private readonly rider: RiderState;
  private readonly loaded = new Map<RiderId, Promise<RiderModel>>();
  private wanted: RiderId = "sol";
  private onSnow: RiderId | null = null;

  constructor(stage: Stage, rider: RiderState) {
    this.stage = stage;
    this.rider = rider;
    this.current = new RiderModel(createSol(), rider);
    this.loaded.set("sol", Promise.resolve(this.current));
    window.setTimeout(() => this.fillIn(), PATIENCE);
  }

  /** False while the rider last asked for is still on the way. */
  get settled(): boolean {
    return this.onSnow === this.wanted;
  }

  /** Sends Sol out if nobody is on the snow yet, since a run cannot start without a rider. */
  fillIn(): void {
    if (this.onSnow === null) this.put("sol", this.current);
  }

  /** Resolves to true once the rider has changed. A choice made while another is loading replaces it. */
  async choose(id: RiderId): Promise<boolean> {
    this.wanted = id;
    let model = this.loaded.get(id);
    if (!model) {
      model = this.prepare(id);
      this.loaded.set(id, model);
    }
    let next: RiderModel;
    try {
      next = await model;
    } catch (error) {
      // The next try may find the network back.
      this.loaded.delete(id);
      throw error;
    }
    if (this.wanted !== id || this.onSnow === id) return false;
    this.put(id, next);
    return true;
  }

  private put(id: RiderId, model: RiderModel): void {
    this.stage.scene.remove(...this.current.objects);
    this.stage.scene.add(...model.objects);
    this.current = model;
    this.onSnow = id;
  }

  private async prepare(id: RiderId): Promise<RiderModel> {
    const model = new RiderModel(await BODIES[id](), this.rider);
    await this.stage.warm(model.root);
    return model;
  }
}
