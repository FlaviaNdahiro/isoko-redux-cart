import { describe, expect, it, vi } from "vitest";

import {
  isValidCart,
  loadCart,
  saveCart,
} from "./cartStorage";

const validCart = {
  items: [
    {
      id: 1,
      title: "Apple",
      price: 2,
      thumbnail: "apple.png",
      stock: 5,
      qty: 2,
    },
  ],
  coupon: "MURAKOZE10",
  couponError: null,
};

const createStorage = (initialData = null) => {
  let storedValue = initialData;

  return {
    getItem: vi.fn(() => storedValue),

    setItem: vi.fn((key, value) => {
      storedValue = value;
    }),

    getStoredValue: () => storedValue,
  };
};

describe("Cart storage validation", () => {
  it("accepts valid cart data", () => {
    expect(isValidCart(validCart)).toBe(true);
  });

  it("rejects null cart data", () => {
    expect(isValidCart(null)).toBe(false);
  });

  it("rejects cart data without an items array", () => {
    expect(
      isValidCart({
        coupon: null,
        couponError: null,
      })
    ).toBe(false);
  });

  it("rejects invalid coupon codes", () => {
    expect(
      isValidCart({
        ...validCart,
        coupon: "INVALID",
      })
    ).toBe(false);
  });

  it("rejects items with invalid quantities", () => {
    const invalidCart = {
      ...validCart,
      items: [
        {
          ...validCart.items[0],
          qty: 10,
        },
      ],
    };

    expect(isValidCart(invalidCart)).toBe(false);
  });

  it("rejects items with invalid prices", () => {
    const invalidCart = {
      ...validCart,
      items: [
        {
          ...validCart.items[0],
          price: -5,
        },
      ],
    };

    expect(isValidCart(invalidCart)).toBe(false);
  });

  it("accepts an empty cart", () => {
    expect(
      isValidCart({
        items: [],
        coupon: null,
        couponError: null,
      })
    ).toBe(true);
  });
});

describe("Loading cart from localStorage", () => {
  it("loads valid saved cart data", () => {
    const storage = createStorage(JSON.stringify(validCart));

    expect(loadCart(storage)).toEqual(validCart);
    expect(storage.getItem).toHaveBeenCalledWith("isoko-cart");
  });

  it("returns undefined when storage is empty", () => {
    const storage = createStorage();

    expect(loadCart(storage)).toBeUndefined();
  });

  it("handles corrupted JSON safely", () => {
    const storage = createStorage("{invalid-json");

    expect(loadCart(storage)).toBeUndefined();
  });

  it("rejects invalid saved cart data", () => {
    const invalidCart = {
      items: "not-an-array",
      coupon: null,
      couponError: null,
    };

    const storage = createStorage(JSON.stringify(invalidCart));

    expect(loadCart(storage)).toBeUndefined();
  });

  it("handles storage errors safely", () => {
    const storage = {
      getItem: vi.fn(() => {
        throw new Error("Storage unavailable");
      }),
    };

    expect(loadCart(storage)).toBeUndefined();
  });
});

describe("Saving cart to localStorage", () => {
  it("saves valid cart data", () => {
    const storage = createStorage();

    const result = saveCart(validCart, storage);

    expect(result).toBe(true);
    expect(storage.setItem).toHaveBeenCalledWith(
      "isoko-cart",
      JSON.stringify(validCart)
    );
  });

  it("does not save invalid cart data", () => {
    const storage = createStorage();

    const result = saveCart(
      {
        items: "invalid",
        coupon: null,
        couponError: null,
      },
      storage
    );

    expect(result).toBe(false);
    expect(storage.setItem).not.toHaveBeenCalled();
  });

  it("handles storage write errors safely", () => {
    const storage = {
      setItem: vi.fn(() => {
        throw new Error("Storage unavailable");
      }),
    };

    expect(saveCart(validCart, storage)).toBe(false);
  });
});