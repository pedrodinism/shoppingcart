import "./ProductCard.css";
import { useCart } from "./context/CartContext";
import { useState } from "react";

export function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  function handleChange(e) {
    const count = Number(e.target.value);
    setQuantity(count);
  }

  return (
    <div className="product-card">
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
        <input
          className="product-add"
          type="number"
          value={quantity}
          onChange={handleChange}
        />
        <button onClick={() => addToCart({ id: product.id, count: quantity })}>
          Add to cart
        </button>
      </div>
    </div>
  );
}
