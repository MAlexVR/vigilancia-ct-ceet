import { describe, expect, it } from "vitest";
import { teleinformatica } from "./teleinformatica";

describe("Teleinformática D6 subline codes", () => {
  it("shows SL26a-SL31d in the rendered text and keeps the original ids in metadata", () => {
    const items = teleinformatica.content.radar.schema.items.filter((item) => item.sectorId === "D6");
    expect(items).toHaveLength(6);
    for (const item of items) {
      const shown = String(item.description).match(/SL\d{2}[a-z]/g);
      expect(shown).toEqual(item.metadata?.sublineIds);
      expect((item.metadata?.originalSublineIds as string[])[0]).toMatch(/^SL0[1-6]a$/);
    }
  });
});
