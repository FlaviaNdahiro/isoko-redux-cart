
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  selectSubtotal,
  selectDiscount,
  selectDeliveryFee,
  selectTotal,
  couponSubmitted,
  couponRemoved,
  cartCleared,
} from "./cartSlice";

const RATE = 1300;

const formatPrice = (price) =>
  `RWF ${(price * RATE).toLocaleString("en-US")}`;

function CartSummary() {
  const dispatch = useDispatch();

  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscount);
  const delivery = useSelector(selectDeliveryFee);
  const total = useSelector(selectTotal);

  const coupon = useSelector((state) => state.cart.coupon);
  const couponError = useSelector((state) => state.cart.couponError);

  const [code, setCode] = useState("");

  const handleCoupon = (event) => {
    event.preventDefault();

    if (!code.trim()) return;

    dispatch(couponSubmitted(code));
    setCode("");
  };

  const handleCheckout = () => {
    window.alert(
      "Thank you for shopping with Isoko! Checkout is a demo."
    );
  };

  return (
    <section
      className="rounded-2xl border border-gray-200 bg-gray-50 p-5"
      aria-labelledby="order-summary-title"
    >
      <h3
        id="order-summary-title"
        className="mb-5 text-xl font-bold text-gray-900"
      >
        Order Summary
      </h3>

      <div className="space-y-4 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-semibold text-gray-900">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Discount</span>
          <span className="font-semibold text-green-700">
            - {formatPrice(discount)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Delivery fee</span>
          <span className="font-semibold text-gray-900">
            {delivery === 0 ? "FREE" : formatPrice(delivery)}
          </span>
        </div>

        {subtotal > 0 && subtotal < 50 && (
          <p className="rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
            Add {formatPrice(50 - subtotal)} more to qualify for free
            delivery!
          </p>
        )}

        {subtotal >= 50 && (
          <p className="rounded-lg bg-green-50 p-3 text-xs font-medium text-green-800">
            You've qualified for free delivery!
          </p>
        )}

        <div className="border-t border-gray-300 pt-4">
          <div className="flex items-center justify-between text-lg font-bold">
            <span className="text-gray-900">Total</span>
            <span className="text-green-800" aria-live="polite">
              {formatPrice(total)}
            </span>
          </div>
        </div>
      </div>

      <form onSubmit={handleCoupon} className="mt-6">
        <label
          htmlFor="coupon"
          className="mb-2 block text-sm font-semibold text-gray-700"
        >
          Have a coupon?
        </label>

        <div className="flex gap-2">
          <input
            id="coupon"
            type="text"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder="Enter coupon code"
            autoComplete="off"
            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
          />

          <button
            type="submit"
            disabled={!code.trim()}
            className="rounded-lg bg-green-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Apply
          </button>
        </div>

        {couponError && (
          <p role="alert" className="mt-2 text-sm text-red-600">
            {couponError}
          </p>
        )}

        {coupon && (
          <div className="mt-3 flex items-center justify-between rounded-lg bg-green-100 p-3">
            <span className="text-sm font-semibold text-green-800">
              {coupon} applied
            </span>

            <button
              type="button"
              onClick={() => dispatch(couponRemoved())}
              className="text-sm font-semibold text-red-600 hover:text-red-800"
            >
              Remove
            </button>
          </div>
        )}

        <p className="mt-2 text-xs text-gray-500">
          Try MURAKAZE10 or ISOKO20.
        </p>
      </form>

      <button
        type="button"
        onClick={() => dispatch(cartCleared())}
        className="mt-5 w-full rounded-xl border border-red-300 py-3 font-semibold text-red-600 transition hover:bg-red-50"
      >
        Clear cart
      </button>

      <button
        type="button"
        onClick={handleCheckout}
        className="mt-3 w-full rounded-xl bg-green-800 py-3 font-bold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2"
      >
        Checkout
      </button>

      <p className="mt-3 text-center text-xs text-gray-500">
        Secure shopping with Isoko
      </p>
    </section>
  );
}

export default CartSummary;
