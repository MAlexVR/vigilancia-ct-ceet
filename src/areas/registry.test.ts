import { describe, it, expect } from "vitest";
import { validateTrajectoryConfig } from "@/lib/trajectory";
import { AREAS, getArea, isReady } from "./registry";

describe("area registry", () => {
  it("registers the four areas in order, each with name and accent", () => {
    expect(AREAS.map((a) => a.id)).toEqual([
      "electricidad",
      "electronica",
      "telecomunicaciones",
      "teleinformatica",
    ]);
    for (const area of AREAS) {
      expect(area.name).not.toBe("");
      expect(area.accent).toMatch(/^#[0-9a-fA-F]{6}$/);
    }
  });

  it("resolves areas by id and has electronica available", () => {
    expect(getArea("nope")).toBeUndefined();
    const electronica = getArea("electronica")!;
    expect(isReady(electronica)).toBe(true);
  });

  it("keeps every available area internally consistent", () => {
    const ready = AREAS.filter(isReady);
    for (const { id, content } of ready) {
      const { radar, trajectory, authors, radarFileName } = content;
      expect(radar.sectors.length, id).toBeGreaterThanOrEqual(4);
      expect(radar.sectors.length, id).toBeLessThanOrEqual(6);
      expect(radar.technologies.every((t) => t.sector >= 0 && t.ring >= 0), id).toBe(true);
      expect(() => validateTrajectoryConfig(trajectory.config)).not.toThrow();
      expect(trajectory.config.drivers.map((d) => d.key), id).toEqual(radar.sectors.map((s) => s.id));
      expect(trajectory.build().items.length, id).toBeGreaterThan(0);
      expect(authors.length, id).toBeGreaterThan(0);
      expect(radarFileName, id).toBeTruthy();
    }
    expect(new Set(ready.map((a) => a.content.radarFileName)).size).toBe(ready.length);
    expect(new Set(ready.map((a) => a.content.trajectory.fileName)).size).toBe(ready.length);
  });
});
