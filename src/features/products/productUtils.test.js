import { describe, expect, it } from "vitest";

import { filterAndSortProducts } from "./productUtils";

const products = [
  { id: 1, title: "Apple", price: 2, category: "fruits" },
  { id: 2, title: "Beef Steak", price: 15, category: "meat" },
  { id: 3, title: "Banana", price: 1, category: "fruits" },
  { id: 4, title: "Chicken Meat", price: 10, category: "meat" },
];

describe("Product filtering and sorting", () => {
  it("returns all products by default", () => {
    expect(filterAndSortProducts(products)).toHaveLength(4);
  });

  it("searches products by name", () => {
    const result = filterAndSortProducts(products, {
      searchTerm: "apple",
    });

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Apple");
  });

  it("searches without case sensitivity", () => {
    const result = filterAndSortProducts(products, {
      searchTerm: "BEEF",
    });

    expect(result).toHaveLength(1);
    expect(result[0].title).toBe("Beef Steak");
  });

  it("ignores extra spaces in the search term", () => {
    const result = filterAndSortProducts(products, {
      searchTerm: "  apple  ",
    });

    expect(result).toHaveLength(1);
  });

  it("filters products by category", () => {
    const result = filterAndSortProducts(products, {
      category: "fruits",
    });

    expect(result).toHaveLength(2);
    expect(result.every((item) => item.category === "fruits")).toBe(true);
  });

  it("combines search and category filters", () => {
    const result = filterAndSortProducts(products, {
      searchTerm: "e",
      category: "meat",
    });

    expect(result).toHaveLength(2);
    expect(result.every((item) => item.category === "meat")).toBe(true);
  });

  it("returns an empty array when nothing matches", () => {
    const result = filterAndSortProducts(products, {
      searchTerm: "chocolate",
    });

    expect(result).toEqual([]);
  });

  it("sorts prices from low to high", () => {
    const result = filterAndSortProducts(products, {
      sortBy: "price-asc",
    });

    expect(result.map((item) => item.price)).toEqual([1, 2, 10, 15]);
  });

  it("sorts prices from high to low", () => {
    const result = filterAndSortProducts(products, {
      sortBy: "price-desc",
    });

    expect(result.map((item) => item.price)).toEqual([15, 10, 2, 1]);
  });

  it("sorts product names alphabetically", () => {
    const result = filterAndSortProducts(products, {
      sortBy: "name-asc",
    });

    expect(result.map((item) => item.title)).toEqual([
      "Apple",
      "Banana",
      "Beef Steak",
      "Chicken Meat",
    ]);
  });

  it("does not modify the original product array", () => {
    const original = [...products];

    filterAndSortProducts(products, {
      sortBy: "price-desc",
    });

    expect(products).toEqual(original);
  });

  it("returns an empty array for invalid product input", () => {
    expect(filterAndSortProducts(null)).toEqual([]);
  });
});