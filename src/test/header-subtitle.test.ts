import { describe, expect, it } from "vitest";
import { AREAS, isReady } from "@/areas/registry";

describe("header subtitle", () => {
  it.each(AREAS.filter(isReady))("$id follows the shared pattern", (area) => {
    expect(area.content.texts.headerSubtitle).toBe(`Radar y Mapa de Trayectoria · ${area.name} · SENA`);
  });
});
