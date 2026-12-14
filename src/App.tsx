import { useEffect,useState } from "react";
import Header from "./components/Header.js";
import ProductList from "./components/ProductList.js";
import Cart from "./components/Cart.js";
import type { Product } from "./types/Product.js";
import type { CartItem } from "./types/CartItem.js";
import Favorites from "./components/Favorites.js";
import { products } from "./data/products.js";
import ProductDetails from "./components/ProductDetails.js";
import Categories from "./components/Categories.js";
import Home from "./components/Home.js";

function App() {

const [cart, setCart] = useState<CartItem[]>(() => {
  const saved = localStorage.getItem("cart");
  return saved ? JSON.parse(saved) : [];
});
const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
  const saved = localStorage.getItem("favoriteIds");
  return saved ? JSON.parse(saved) : [];
});
useEffect(() => {
  localStorage.setItem("favoriteIds", JSON.stringify(favoriteIds));
}, [favoriteIds]);
useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);
const [activePage, setActivePage] = useState("home");
const [selectedCategory, setSelectedCategory] = useState("all");
const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

function toggleFavorite(id: number) {
  setFavoriteIds((previousFavorites) => {
    if (previousFavorites.includes(id)) {
      return previousFavorites.filter(
        (favoriteId) => favoriteId !== id
      );
    }

    return [...previousFavorites, id];
  });
}

function addToCart(product: Product,      quantity: number) {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.id === product.id
      );
  if (existingItem) {
    return previousCart.map((item) => {
        if (item.id === product.id) {
          return {
            ...item,
            quantity: item.quantity + quantity
          };

      }

      return item;

    });
  }  else {
    return [
  ...previousCart,
  {
    ...product,
    quantity
  }
];
  
}

      
  });

}

function removeFromCart(id: number) {
  setCart((previousCart) => {
    return previousCart.filter((item) => item.id !== id);
  });

}

function increaseQuantity(id: number) {
  setCart((previousCart) => {
    return previousCart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity + 1
        };
      }

      return item;
    });
  });

}

function decreaseQuantity(id: number) {
  setCart((previousCart) => {
    return previousCart.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          quantity: item.quantity > 1
            ? item.quantity - 1
            : item.quantity
        };
      }

      return item;
    });
  });


}

  return (
  <div className="store-container">

    <div className="store-brand">
      <h1>My Store</h1>
      <p>Your One-Stop Online Shopping Destination</p>
    </div>

   <Header
    onNavigate={(page) => {
      setActivePage(page);
      setSelectedProduct(null);
  }}
  cartCount={cart.reduce((total, item) => total + item.quantity, 0)}
  favoritesCount={favoriteIds.length}
  activePage={activePage}
/>
    {activePage === "home" && !selectedProduct && (
  <Home
    addToCart={addToCart}
    toggleFavorite={toggleFavorite}
    favoriteIds={favoriteIds}
    onViewDetails={setSelectedProduct}
    onNavigate={setActivePage}
  />
)}

{activePage === "products" && !selectedProduct && (
  <ProductList
    addToCart={addToCart}
    toggleFavorite={toggleFavorite}
    favoriteIds={favoriteIds}
    onViewDetails={setSelectedProduct}
    selectedCategory={selectedCategory}
    onCategoryChange={setSelectedCategory}
  />
)}
    
    {selectedProduct && (
  <ProductDetails
    product={selectedProduct}
    addToCart={addToCart}
    toggleFavorite={toggleFavorite}
    isFavorite={favoriteIds.includes(selectedProduct.id)}
    onBack={() => setSelectedProduct(null)}
  />
)}

    {activePage === "cart" && (
    <Cart 
      cart={cart}
      removeFromCart={removeFromCart}
      increaseQuantity={increaseQuantity}
      decreaseQuantity={decreaseQuantity} 
    />
)}
    {activePage === "favorites" && (
    <Favorites
      products={products}
      favoriteIds={favoriteIds}
      addToCart={addToCart}
      toggleFavorite={toggleFavorite}
      onViewDetails={(product) => {
      setSelectedProduct(product);
      setActivePage("home");
}}
/>
)}
  {activePage === "categories" && (
  <Categories
    onSelectCategory={(category) => {
      setSelectedCategory(category);
      setActivePage("products");
}}
  />
)}   
  </div>  
  
  );
}

export default App;