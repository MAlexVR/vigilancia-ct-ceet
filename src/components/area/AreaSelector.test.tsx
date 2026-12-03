import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AREAS, isReady } from "@/areas/registry";
import { AreaSelector } from "./AreaSelector";

describe("AreaSelector", () => {
  it("links available areas, disables the others and marks the current one", async () => {
    const user = userEvent.setup();
    render(<AreaSelector current="electronica" />);

    const trigger = screen.getByRole("button", { name: /seleccionar vigilancia/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    const nav = screen.getByRole("navigation", { name: "Vigilancias" });
    for (const area of AREAS) {
      const name = new RegExp(`^${area.name}`);
      if (isReady(area)) {
        expect(within(nav).getByRole("link", { name })).toHaveAttribute("href", `/${area.id}`);
      } else {
        expect(within(nav).queryByRole("link", { name })).not.toBeInTheDocument();
        expect(within(nav).getByText(area.name).closest("[aria-disabled]")).toHaveAttribute("aria-disabled", "true");
      }
    }
    expect(within(nav).getByRole("link", { name: /^Electrónica/ })).toHaveAttribute("aria-current", "page");

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("navigation", { name: "Vigilancias" })).not.toBeInTheDocument();
  });
});
