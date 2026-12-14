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

      <button className="back-button" onClick={onBack}>
        ← Back to Products
      </button>

      <div className="product-details-content">

        <div className="product-details-image">
          <img
          src={product.image}
          alt={product.name}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/placeholder.svg";
          }}
        />
        </div>

        <div className="product-details-info">

          <h2>{product.name}</h2>

          <h3 className="details-price">
            ${product.price.toFixed(2)}
          </h3>

          <p className="details-description">
            {product.description}
          </p>

          <p className="details-rating">
            ⭐ {product.rating}/5
          </p>

          <p className="details-reviews">
            Reviews: {product.reviews}
          </p>

          <div className="details-actions">

            <button
              className="details-add-to-cart"
              onClick={() => addToCart(product, 1)}
            >
              Add to Cart
            </button>

            <button
              className="details-favorite"
              onClick={() => toggleFavorite(product.id)}
            >
              {isFavorite ? "♥ Remove from Favorites" : "♡ Add to Favorites"}
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default ProductDetails;