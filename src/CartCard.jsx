import { useCart } from "./context/CartContext";
import { QuantityHandler } from "./QuantityHandler";
import "./CartCard.css";

export function CartCard() {
  const { cart } = useCart();
  const totalPrice = cart.reduce(
    (acc, curr) => acc + curr.price * curr.count,
    0,
  );
  return (
    <div className="cart-card">
      {cart.map((product) => {
        const totalPrice = product.price * product.count;
        return (
          <div key={product.id} className="cart-line">
            <QuantityHandler productId={product.id}></QuantityHandler>
            <output aria-label="product details">
              {product.title} = {totalPrice}€
            </output>
          </div>
        );
      })}
      <output aria-label="total costs" className="cart-total">
        Total: {totalPrice.toFixed(2)}€
      </output>
    </div>
  );
}
