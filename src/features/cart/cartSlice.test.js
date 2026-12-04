import { describe, expect, it } from "vitest";

import cartReducer, {
  itemAdded,
  quantityChanged,
  itemRemoved,
  couponSubmitted,
  couponRemoved,
  cartCleared,
  selectCartCount,
  selectSubtotal,
  selectDiscount,
  selectDeliveryFee,
  selectTotal,
} from "./cartSlice";

// Sample products for testing
const apple = {
  id: 1,
  title: "Apple",
  price: 2,
  thumbnail: "apple.png",
  stock: 5,
};

const beef = {
  id: 2,
  title: "Beef Steak",
  price: 10,
  thumbnail: "beef.png",
  stock: 3,
};

// Helper to create a Redux state
const createState = (cart) => ({
  cart,
});

describe("Cart reducer", () => {
  it("returns the initial cart state", () => {
    const state = cartReducer(undefined, {
      type: "unknown",
    });

    expect(state).toEqual({
      items: [],
      coupon: null,
      couponError: null,
    });
  });

  it("adds a new product to the cart", () => {
    const state = cartReducer(undefined, itemAdded(apple));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].title).toBe("Apple");
    expect(state.items[0].qty).toBe(1);
  });

  it("increases quantity when adding an existing product", () => {
    let state = cartReducer(undefined, itemAdded(apple));

    state = cartReducer(state, itemAdded(apple));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].qty).toBe(2);
  });

  it("does not allow quantity to exceed available stock", () => {
    let state = cartReducer(undefined, itemAdded(apple));

    for (let i = 0; i < 10; i += 1) {
      state = cartReducer(state, itemAdded(apple));
    }

    expect(state.items[0].qty).toBe(5);
  });

  it("does not add products that are out of stock", () => {
    const outOfStockProduct = {
      ...apple,
      stock: 0,
    };

    const state = cartReducer(
      undefined,
      itemAdded(outOfStockProduct)
    );

    expect(state.items).toHaveLength(0);
  });

  it("updates product quantity", () => {
    let state = cartReducer(undefined, itemAdded(apple));

    state = cartReducer(
      state,
      quantityChanged({
        id: 1,
        qty: 3,
      })
    );

    expect(state.items[0].qty).toBe(3);
  });

  it("does not allow quantity to exceed stock when updated", () => {
    let state = cartReducer(undefined, itemAdded(apple));

    state = cartReducer(
      state,
      quantityChanged({
        id: 1,
        qty: 20,
      })
    );

    expect(state.items[0].qty).toBe(5);
  });

  it("removes a product when its quantity becomes zero", () => {
    let state = cartReducer(undefined, itemAdded(apple));

    state = cartReducer(
      state,
      quantityChanged({
        id: 1,
        qty: 0,
      })
    );

    expect(state.items).toHaveLength(0);
  });

  it("removes a selected product from the cart", () => {
    let state = cartReducer(undefined, itemAdded(apple));
    state = cartReducer(state, itemAdded(beef));

    state = cartReducer(state, itemRemoved(1));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].id).toBe(2);
  });

  it("applies a valid coupon regardless of letter case", () => {
    const state = cartReducer(
      undefined,
      couponSubmitted("murakoze10")
    );

    expect(state.coupon).toBe("MURAKOZE10");
    expect(state.couponError).toBeNull();
  });

  it("stores an error for an invalid coupon", () => {
    const state = cartReducer(
      undefined,
      couponSubmitted("INVALID")
    );

    expect(state.coupon).toBeNull();
    expect(state.couponError).toContain("INVALID");
  });

  it("removes an applied coupon and clears its error", () => {
    let state = cartReducer(
      undefined,
      couponSubmitted("INVALID")
    );

    state = cartReducer(state, couponRemoved());

    expect(state.coupon).toBeNull();
    expect(state.couponError).toBeNull();
  });

  it("clears all cart items and coupon information", () => {
    let state = cartReducer(undefined, itemAdded(apple));

    state = cartReducer(
      state,
      couponSubmitted("MURAKOZE10")
    );

    state = cartReducer(state, cartCleared());

    expect(state).toEqual({
      items: [],
      coupon: null,
      couponError: null,
    });
  });
});

describe("Cart selectors", () => {
  const state = createState({
    items: [
      {
        ...apple,
        qty: 2,
      },
      {
        ...beef,
        qty: 1,
      },
    ],
    coupon: "MURAKOZE10",
    couponError: null,
  });

  it("calculates the total number of cart items", () => {
    expect(selectCartCount(state)).toBe(3);
  });

  it("calculates the cart subtotal", () => {
    expect(selectSubtotal(state)).toBe(14);
  });

  it("calculates the 10% coupon discount", () => {
    expect(selectDiscount(state)).toBe(1.4);
  });

  it("calculates the 20% coupon discount", () => {
    const stateWithCoupon = {
      ...state,
      cart: {
        ...state.cart,
        coupon: "ISOKO20",
      },
    };

    expect(selectDiscount(stateWithCoupon)).toBe(2.8);
  });

  it("calculates the delivery fee below $50", () => {
    expect(selectDeliveryFee(state)).toBe(3);
  });

  it("provides free delivery when subtotal is $50 or more", () => {
    const expensiveCart = createState({
      items: [
        {
          ...apple,
          price: 50,
          qty: 1,
        },
      ],
      coupon: null,
      couponError: null,
    });

    expect(selectDeliveryFee(expensiveCart)).toBe(0);
  });

  it("provides free delivery for an empty cart", () => {
    const emptyCart = createState({
      items: [],
      coupon: null,
      couponError: null,
    });

    expect(selectDeliveryFee(emptyCart)).toBe(0);
  });

  it("calculates the final total after discount and delivery", () => {
    expect(selectTotal(state)).toBe(15.6);
  });
});