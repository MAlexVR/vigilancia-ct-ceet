import { describe, expect, it } from "vitest";
import { AREAS, isReady } from "@/areas/registry";

describe("sources shown to users", () => {
  it.each(AREAS.filter(isReady))("$id never cites the GOR format as a document", (area) => {
    const shown = JSON.stringify([area.content.trajectory.build(), area.content.texts]);
    expect(shown).not.toMatch(/GOR/);
  });
});
