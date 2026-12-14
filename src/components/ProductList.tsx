import { useState } from "react";
import type { Product } from "../types/Product.js";
import ProductCard from "./ProductCard.js";
import { products } from "../data/products.js";

function ProductList({
  addToCart,
  toggleFavorite,
  favoriteIds,
  onViewDetails,
  selectedCategory,
  onCategoryChange
}: {
  addToCart: (product: Product, quantity: number) => void;
  toggleFavorite: (id: number) => void;
  favoriteIds: number[];
  onViewDetails: (product: Product) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}) {

const [searchTerm, setSearchTerm] = useState("");
const [sortOption, setSortOption] = useState("default");


 const filteredProducts = products.filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

  const matchesCategory =
    selectedCategory === "all" ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});

 const sortedProducts = [...filteredProducts];
    if (sortOption === "price-low") {
    sortedProducts.sort((productA, productB) => {
      return productA.price - productB.price;
    });
  }
    if (sortOption === "price-high") {
      sortedProducts.sort((productA, productB) => {
        return productB.price - productA.price;
    });
  }
    if (sortOption === "name-az") {
    sortedProducts.sort((productA, productB) => {
      return productA.name.localeCompare(productB.name);
    });
  }
    if (sortOption === "name-za") {
    sortedProducts.sort((productA, productB) => {
      return productB.name.localeCompare(productA.name);
    });
  }
  return (
    <>
    <h2>Products</h2>
    <div className="product-filter">
    <input
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={(event) => setSearchTerm(event.target.value)}
    />
    <select
      value={selectedCategory}
      onChange={(event) => onCategoryChange(event.target.value)}
      >
      <option value="all">All</option>
      <option value="Football">Football</option>
      <option value="Rugby">Rugby</option>
      <option value="Cricket">Cricket</option>
    </select>

    <select
      value={sortOption}
      onChange={(event) => setSortOption(event.target.value)}
    >
      <option value="default">Sort By</option>
      <option value="price-low">Price: Low → High</option>
      <option value="price-high">Price: High → Low</option>
      <option value="name-az">Name: A → Z</option>
      <option value="name-za">Name: Z → A</option>
    </select>
    </div>
    <div className="product-display">
    {filteredProducts.length === 0 ? (
      <p>No products found.</p>
    ) : (
      sortedProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
          toggleFavorite={toggleFavorite}
          isFavorite={favoriteIds.includes(product.id)}
          onViewDetails={onViewDetails}        
        />     
      ))
    )}
    </div>
    </>
    
  );
}

export default ProductList;