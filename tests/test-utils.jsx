import { CartProvider } from "../src/context/CartContext";
import { Shop } from "../src/Shop";
import { vi } from "vitest";
import { getAllProducts } from "../src/FakeStoreApi";
import { render } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { routes } from "../src/routes";

export const mockProducts = [
  {
    id: 1,
    title: "Product 1",
    price: 10.5,
    image: "test",
    rating: 3,
  },
];

export function renderApp(products = mockProducts, initialEntries = ["/shop"]) {
  vi.mocked(getAllProducts).mockResolvedValue(products);

  const router = createMemoryRouter(routes, { initialEntries });

  return renderWithProviders(<RouterProvider router={router} />);
}

export function renderWithProviders(ui) {
  return render(<CartProvider>{ui}</CartProvider>);
}
