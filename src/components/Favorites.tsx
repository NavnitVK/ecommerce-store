import type { Product } from "../types/Product.js";
import ProductCard from "./ProductCard.js";

function Favorites({
  products,
  favoriteIds,
  addToCart,
  toggleFavorite,
  onViewDetails
}: {
  products: Product[];
  favoriteIds: number[];
  addToCart: (product: Product, quantity: number) => void;
  toggleFavorite: (id: number) => void;
  onViewDetails: (product: Product) => void;
}) {

  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id)
  );

  return (
    <section className="favorites-container">

      <h2>My Favorites</h2>

      {favoriteProducts.length === 0 ? (
        <div className="empty-favorites">
          <p>You haven't added any favorites yet.</p>
          <p>Explore our products and save your favourites!</p>
        </div>
      ) : (
        <div className="product-display">
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              toggleFavorite={toggleFavorite}
              isFavorite={true}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default Favorites;