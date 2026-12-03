import { test, expect } from "@playwright/test";

const AREAS = [
  { id: "electricidad", title: "Radar Tecnológico — Electricidad CEET 2026-2036" },
  { id: "electronica", title: "Radar Tecnológico — Electrónica CEET 2026-2036" },
  { id: "telecomunicaciones", title: "Radar Tecnológico — Telecomunicaciones CEET 2026-2036" },
  { id: "teleinformatica", title: "Radar Tecnológico — Teleinformática CEET 2026-2036" },
];

for (const area of AREAS) {
  test(`${area.id}: radar y mapa de trayectoria`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width: 1600, height: 1000 });
    await page.goto(`/${area.id}`);
    await expect(page.getByText(area.title).locator("visible=true").first()).toBeVisible();
    await page.getByRole("button", { name: "Mapa de Trayectoria Tecnológica" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    expect(errors).toEqual([]);
  });
}
