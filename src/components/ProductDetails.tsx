import type { Product } from "../types/Product.js";

type ProductDetailsProps = {
  product: Product;
};

function ProductDetails({ product }: ProductDetailsProps) {
  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <h3>${product.price.toFixed(2)}</h3>
    </div>
  );
}

export default ProductDetails;