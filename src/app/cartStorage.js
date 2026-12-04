const STORAGE_KEY = "isoko-cart";

const VALID_COUPONS = ["MURAKOZE10", "ISOKO20"];

const isValidCartItem = (item) => {
  return (
    item !== null &&
    typeof item === "object" &&
    (typeof item.id === "number" || typeof item.id === "string") &&
    typeof item.title === "string" &&
    typeof item.price === "number" &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.thumbnail === "string" &&
    typeof item.stock === "number" &&
    Number.isFinite(item.stock) &&
    item.stock >= 0 &&
    typeof item.qty === "number" &&
    Number.isInteger(item.qty) &&
    item.qty >= 1 &&
    item.qty <= item.stock
  );
};

export const isValidCart = (cart) => {
  if (!cart || typeof cart !== "object" || Array.isArray(cart)) {
    return false;
  }

  if (!Array.isArray(cart.items)) {
    return false;
  }

  if (
    cart.coupon !== null &&
    !VALID_COUPONS.includes(cart.coupon)
  ) {
    return false;
  }

  if (
    cart.couponError !== null &&
    typeof cart.couponError !== "string"
  ) {
    return false;
  }

  return cart.items.every(isValidCartItem);
};

export const loadCart = (storage = globalThis.localStorage) => {
  try {
    const savedCart = storage.getItem(STORAGE_KEY);

    if (!savedCart) {
      return undefined;
    }

    const parsedCart = JSON.parse(savedCart);

    if (!isValidCart(parsedCart)) {
      return undefined;
    }

    return parsedCart;
  } catch {
    return undefined;
  }
};

export const saveCart = (
  cart,
  storage = globalThis.localStorage
) => {
  try {
    if (!isValidCart(cart)) {
      return false;
    }

    storage.setItem(STORAGE_KEY, JSON.stringify(cart));

    return true;
  } catch {
    return false;
  }
};