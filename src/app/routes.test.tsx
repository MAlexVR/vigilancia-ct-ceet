import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { AREAS, isReady } from "@/areas/registry";
import { AreaUnavailable } from "@/components/area/AreaUnavailable";
import AreaPage, { generateStaticParams, generateMetadata } from "./[area]/page";
import HomePage from "./page";
import messages from "../../messages/es.json";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NOT_FOUND");
  },
}));

const params = (area: string) => ({ params: Promise.resolve({ area }) });

function renderIntl(ui: React.ReactNode) {
  return render(
    <NextIntlClientProvider messages={messages} locale="es">
      {ui}
    </NextIntlClientProvider>,
  );
}

describe("/[area]", () => {
  it("prerenders one path per registered area", () => {
    expect(generateStaticParams()).toEqual(AREAS.map((a) => ({ area: a.id })));
  });

  it("renders the electronica radar", async () => {
    renderIntl(await AreaPage(params("electronica")));
    expect(screen.getByText("Radar y Mapa de Trayectoria · Electrónica · SENA")).toBeInTheDocument();
    expect(screen.getAllByText("Radar Tecnológico — Electrónica CEET 2026-2036").length).toBeGreaterThan(0);
  });

  it("keeps the electronica document title", async () => {
    expect((await generateMetadata(params("electronica"))).title).toBe(
      "Radar Tecnológico — Electrónica CEET | SENA",
    );
  });

  it("renders a friendly 'en preparación' page for areas without data", async () => {
    for (const area of AREAS.filter((a) => !isReady(a))) {
      const { unmount } = renderIntl(await AreaPage(params(area.id)));
      expect(screen.getByRole("heading", { name: new RegExp(`${area.name}.*en preparación`) })).toBeInTheDocument();
      unmount();
    }
    renderIntl(<AreaUnavailable area={{ id: "electricidad", name: "Electricidad", accent: "#FDC300" }} />);
    expect(screen.getByRole("link", { name: /volver al inicio/i })).toHaveAttribute("href", "/");
  });

  it("returns not found for unknown areas", async () => {
    await expect(AreaPage(params("nope"))).rejects.toThrow("NOT_FOUND");
  });
});

describe("/", () => {
  it("shows the area selector and no area-specific header actions", () => {
    renderIntl(<HomePage />);
    expect(screen.getByRole("link", { name: /Electrónica/ })).toHaveAttribute("href", "/electronica");
    expect(screen.queryByRole("button", { name: "Acerca de" })).not.toBeInTheDocument();
  });
});
