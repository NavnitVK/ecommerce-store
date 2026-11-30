import type { Product } from "../types/Product.js";
import ProductCard from "./ProductCard.js";

function Favorites({
  products,
  favoriteIds,
  addToCart,
  toggleFavorite
}: {
  products: Product[];
  favoriteIds: number[];
  addToCart: (product: Product, quantity: number) => void;
  toggleFavorite: (id: number) => void;
}) {

  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id)
  );

  return (
    <>
      <h2>My Favorites</h2>

      {favoriteProducts.length === 0 ? (
        <p>You haven't added any favorites yet.</p>
      ) : (
        <div className="product-display">
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              toggleFavorite={toggleFavorite}
              isFavorite={true}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default Favorites;