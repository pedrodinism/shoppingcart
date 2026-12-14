import { Layout } from "./Layout";
import { Outlet } from "react-router";

export function App() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}
