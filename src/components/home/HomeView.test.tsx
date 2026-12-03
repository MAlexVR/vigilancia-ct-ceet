import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AREAS, isReady } from "@/areas/registry";
import { homeContent } from "@/content/home";
import { HomeView } from "./HomeView";

describe("HomeView", () => {
  it("explains surveillance, radar and trajectory map", () => {
    render(<HomeView />);
    for (const block of [homeContent.surveillance, homeContent.radar, homeContent.trajectory]) {
      expect(screen.getByRole("heading", { name: block.title })).toBeInTheDocument();
    }
  });

  it("links every available area", () => {
    render(<HomeView />);
    for (const area of AREAS.filter(isReady)) {
      expect(screen.getByRole("link", { name: new RegExp(area.name) })).toHaveAttribute("href", `/${area.id}`);
    }
  });

  it("lists the authors of every available area in one modal", () => {
    render(<HomeView />);
    fireEvent.click(screen.getByRole("button", { name: /autores/i }));
    for (const area of AREAS.filter(isReady)) {
      expect(screen.getByRole("heading", { name: area.name })).toBeInTheDocument();
      for (const line of area.content.authors.flatMap((g) => g.lines)) {
        expect(screen.getAllByText(line).length).toBeGreaterThan(0);
      }
    }
  });
});
