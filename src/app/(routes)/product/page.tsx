import ProductClient from "@/components/ProductClient";
import { Product } from "@/types/productType";

async function getProducts(): Promise<Product[]> {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch");
  }

  return res.json();
}

const ProductPage = async () => {
  const products = await getProducts();

  return <ProductClient products={products} />;
};

export default ProductPage;