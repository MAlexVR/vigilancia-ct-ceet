import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { AreaContext } from "@/areas/context";
import { electronica } from "@/areas/electronica";
import { createRadarData } from "@/lib/radar-data";
import { RadarTemplate } from "./RadarTemplate";
import messages from "../../../messages/es.json";

describe("RadarTemplate with another area", () => {
  it("derives the number of sectors from the area data", () => {
    const base = electronica.content.radar.schema;
    const sectors = Array.from({ length: 6 }, (_, i) => ({
      ...base.sectors[0],
      id: `D${i + 1}`,
      label: `Sector ${i + 1}`,
      startAngle: -90 + i * 60,
    }));
    const items = sectors.map((s, i) => ({ ...base.items[0], id: `x${i}`, code: `X0${i}`, sectorId: s.id }));
    const radar = createRadarData({ ...base, sectors, items });

    render(
      <NextIntlClientProvider messages={messages} locale="es">
        <AreaContext.Provider value={{ ...electronica, content: { ...electronica.content, radar } }}>
          <RadarTemplate />
        </AreaContext.Provider>
      </NextIntlClientProvider>,
    );

    expect(radar.sectorAngle).toBe(60);
    expect(screen.getAllByText("6 / 6 tecnologías").length).toBeGreaterThan(0);
  });
});
