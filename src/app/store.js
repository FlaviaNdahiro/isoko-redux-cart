
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import uiReducer from "../features/ui/uiSlice";

const loadCart = () => {
  try {
    const savedCart = localStorage.getItem("isoko-cart");

    return savedCart
      ? JSON.parse(savedCart)
      : undefined;
  } catch {
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
  },

  preloadedState: {
    cart: loadCart(),
  },
});

store.subscribe(() => {
  try {
    localStorage.setItem(
      "isoko-cart",
      JSON.stringify(store.getState().cart)
    );
  } catch (error) {
    console.error("Could not save cart:", error);
  }
});
