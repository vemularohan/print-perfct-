import { beforeEach, describe, expect, it } from "vitest";
import { getCartLinePricing, loadCart } from "@/lib/cart";

describe("quote cart", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns an empty list for malformed or non-array storage", () => {
    localStorage.setItem("suriyanprints_cart", "{");
    expect(loadCart()).toEqual([]);

    localStorage.setItem(
      "suriyanprints_cart",
      JSON.stringify({ slug: "custom-tshirts", qty: 1 }),
    );
    expect(loadCart()).toEqual([]);
  });

  it("keeps valid lines and filters unknown products and invalid quantities", () => {
    const validLine = {
      slug: "custom-tshirts",
      qty: 2,
      embroidery: true,
      customisation: "Navy logo",
    };
    localStorage.setItem(
      "suriyanprints_cart",
      JSON.stringify([
        validLine,
        { slug: "standard-visiting-cards", qty: 150 },
        { slug: "water-bottles", qty: 1.5 },
        { slug: "unknown-product", qty: 1 },
      ]),
    );

    expect(loadCart()).toEqual([validLine]);
  });

  it("keeps supported artwork and print configuration and removes obsolete fields", () => {
    const savedLine = {
      slug: "custom-tshirts",
      qty: 75,
      printMethod: "Embroidery",
      artworkName: "team-logo.svg",
      quantityTier: "50-100",
    };
    localStorage.setItem("suriyanprints_cart", JSON.stringify([savedLine]));

    expect(loadCart()).toEqual([
      {
        slug: "custom-tshirts",
        qty: 75,
        printMethod: "Embroidery",
        artworkName: "team-logo.svg",
      },
    ]);
  });

  it("migrates saved polo enquiries to the current catalog item", () => {
    localStorage.setItem(
      "suriyanprints_cart",
      JSON.stringify([
        { slug: "polo-tshirts", qty: 25, embroidery: true },
        {
          slug: "custom-tshirts",
          qty: 3,
          materialType: "Polo T-Shirts",
          printMethod: "Embroidery",
        },
      ]),
    );

    expect(loadCart()).toEqual([
      { slug: "custom-polo-tshirts", qty: 25, embroidery: true },
      {
        slug: "custom-polo-tshirts",
        qty: 3,
        printMethod: "Embroidery",
      },
    ]);
  });

  it("calculates known line totals and leaves quote-only items unpriced", () => {
    expect(
      getCartLinePricing({ slug: "standard-visiting-cards", qty: 200 }),
    ).toMatchObject({ amount: 320, marketPrice: 400 });
    expect(
      getCartLinePricing({ slug: "pvc-id-cards-lanyards", qty: 50 }),
    ).toBeNull();
  });
});
