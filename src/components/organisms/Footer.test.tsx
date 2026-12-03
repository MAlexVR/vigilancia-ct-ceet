import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import messages from "../../../messages/es.json";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("separates the center and the region with a spaced middle dot", () => {
    const { container } = render(
      <NextIntlClientProvider locale="es" messages={messages}><Footer /></NextIntlClientProvider>,
    );
    expect(container.textContent).toContain("(CEET) · Regional");
  });
});
