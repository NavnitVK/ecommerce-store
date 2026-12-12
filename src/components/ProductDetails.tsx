import type { Product } from "../types/Product.js";

function ProductDetails({
  product,
  addToCart,
  toggleFavorite,
  isFavorite,
  onBack
}: {
  product: Product;
  addToCart: (product: Product, quantity: number) => void;
  toggleFavorite: (id: number) => void;
  isFavorite: boolean;
  onBack: () => void;
}) {
  return (
    <div className="product-details">

      <button onClick={onBack}>
        ← Back to Products
      </button>

      <img src={product.image} alt={product.name} />

      <h2>{product.name}</h2>

      <h3>${product.price.toFixed(2)}</h3>

      <p>{product.description}</p>

      <p>Rating: ⭐ {product.rating}/5</p>

      <p>Reviews: {product.reviews}</p>

      <button onClick={() => addToCart(product, 1)}>
        Add to Cart
      </button>

      <button onClick={() => toggleFavorite(product.id)}>
        {isFavorite ? "♥ Remove from Favorites" : "♡ Add to Favorites"}
      </button>

    </div>
  );
}

export default ProductDetails;