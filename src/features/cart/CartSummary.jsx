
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
    window.alert("Thank you for shopping with Isoko! Checkout is a demo.");
  };

  return (
    <div className="rounded-2xl bg-gray-50 p-5">
      <h3 className="mb-5 text-xl font-bold text-gray-900">
        Order Summary
      </h3>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-semibold">{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Discount</span>
          <span className="font-semibold text-green-700">
            - {formatPrice(discount)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-600">Delivery fee</span>
          <span className="font-semibold">{formatPrice(delivery)}</span>
        </div>

        <div className="border-t border-gray-300 pt-4">
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span className="text-green-800">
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
            className="min-w-0 flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-100"
          />

          <button
            type="submit"
            className="rounded-lg bg-green-800 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700"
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
              className="text-sm font-semibold text-red-600"
            >
              Remove
            </button>
          </div>
        )}
      </form>

      <button
        type="button"
        onClick={() => dispatch(cartCleared())}
        className="mt-5 w-full rounded-xl border border-red-300 py-3 font-semibold text-red-600 hover:bg-red-50"
      >
        Clear cart
      </button>

      <button
        type="button"
        onClick={handleCheckout}
        className="mt-3 w-full rounded-xl bg-green-800 py-3 font-bold text-white hover:bg-green-700"
      >
        Checkout
      </button>
    </div>
  );
}

export default CartSummary;
