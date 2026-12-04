
import { createSelector, createSlice } from "@reduxjs/toolkit";

const COUPONS = {
  MURAKOZE10: 0.1,
  MURAKAZE10: 0.1,
  ISOKO20: 0.2,
};

const initialState = {
  items: [],
  coupon: null,
  couponError: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    itemAdded(state, action) {
      const { id, title, price, thumbnail, stock } = action.payload;

      const existing = state.items.find((item) => item.id === id);

      if (existing) {
        if (existing.qty < existing.stock) {
          existing.qty += 1;
        }
      } else if (stock > 0) {
        state.items.push({
          id,
          title,
          price,
          thumbnail,
          stock,
          qty: 1,
        });
      }
    },

    quantityChanged(state, action) {
      const { id, qty } = action.payload;
      const item = state.items.find((item) => item.id === id);

      if (!item) return;

      if (qty <= 0) {
        state.items = state.items.filter(
          (cartItem) => cartItem.id !== id
        );
      } else {
        item.qty = Math.min(qty, item.stock);
      }
    },

    itemRemoved(state, action) {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    couponSubmitted(state, action) {
      const code = action.payload.trim().toUpperCase();

      if (COUPONS[code]) {
        state.coupon = code;
        state.couponError = null;
      } else {
        state.couponError = `"${code}" is not a valid coupon`;
      }
    },

    couponRemoved(state) {
      state.coupon = null;
      state.couponError = null;
    },

    cartCleared() {
      return initialState;
    },
  },
});

export const {
  itemAdded,
  quantityChanged,
  itemRemoved,
  couponSubmitted,
  couponRemoved,
  cartCleared,
} = cartSlice.actions;

export default cartSlice.reducer;

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.qty,
    0
  );

export const selectSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.price * item.qty,
      0
    )
);

export const selectDiscount = createSelector(
  [selectSubtotal, (state) => state.cart.coupon],
  (subtotal, coupon) =>
    Math.round(
      subtotal * (COUPONS[coupon] ?? 0) * 100
    ) / 100
);

export const selectDeliveryFee = createSelector(
  [selectSubtotal],
  (subtotal) =>
    subtotal === 0 || subtotal >= 50 ? 0 : 3
);

export const selectTotal = createSelector(
  [selectSubtotal, selectDiscount, selectDeliveryFee],
  (subtotal, discount, delivery) =>
    subtotal - discount + delivery
);
