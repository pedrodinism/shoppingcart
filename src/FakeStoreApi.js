export async function getAllProducts() {
  const products = [];
  const response = await fetch("https://fakestoreapi.com/products");
  if (!response.ok) {
    throw Error("Error fetching products: " + response.status);
  }
  const data = await response.json();
  return data.map((element) => ({
    id: element.id,
    title: element.title,
    price: element.price,
    image: element.image,
    rating: element.rating.rate,
  }));
}
