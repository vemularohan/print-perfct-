import { describe, expect, it } from "vitest";
import {
  CATALOG,
  CATALOG_CATEGORIES,
  PRICED_PRODUCTS,
  QUOTE_ONLY_PRODUCTS,
  formatINR,
  getCatalogProduct,
  getProductPrice,
  searchCatalog,
} from "@/data/catalog";
import { categoryImages, getCategoryImage, getProductImage } from "@/data/productImages";

describe("catalog", () => {
  it("contains the eight categories, 52 priced products, and quote-only offerings", () => {
    expect(CATALOG_CATEGORIES.map((category) => category.slug)).toEqual([
      "visiting-cards",
      "stationery-diaries",
      "clothing-caps-bags",
      "drinkware",
      "corporate-gifts-pens",
      "signs-banners-marketing",
      "labels-stickers",
      "stamps-ink",
    ]);
    expect(PRICED_PRODUCTS).toHaveLength(52);
    expect(QUOTE_ONLY_PRODUCTS).toHaveLength(10);
    expect(CATALOG).toHaveLength(62);
    expect(new Set(CATALOG.map((product) => product.slug)).size).toBe(62);
    expect(
      CATALOG.every((product) =>
        CATALOG_CATEGORIES.some((category) => category.slug === product.categorySlug),
      ),
    ).toBe(true);
    expect(
      PRICED_PRODUCTS.every(
        (product) =>
          product.minQty === product.price.quantity &&
          product.quantityStep === product.price.quantity &&
          product.price.marketPrice > product.price.amount,
      ),
    ).toBe(true);
    expect(QUOTE_ONLY_PRODUCTS.every((product) => product.price === null)).toBe(true);
  });

  it("maps every product and category to its own descriptive image source", () => {
    const productSources = CATALOG.map((product) => getProductImage(product.slug));
    const categorySources = CATALOG_CATEGORIES.map((category) =>
      getCategoryImage(category.slug),
    );

    expect(productSources.every((image) => image?.url && image.alt.trim())).toBe(true);
    expect(new Set(productSources.map((image) => image?.url)).size).toBe(CATALOG.length);
    expect(
      CATALOG.every((product, index) => product.image === productSources[index]?.url),
    ).toBe(true);
    expect(categorySources.every((image) => image?.url && image.alt.trim())).toBe(true);
    expect(new Set(categorySources.map((image) => image?.url)).size).toBe(
      CATALOG_CATEGORIES.length,
    );
    expect(Object.keys(categoryImages)).toHaveLength(CATALOG_CATEGORIES.length);
  });

  it("calculates pack pricing, savings, and discounts without accepting partial packs", () => {
    const cards = getCatalogProduct("standard-visiting-cards");
    expect(cards).toBeDefined();
    expect(getProductPrice(cards!, 200)).toEqual({
      packages: 2,
      amount: 320,
      marketPrice: 400,
      savings: 80,
      discountPercent: 20,
    });
    expect(getProductPrice(cards!, 150)).toBeNull();
    expect(formatINR(160)).toBe("₹160");
  });

  it("searches products by product name and supported synonyms", () => {
    expect(searchCatalog("business cards").map((product) => product.slug)).toContain(
      "standard-visiting-cards",
    );
    expect(searchCatalog("laser engraving").map((product) => product.slug)).toContain(
      "wood-carving-laser-engraving",
    );
  });
});
