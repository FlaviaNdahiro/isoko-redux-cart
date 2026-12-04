import { useState } from "react";
import { useDispatch } from "react-redux";
import { itemAdded } from "../cart/cartSlice";

const DEMO_RATE = 1300;

const formatPrice = (price) => {
  return `RWF ${(price * DEMO_RATE).toLocaleString("en-US")}`;
};

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [imageError, setImageError] = useState(false);
  const [added, setAdded] = useState(false);

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 10;

  const handleAddToCart = () => {
    if (isOutOfStock) return;

    dispatch(
      itemAdded({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        stock: product.stock,
      })
    );

    setAdded(true);
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-52 items-center justify-center bg-gray-50 p-4">
        {imageError ? (
          <div
            className="flex h-full w-full items-center justify-center text-sm text-gray-400"
            role="img"
            aria-label={`Image unavailable for ${product.title}`}
          >
            Image unavailable
          </div>
        ) : (
          <img
            src={product.thumbnail}
            alt={product.title}
            onError={() => setImageError(true)}
            className="h-full w-full object-contain"
            loading="lazy"
          />
        )}
      </div>

      <div className="p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-green-700">
          {product.category}
        </p>

        <h3 className="mb-2 min-h-12 font-semibold text-gray-800">
          {product.title}
        </h3>

        <p className="mb-3 text-lg font-bold text-green-800">
          {formatPrice(product.price)}
        </p>

        <div className="mb-4">
          {isOutOfStock ? (
            <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
              Out of stock
            </span>
          ) : isLowStock ? (
            <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
              Low stock · {product.stock} left
            </span>
          ) : (
            <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              In stock · {product.stock} available
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          aria-label={`Add ${product.title} to cart`}
          className="w-full rounded-xl bg-green-800 px-4 py-3 font-semibold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          {isOutOfStock
            ? "Out of stock"
            : added
              ? "Added to cart ✓"
              : "Add to cart"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;