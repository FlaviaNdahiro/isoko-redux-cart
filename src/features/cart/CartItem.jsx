
import { useDispatch } from "react-redux";
import {
  quantityChanged,
  itemRemoved,
} from "./cartSlice";

const RATE = 1300;

function CartItem({ item }) {
  const dispatch = useDispatch();

  const formatPrice = (price) =>
    `RWF ${(price * RATE).toLocaleString("en-US")}`;

  return (
    <div className="flex gap-4 border-b border-gray-200 py-5">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="h-20 w-20 rounded-xl bg-gray-100 object-contain"
      />

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-900">
          {item.title}
        </h3>

        <p className="mt-1 text-sm font-bold text-green-800">
          {formatPrice(item.price)}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-lg border border-gray-300">
            <button
              type="button"
              onClick={() =>
                dispatch(
                  quantityChanged({
                    id: item.id,
                    qty: item.qty - 1,
                  })
                )
              }
              aria-label={`Decrease ${item.title} quantity`}
              className="px-3 py-1 hover:bg-gray-100"
            >
              −
            </button>

            <span className="min-w-8 text-center text-sm font-semibold">
              {item.qty}
            </span>

            <button
              type="button"
              disabled={item.qty >= item.stock}
              onClick={() =>
                dispatch(
                  quantityChanged({
                    id: item.id,
                    qty: item.qty + 1,
                  })
                )
              }
              aria-label={`Increase ${item.title} quantity`}
              className="px-3 py-1 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={() => dispatch(itemRemoved(item.id))}
            className="text-sm font-medium text-red-600 hover:text-red-800"
          >
            Remove
          </button>
        </div>
      </div>

      <p className="text-sm font-bold text-gray-900">
        {formatPrice(item.price * item.qty)}
      </p>
    </div>
  );
}

export default CartItem;
