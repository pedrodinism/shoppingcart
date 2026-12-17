import { Home } from "../src/Home";
import { render, screen } from "@testing-library/react";

describe("Home component", () => {
  it("text is correct", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: "Everything you need, one click away",
      }),
    ).toBeInTheDocument();
  });
});
