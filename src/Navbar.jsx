import "./Navbar.css";
import { Link } from "react-router";
import { useCart } from "./context/CartContext";

export function Navbar() {
  const { getCount, cart } = useCart();
  const count = cart.length;
  const count2 = getCount();

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        MyShop
      </Link>
      <nav aria-label="Main navigation">
        <ul className="navbar-links">
          <li>
            <Link to="/shop">Shop</Link>
          </li>
          <li>
            <Link to="/cart">
              Cart ({count2}) ({count})
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
