import { App } from "./App";
import { ErrorPage } from "./ErrorPage";
import { Shop } from "./Shop";
import { Cart } from "./Cart";
import { Home } from "./Home";

export const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "shop",
        element: <Shop />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },
];
