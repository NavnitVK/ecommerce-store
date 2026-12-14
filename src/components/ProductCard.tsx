import { useState } from "react";
import type { Product } from "../types/Product.js";

function ProductCard({
  product,
  addToCart,
  toggleFavorite,
  isFavorite,
  onViewDetails
}: {
  product: Product;
  addToCart: (product: Product, quantity: number) => void;
  toggleFavorite: (id: number) => void;
  isFavorite: boolean;
  onViewDetails: (product: Product) => void;
}) {
  const [quantity, setQuantity] = useState(1);

  return (
    <article className="product-card">
     <img
      className="product-image"
      src={product.image}
      alt={product.name}
      onError={(event) => {
      event.currentTarget.onerror = null;
      event.currentTarget.src = "/placeholder.svg";
    }}
   />

      <button
        className="product-name"
        onClick={() => onViewDetails(product)}
      >
        {product.name}
      </button>

      <p className="product-price">
        ${product.price.toFixed(2)}
      </p>

      <p className="product-rating">
        {[1, 2, 3, 4, 5].map((star) => (
          star <= product.rating ? "⭐" : null
        ))}
      </p>

      <p className="product-reviews">
        Reviews: {product.reviews}
      </p>

      <div className="quantity-control">
        <span>Quantity:</span>
        <button onClick={() => setQuantity(quantity + 1)}>+</button>
        <span>{quantity}</span>
        <button onClick={() => quantity > 1 && setQuantity(quantity - 1)}>
          -
        </button>
      </div>

      <button
        className="add-to-cart"
        onClick={() => addToCart(product, quantity)}
      >
        Add to Cart
      </button>

      <button
        className="favorite-button"
        onClick={() => toggleFavorite(product.id)}
      >
        {isFavorite ? "♥" : "♡"}
      </button>
    </article>
  );
}

export default ProductCard;