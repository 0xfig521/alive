export type Mood = "feral" | "curious" | "lonely" | "bonded" | "volatile" | "calm";

export type RelationshipType = "friendly" | "hostile" | "bonded" | "rival" | "parent";

export type LivingObject = {
  id: string;
  suiObjectId: string;
  name: string;
  species: string;
  energy: number;
  mood: Mood;
  age: number;
  reputation: number;
  evolutionStage: number;
  alive: boolean;
  x: number;
  y: number;
  dna: string[];
  personality: string[];
  color: string;
  thought: string;
};

export type Relationship = {
  id: string;
  source: string;
  target: string;
  type: RelationshipType;
  strength: number;
};

export type WorldEvent = {
  id: string;
  type: "mutation" | "interaction" | "thought" | "evolution" | "relationship" | "sui";
  title: string;
  body: string;
  objectId?: string;
  timestamp: string;
};

export type MutationEvent = {
  id: string;
  objectId: string;
  mutationType: string;
  trait: string;
  description: string;
  timestamp: string;
};
