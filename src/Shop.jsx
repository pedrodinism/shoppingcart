import { useState, useEffect } from "react";
import { getAllProducts } from "./FakeStoreApi";
import { ProductCard } from "./ProductCard";
import "./Shop.css";

export function Shop() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    async function getProducts() {
      try {
        const productList = await getAllProducts();
        setProducts(productList);
      } catch (error) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    }
    getProducts();
  }, []);

  if (isError) {
    return <p>There was an error loading the data...</p>;
  }

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (products.length === 0) {
    return <p>No items in the shop</p>;
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
