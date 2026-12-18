import { useCart } from "./context/CartContext";
import { QuantityHandler } from "./QuantityHandler";
import "./CartCard.css";

export function CartCard() {
  const { cart, getCount } = useCart();
  const itemCount = getCount();
  const totalPrice = cart.reduce(
    (acc, curr) => acc + curr.price * curr.count,
    0,
  );
  if (itemCount === 0) {
    return <p>The products added to your cart will appear here.</p>;
  }
  return (
    <div className="cart-card">
      {cart.map((product) => {
        const productTotal = product.price * product.count;
        return (
          <div key={product.id} className="cart-line">
            <QuantityHandler productId={product.id}></QuantityHandler>
            <output aria-label="product details">
              {product.title} = {productTotal}€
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
