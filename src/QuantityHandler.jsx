import { useCart } from "./context/CartContext";
import "./QuantityHandler.css";

export function QuantityHandler({ productId, classExtension }) {
  const { cart, changeQuantity } = useCart();
  const product = cart.find((element) => element.id === productId);
  return (
    <div className={`quantity-handler ${classExtension}`}>
      <button
        aria-label="decrease quantity"
        onClick={() => changeQuantity(productId, true)}
      >
        {product.count === 1 ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-trash preview-icon"
          >
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
            <path d="M3 6h18" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        ) : (
          <span>-</span>
        )}
      </button>
      <output aria-label="Product quantity">{product.count}</output>
      <button
        aria-label="increase quantity"
        onClick={() => changeQuantity(productId, false)}
      >
        +
      </button>
    </div>
  );
}
