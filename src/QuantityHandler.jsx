import { useCart } from "./context/CartContext";
import "./QuantityHandler.css";
import { TrashIcon } from "./icons";

export function QuantityHandler({ productId, classExtension = "" }) {
  const { cart, changeQuantity, removeFromCart } = useCart();
  const product = cart.find((element) => element.id === productId);
  return (
    <div className={`quantity-handler ${classExtension}`}>
      {product.count === 1 ? (
        <button
          aria-label="remove form cart"
          onClick={() => removeFromCart(productId)}
        >
          <TrashIcon />
        </button>
      ) : (
        <button
          aria-label="decrease quantity"
          onClick={() => changeQuantity(productId, -1)}
        >
          <span>-</span>
        </button>
      )}

      <output aria-label="Product quantity">{product.count}</output>
      <button
        aria-label="increase quantity"
        onClick={() => changeQuantity(productId, 1)}
      >
        +
      </button>
    </div>
  );
}
