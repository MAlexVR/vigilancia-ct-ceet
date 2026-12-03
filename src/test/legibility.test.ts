import { describe, expect, it } from "vitest";
import { AREAS, isReady } from "@/areas/registry";
import { homeContent } from "@/content/home";

describe("legibility", () => {
  it.each(AREAS.filter(isReady))("$id never puts white text on amber cards", (area) => {
    const { config, build } = area.content.trajectory;
    for (const item of build().items) {
      const classes = config.colorFor(item);
      if (classes.includes("bg-amber")) expect(classes).not.toContain("text-white");
    }
  });

  it("says the home TRL ranges are a reference and each radar shows its own", () => {
    expect(homeContent.radar.body.join(" ")).toMatch(/cada radar indica/);
  });
});

describe("horizon", () => {
  it.each(AREAS.filter(isReady))("$id covers 2026-2036", (area) => {
    expect(area.content.horizon).toBe("2026-2036");
    expect(JSON.stringify([area.content.texts, area.content.radar.schema.title])).not.toMatch(/2025\s?[-–]\s?2035/);
  });
});
