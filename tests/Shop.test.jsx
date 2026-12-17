import { screen } from "@testing-library/react";
import { getAllProducts } from "../src/FakeStoreApi";
import { vi, it, describe, expect, beforeEach } from "vitest";
import { userEvent } from "@testing-library/user-event";
import { renderApp, mockProducts, renderWithProviders } from "./test-utils";
import { Shop } from "../src/Shop";

vi.mock("../src/FakeStoreApi", () => ({
  getAllProducts: vi.fn(),
}));

describe("Shop component renders", () => {
  beforeEach(() => {
    vi.mocked(getAllProducts).mockReset();
  });

  it("all products load", async () => {
    renderApp();
    const productsCard = await screen.findAllByRole("article");

    expect(productsCard).toHaveLength(mockProducts.length);
  });

  it("error shows error message", async () => {
    vi.mocked(getAllProducts).mockRejectedValueOnce(new Error("Network error"));

    renderWithProviders(<Shop />);

    expect(
      await screen.findByText("There was an error loading the data..."),
    ).toBeInTheDocument();
  });

  it("no products displays appropriate message", async () => {
    vi.mocked(getAllProducts).mockResolvedValueOnce([]);
    renderWithProviders(<Shop />);
    expect(await screen.findByText("No items in the shop")).toBeInTheDocument();
  });

  it("adds a product to the cart and displays the quantity control", async () => {
    renderApp();

    const button = await screen.findByRole("button", { name: /add to cart/i });
    expect(button).toBeInTheDocument();
  });

  it("adds quantity, descreases quantity and removes product", async () => {
    const user = userEvent.setup();

    renderApp();

    const button = await screen.findByRole("button", { name: /add to cart/i });

    await user.click(button);

    const decreaseQntBtn = await screen.findByRole("button", {
      name: /decrease quantity/i,
    });

    const increaseQntBtn = await screen.findByRole("button", {
      name: /increase quantity/i,
    });

    await user.click(increaseQntBtn);

    expect(screen.getByLabelText("Product quantity")).toHaveTextContent("2");

    await user.click(decreaseQntBtn);

    expect(screen.getByLabelText("Product quantity")).toHaveTextContent("1");

    await user.click(decreaseQntBtn);

    expect(
      screen.queryByRole("button", { name: /add to cart/i }),
    ).toBeInTheDocument();
  });
});

// click on add product
// increase quantity
// decrease quantity
// delete product
