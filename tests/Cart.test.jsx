import { renderApp } from "./test-utils";
import { vi, beforeEach, describe, expect, it } from "vitest";
import { getAllProducts } from "../src/FakeStoreApi";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

vi.mock("../src/FakeStoreApi.js", () => ({
  getAllProducts: vi.fn(),
}));

describe("cart updates correctly", () => {
  beforeEach(() => {
    vi.mocked(getAllProducts).mockReset();
  });
  it("product is displayed in the cart", async () => {
    const user = userEvent.setup();
    renderApp();

    const addToCart = await screen.findByRole("button", {
      name: /add to cart/i,
    });

    await user.click(addToCart);

    const cartLink = screen.getByRole("link", { name: "link to cart" });

    await user.click(cartLink);

    const productDetails = screen.getByLabelText("product details");

    expect(productDetails.textContent).toBe("Product 1 = 10.5€");

    const total = screen.getByLabelText("total costs");

    expect(total.textContent).toBe("Total: 10.50€");

    const increaseQntBtn = await screen.findByRole("button", {
      name: /increase quantity/i,
    });

    await user.click(increaseQntBtn);

    expect(total.textContent).toBe("Total: 21.00€");
  });
});
