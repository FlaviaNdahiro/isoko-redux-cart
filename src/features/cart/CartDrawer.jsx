
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import { selectCartItems } from "./cartSlice";
import { cartClosed } from "../ui/uiSlice";

import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

function CartDrawer() {
  const dispatch = useDispatch();

  const items = useSelector(selectCartItems);
  const cartOpen = useSelector((state) => state.ui.cartOpen);

  const drawerRef = useRef(null);

  const itemCount = items.reduce(
    (total, item) => total + item.qty,
    0
  );

  useEffect(() => {
    if (!cartOpen) return;

    const previousFocus = document.activeElement;

    drawerRef.current?.focus();

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        dispatch(cartClosed());
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);

      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [cartOpen, dispatch]);

  if (!cartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          dispatch(cartClosed());
        }
      }}
    >
      <aside
        ref={drawerRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl outline-none"
      >
        {/* Cart header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
          <div>
            <h2
              id="cart-title"
              className="text-2xl font-bold text-gray-900"
            >
              Your Cart
            </h2>

            <p
              className="text-sm text-gray-500"
              aria-live="polite"
            >
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => dispatch(cartClosed())}
            aria-label="Close shopping cart"
            className="rounded-full px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-600"
          >
            Close
          </button>
        </div>

        {/* Cart content */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div
              className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-3xl font-bold text-green-800"
              aria-hidden="true"
            >
              IS
            </div>

            <h3 className="mb-2 text-xl font-bold text-gray-900">
              Your cart is empty
            </h3>

            <p className="mb-6 max-w-xs text-gray-500">
              You haven't added any products yet. Explore our products
              and find something you love.
            </p>

            <button
              type="button"
              onClick={() => dispatch(cartClosed())}
              className="rounded-xl bg-green-800 px-6 py-3 font-semibold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto p-6">
              {items.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            {/* Order summary */}
            <div className="max-h-[55%] overflow-y-auto border-t border-gray-200 p-6">
              <CartSummary />
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
