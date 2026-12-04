
import { useDispatch } from "react-redux";

import {
  quantityChanged,
  itemRemoved,
} from "./cartSlice";

const RATE = 1300;

const formatPrice = (price) =>
  `RWF ${(price * RATE).toLocaleString("en-US")}`;

function CartItem({ item }) {
  const dispatch = useDispatch();

  const handleQuantityChange = (newQuantity) => {
    dispatch(
      quantityChanged({
        id: item.id,
        qty: newQuantity,
      })
    );
  };

  return (
    <article className="flex gap-4 border-b border-gray-200 py-5">
      <img
        src={item.thumbnail}
        alt={item.title}
        loading="lazy"
        className="h-20 w-20 shrink-0 rounded-xl bg-gray-100 object-contain"
      />

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-900">
          {item.title}
        </h3>

        <p className="mt-1 text-sm font-bold text-green-800">
          {formatPrice(item.price)}
          <span className="ml-1 font-normal text-gray-500">
            each
          </span>
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div
            className="flex items-center rounded-lg border border-gray-300"
            aria-label={`Quantity controls for ${item.title}`}
          >
            <button
              type="button"
              disabled={item.qty <= 1}
              onClick={() => handleQuantityChange(item.qty - 1)}
              aria-label={`Decrease ${item.title} quantity`}
              className="rounded-l-lg px-3 py-2 text-gray-700 transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              -
            </button>

            <span
              className="min-w-9 text-center text-sm font-semibold"
              aria-live="polite"
            >
              {item.qty}
            </span>

            <button
              type="button"
              disabled={item.qty >= item.stock}
              onClick={() => handleQuantityChange(item.qty + 1)}
              aria-label={`Increase ${item.title} quantity`}
              className="rounded-r-lg px-3 py-2 text-gray-700 transition hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={() => dispatch(itemRemoved(item.id))}
            aria-label={`Remove ${item.title} from cart`}
            className="text-sm font-medium text-red-600 transition hover:text-red-800 focus:outline-none focus:underline"
          >
            Remove
          </button>
        </div>

        <p className="mt-3 text-sm font-bold text-gray-900">
          Item total: {formatPrice(item.price * item.qty)}
        </p>
      </div>
    </article>
  );
}

export default CartItem;
