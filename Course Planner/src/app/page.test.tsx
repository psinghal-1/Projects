import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "./page";

describe("Home", () => {
  it("communicates the product and its unofficial status", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /plan your degree without the spreadsheet nightmare/i,
      }),
    ).toBeDefined();
    expect(
      screen.getByText(/unofficial academic planning tool/i),
    ).toBeDefined();
  });
});
