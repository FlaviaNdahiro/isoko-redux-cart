export const filterAndSortProducts = (
  products,
  { searchTerm = "", category = "all", sortBy = "featured" } = {}
) => {
  if (!Array.isArray(products)) {
    return [];
  }

  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(normalizedSearch);

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  switch (sortBy) {
    case "price-asc":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;

    case "price-desc":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;

    case "name-asc":
      filteredProducts.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
      break;

    default:
      break;
  }

  return filteredProducts;
};