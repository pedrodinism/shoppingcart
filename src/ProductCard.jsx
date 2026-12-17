import "./ProductCard.css";
import { QuantityHandler } from "./QuantityHandler";
import { useCart } from "./context/CartContext";

export function ProductCard({ product }) {
  const { addToCart, cart } = useCart();
  const cartItem = cart.find((e) => e.id === product.id);

  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-details">
        <div className="product-data">
          <span>{product.price}€</span>
          <span>{product.rating}★</span>
        </div>
        <div className="product-title" title={product.title}>
          {product.title}
        </div>
      </div>
      <div className="product-actions">
        {cartItem ? (
          <QuantityHandler
            productId={product.id}
            classExtension="full-width"
          ></QuantityHandler>
        ) : (
          <button
            onClick={() =>
              addToCart({
                id: product.id,
                title: product.title,
                price: product.price,
                count: 1,
              })
            }
          >
            Add to cart
          </button>
        )}
      </div>
    </article>
  );
}
