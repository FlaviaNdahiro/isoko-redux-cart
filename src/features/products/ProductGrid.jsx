
import { useProducts } from "./useProducts";
import ProductCard from "./ProductCard";

function ProductGrid() {
  const { data: products, isLoading, isError, error, refetch } = useProducts();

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
        <p className="mb-4 text-sm text-gray-600">{error.message}</p>
        <button
          onClick={() => refetch()}
          className="rounded-lg bg-green-800 px-5 py-2 text-white"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!products?.length) {
    return <p className="py-10 text-center">No products found.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;
