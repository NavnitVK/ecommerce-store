function Categories({
  onSelectCategory
}: {
  onSelectCategory: (category: string) => void;
}) {
  const categories = [
    {
      name: "Football",
      icon: "⚽",
      description: "Explore our football equipment and accessories."
    },
    {
      name: "Rugby",
      icon: "🏉",
      description: "Discover our range of rugby equipment."
    },
    {
      name: "Cricket",
      icon: "🏏",
      description: "Find equipment for your next cricket match."
    }
  ];

  return (
    <section className="categories-container">
      <h2>Shop by Category</h2>

      <div className="category-display">
        {categories.map((category) => (
          <article className="category-card" key={category.name}>
            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.name}</h3>

            <p>{category.description}</p>

            <button
              onClick={() => onSelectCategory(category.name)}
            >
              View Products
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Categories;