import { create } from "zustand";
import { initialEvents, initialMutations, livingObjects, relationships } from "../data/alive";
import type { LivingObject, MutationEvent, WorldEvent } from "../types";

type WorldState = {
  objects: LivingObject[];
  events: WorldEvent[];
  mutations: MutationEvent[];
  selectedId: string;
  tick: number;
  setSelectedId: (id: string) => void;
  lifecycleTick: () => void;
};

const moodCycle: LivingObject["mood"][] = [
  "curious",
  "volatile",
  "calm",
  "bonded",
  "lonely",
  "feral",
];

const eventTemplates = [
  [
    "interaction",
    "Trait pressure detected",
    "Storm Orb #19 pushed Crystal Wolf #3 toward a rivalry edge.",
  ],
  [
    "thought",
    "AI thought emitted",
    "Ocean Orb #7 wants to cool the next mutation before it reaches chain state.",
  ],
  [
    "evolution",
    "Stage boundary crossed",
    "Moss Spirit #2 converted age into reputation and stabilized Stage 3.",
  ],
  [
    "relationship",
    "Relationship rewired",
    "Void Bloom #4 formed a cautious friendly edge with Moss Spirit #2.",
  ],
] as const;

export const useWorldStore = create<WorldState>((set, get) => ({
  objects: livingObjects,
  events: initialEvents,
  mutations: initialMutations,
  selectedId: "flame-12",
  tick: 0,
  setSelectedId: (id) => set({ selectedId: id }),
  lifecycleTick: () => {
    const nextTick = get().tick + 1;
    const objects = get().objects.map((object, index) => {
      const drift = ((nextTick + index) % 5) - 2;
      const energy = Math.max(12, Math.min(100, object.energy + drift));
      const age = object.age + (index % 2 === 0 ? 2 : 1);
      const evolutionStage = age > 120 ? Math.max(object.evolutionStage, 4) : object.evolutionStage;
      return {
        ...object,
        age,
        energy,
        evolutionStage,
        mood: energy < 24 ? "lonely" : moodCycle[(nextTick + index) % moodCycle.length],
        reputation: Math.min(99, object.reputation + (nextTick % 3 === index % 3 ? 1 : 0)),
        x: Math.max(10, Math.min(86, object.x + Math.sin(nextTick + index) * 1.2)),
        y: Math.max(16, Math.min(82, object.y + Math.cos(nextTick * 0.8 + index) * 1.1)),
      };
    });

    const [kind, title, body] = eventTemplates[nextTick % eventTemplates.length];
    const focus = objects[nextTick % objects.length];
    const event: WorldEvent = {
      id: `evt-${Date.now()}`,
      type: kind,
      title,
      body,
      objectId: focus.id,
      timestamp: "live",
    };

    const mutation =
      nextTick % 3 === 0
        ? {
            id: `mut-${Date.now()}`,
            objectId: focus.id,
            mutationType: focus.energy < 30 ? "Decay" : "Adaptive",
            trait: focus.energy < 30 ? "low_energy_shadow" : `${focus.dna[0]}_plus`,
            description: `${focus.name} converted lifecycle pressure into a new trait expression.`,
            timestamp: "live",
          }
        : undefined;

    set({
      objects,
      tick: nextTick,
      events: [event, ...get().events].slice(0, 12),
      mutations: mutation ? [mutation, ...get().mutations].slice(0, 8) : get().mutations,
    });
  },
}));

export const staticRelationships = relationships;
