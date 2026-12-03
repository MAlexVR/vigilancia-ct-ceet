import { describe, expect, it } from "vitest";
import { AREAS, isReady } from "@/areas/registry";

const NAMES = {
  electricidad: "Electricidad",
  electronica: "Electronica",
  telecomunicaciones: "Telecomunicaciones",
  teleinformatica: "Teleinformatica",
};

describe("export file names", () => {
  it.each(AREAS.filter(isReady))("$id follows the shared pattern", (area) => {
    const { trajectory, radarFileName, horizon } = area.content;
    expect(trajectory.fileName).toBe(`Mapa_Trayectoria_CEET_${NAMES[area.id]}`);
    expect(radarFileName).toBe(`Radar_Tecnologico_CEET_${NAMES[area.id]}_${horizon}`);
  });
});
