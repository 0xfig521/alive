import { describe, expect, it } from "vitest";
import { livingObjects, relationships } from "./alive";

describe("alive demo data", () => {
  it("keeps relationship edges attached to existing living objects", () => {
    const objectIds = new Set(livingObjects.map((object) => object.id));

    for (const relationship of relationships) {
      expect(objectIds.has(relationship.source)).toBe(true);
      expect(objectIds.has(relationship.target)).toBe(true);
    }
  });

  it("keeps object lifecycle values inside protocol limits", () => {
    for (const object of livingObjects) {
      expect(object.energy).toBeGreaterThanOrEqual(0);
      expect(object.energy).toBeLessThanOrEqual(100);
      expect(object.evolutionStage).toBeGreaterThan(0);
      expect(object.dna.length).toBeGreaterThan(0);
    }
  });
});
