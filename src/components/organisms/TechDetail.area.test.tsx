import { describe, expect, it, afterEach } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { AreaProvider } from "@/areas/context";
import { teleinformatica } from "@/areas/teleinformatica";
import { telecomunicaciones } from "@/areas/telecomunicaciones";
import { electronica } from "@/areas/electronica";
import { TrajectoryModal } from "@/components/molecules/TrajectoryModal";
import { TechDetail, darken } from "./TechDetail";
import messages from "../../../messages/es.json";

afterEach(cleanup);

describe("area-specific detail and dialog text", () => {
  it("colours the empty-detail counts with the darkened label colour on pastel rings only", () => {
    for (const [area, expected] of [
      [teleinformatica, teleinformatica.content.radar.rings.map((r) => darken(r.labelColor!))],
      [electronica, electronica.content.radar.rings.map((r) => r.color)],
    ] as const) {
      const { container } = render(
        <AreaProvider areaId={area.id}><TechDetail tech={null} /></AreaProvider>,
      );
      const colors = [...container.querySelectorAll<HTMLElement>("span.text-xl")].map((el) => el.style.color);
      const probe = document.createElement("span");
      expect(colors).toEqual(expected.map((c) => ((probe.style.color = c!), probe.style.color)));
      cleanup();
    }
  });

  it("shows the technological area name of a Teleinformática technology", () => {
    const tech = teleinformatica.content.radar.technologies[25];
    render(<AreaProvider areaId="teleinformatica"><TechDetail tech={tech} /></AreaProvider>);
    expect(screen.getByText("Realidad Extendida (XR) y Metaversos")).toBeInTheDocument();
  });

  it("describes the trajectory dialog with the area's horizon", () => {
    render(
      <NextIntlClientProvider messages={messages} locale="es">
        <AreaProvider areaId={telecomunicaciones.id}>
          <TrajectoryModal open onOpenChange={() => {}} />
        </AreaProvider>
      </NextIntlClientProvider>,
    );
    expect(screen.getByRole("dialog")).toHaveAccessibleDescription(/CEET 2025-2035/);
  });
});
