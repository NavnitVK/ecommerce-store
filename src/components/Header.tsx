function Header({
  onNavigate
}: {
  onNavigate: (page: string) => void;
}) {
  return (
    <ul>
      <li onClick={() => onNavigate("home")}>Home</li>
      <li onClick={() => onNavigate("products")}>Products</li>
      <li onClick={() => onNavigate("categories")}>Categories</li>
      <li onClick={() => onNavigate("cart")}>Cart</li>
      <li onClick={() => onNavigate("favorites")}>Favorites</li>
    </ul>
  );
}

export default Header;