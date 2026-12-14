import { Outlet, useLocation } from "react-router";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import "./Layout.css";

export function Layout({ children }) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className={`app-layout ${isHome ? "home-layout" : ""}`}>
      <Navbar />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
}
