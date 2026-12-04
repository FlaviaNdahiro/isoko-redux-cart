import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/cart/cartSlice";
import uiReducer from "../features/ui/uiSlice";

import { loadCart, saveCart } from "./cartStorage";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
  },

  preloadedState: {
    cart: loadCart(),
  },
});

// Save cart changes to localStorage.
let previousCart = store.getState().cart;

store.subscribe(() => {
  const currentCart = store.getState().cart;

  // Avoid saving when only UI state changes.
  if (currentCart !== previousCart) {
    previousCart = currentCart;
    saveCart(currentCart);
  }
});