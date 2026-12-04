import { useMemo, useState } from "react";
import { useProducts } from "./useProducts";
import ProductCard from "./ProductCard";
import { filterAndSortProducts } from "./productUtils";

function ProductGrid() {
  const {
    data: products,
    isLoading,
    isError,
    error,
    refetch,
  } = useProducts();

  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  const categories = useMemo(() => {
    if (!products) return [];

    return [...new Set(products.map((product) => product.category))].sort();
  }, [products]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        searchTerm,
        category,
        sortBy,
      }),
    [products, searchTerm, category, sortBy]
  );

  const resetFilters = () => {
    setSearchTerm("");
    setCategory("all");
    setSortBy("featured");
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-80 animate-pulse rounded-2xl bg-gray-200"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-2xl bg-red-50 p-8 text-center">
        <p className="mb-3 font-semibold text-red-700">
          Could not load products.
        </p>

        <p className="mb-4 text-sm text-gray-600">
          {error?.message || "Something went wrong."}
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-lg bg-green-800 px-5 py-2 text-white hover:bg-green-700"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!products?.length) {
    return (
      <p className="py-10 text-center text-gray-500">
        No products are currently available.
      </p>
    );
  }

  return (
    <div>
      <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-3">
        <div>
          <label
            htmlFor="product-search"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Search products
          </label>

          <input
            id="product-search"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by product name..."
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
          />
        </div>

        <div>
          <label
            htmlFor="category-filter"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Category
          </label>

          <select
            id="category-filter"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
          >
            <option value="all">All categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="product-sort"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Sort products
          </label>

          <select
            id="product-sort"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>

        <div className="flex items-center justify-between md:col-span-3">
          <p className="text-sm text-gray-600" aria-live="polite">
            Showing{" "}
            <span className="font-bold text-green-800">
              {filteredProducts.length}
            </span>{" "}
            of {products.length} products
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="rounded-lg px-4 py-2 text-sm font-semibold text-green-800 hover:bg-green-50"
          >
            Clear filters
          </button>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-14 text-center">
          <h3 className="mb-2 text-xl font-bold text-gray-800">
            No matching products
          </h3>

          <p className="mb-5 text-gray-500">
            Try another search term or choose a different category.
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="rounded-xl bg-green-800 px-5 py-3 font-semibold text-white hover:bg-green-700"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductGrid;