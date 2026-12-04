
import { useDispatch } from "react-redux";
import { itemAdded } from "../cart/cartSlice";

const DEMO_RATE = 1300;

const formatPrice = (price) => {
  return `RWF ${(price * DEMO_RATE).toLocaleString("en-US")}`;
};

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      itemAdded({
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        stock: product.stock,
      })
    );
  };

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex h-52 items-center justify-center bg-gray-50 p-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain"
        />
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

        <p className="mb-4 text-sm text-gray-500">
          {product.stock > 0
            ? `${product.stock} available`
            : "Out of stock"}
        </p>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="w-full rounded-xl bg-green-800 px-4 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
