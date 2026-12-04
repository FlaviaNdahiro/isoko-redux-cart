
import { useDispatch, useSelector } from "react-redux";
import { selectCartCount } from "./cartSlice";
import { cartOpened } from "../ui/uiSlice";

function CartBadge() {
  const dispatch = useDispatch();
  const count = useSelector(selectCartCount);

  return (
    <button
      type="button"
      onClick={() => dispatch(cartOpened())}
      aria-label={`Open cart, ${count} items`}
      className="relative flex items-center gap-2 rounded-xl bg-white px-4 py-2 font-semibold text-green-900 transition hover:bg-green-100"
    >
      <span className="text-xl">🛒</span>
      <span>Cart</span>

      <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-yellow-400 px-1 text-xs font-bold text-green-950">
        {count}
      </span>
    </button>
  );
}

export default CartBadge;
