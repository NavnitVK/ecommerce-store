function Header({
  onNavigate,
  cartCount,
  favoritesCount,
  activePage
}: {
  onNavigate: (page: string) => void;
  cartCount: number;
  favoritesCount: number;
  activePage: string;
}) {
  return (
    <header className="store-header">
      <nav className="store-navigation">

        <button
          className={activePage === "home" ? "active" : ""}
          onClick={() => onNavigate("home")}
        >
          Home
        </button>
        <button
          className={activePage === "products" ? "active" : ""}
          onClick={() => onNavigate("products")}
          >
          Products
        </button>

       <button
          className={activePage === "categories" ? "active" : ""}
          onClick={() => onNavigate("categories")}
          >
          Categories
        </button>

        <button
          className={activePage === "cart" ? "active" : ""}
          onClick={() => onNavigate("cart")}
          >
          🛒 Cart ({cartCount})
        </button>

        <button
          className={activePage === "favorites" ? "active" : ""}
          onClick={() => onNavigate("favorites")}
          >
          ♥ Favorites ({favoritesCount})
        </button>
      </nav>
    </header>
  );
}

export default Header;