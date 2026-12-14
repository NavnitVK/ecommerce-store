import type { Product } from "../types/Product.js";
import ProductCard from "./ProductCard.js";
import { products } from "../data/products.js";

function Home({
  addToCart,
  toggleFavorite,
  favoriteIds,
  onViewDetails,
  onNavigate
}: {
  addToCart: (product: Product, quantity: number) => void;
  toggleFavorite: (id: number) => void;
  favoriteIds: number[];
  onViewDetails: (product: Product) => void;
  onNavigate: (page: string) => void;
}) {

  return (
    <main className="home-container">

      <section className="welcome-banner">
        <h2>Welcome to My Store!</h2>
        <p>Discover quality sports equipment for your favourite games.</p>

        <button onClick={() => onNavigate("products")}>
          Explore Products
        </button>
      </section>

      <section className="featured-section">
        <h2>Featured Products</h2>

        <div className="product-display">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              toggleFavorite={toggleFavorite}
              isFavorite={favoriteIds.includes(product.id)}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </section>

      <section className="home-categories">
        <h2>Shop by Category</h2>
        <p>Find equipment for your favourite sport.</p>

        <button onClick={() => onNavigate("categories")}>
          Browse Categories
        </button>
      </section>

    </main>
  );
}

export default Home;