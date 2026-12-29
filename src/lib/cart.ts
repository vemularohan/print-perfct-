import { getProduct } from "@/data/products";
import { getProductPrice, type CatalogProduct } from "@/data/catalog";

const CART_KEY = "suriyanprints_cart";

export type CartLine = {
  slug: string;
  qty: number;
  materialType?: string;
  printMethod?: string;
  artworkName?: string;
  embroidery?: boolean;
  customisation?: string;
};

function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) return false;

  const line = value as Record<string, unknown>;
  const product = typeof line.slug === "string" ? getProduct(line.slug) : undefined;
  return (
    product !== undefined &&
    typeof line.slug === "string" &&
    typeof line.qty === "number" &&
    Number.isSafeInteger(line.qty) &&
    line.qty >= product.minQty &&
    (line.qty - product.minQty) % product.quantityStep === 0 &&
    (line.materialType === undefined ||
      (typeof line.materialType === "string" &&
        product.options.materialTypes.includes(line.materialType))) &&
    (line.printMethod === undefined ||
      (typeof line.printMethod === "string" &&
        product.options.printMethods.includes(line.printMethod))) &&
    (line.artworkName === undefined ||
      (typeof line.artworkName === "string" && line.artworkName.length <= 255)) &&
    (line.embroidery === undefined || typeof line.embroidery === "boolean") &&
    (line.customisation === undefined ||
      (typeof line.customisation === "string" && line.customisation.length <= 1_000))
  );
}

function normalizeStoredLine(value: unknown): CartLine | undefined {
  if (typeof value !== "object" || value === null) return undefined;
  const migrated = { ...(value as Record<string, unknown>) };
  const legacyMaterialType =
    typeof migrated.materialType === "string" ? migrated.materialType : "";
  delete migrated.quantityTier;

  if (
    migrated.slug === "polo-tshirts" ||
    (migrated.slug === "custom-tshirts" && legacyMaterialType === "Polo T-Shirts")
  ) {
    migrated.slug = "custom-polo-tshirts";
    delete migrated.materialType;
  }

  const product =
    typeof migrated.slug === "string" ? getProduct(migrated.slug) : undefined;
  if (!product) return undefined;
  if (
    typeof migrated.materialType === "string" &&
    !product.options.materialTypes.includes(migrated.materialType)
  ) {
    delete migrated.materialType;
  }
  if (
    typeof migrated.printMethod === "string" &&
    !product.options.printMethods.includes(migrated.printMethod)
  ) {
    delete migrated.printMethod;
  }
  return isCartLine(migrated) ? migrated : undefined;
}

export function supportsEmbroidery(product: CatalogProduct) {
  return product.printMethods.includes("Embroidery");
}

export function getCartLinePricing(line: CartLine) {
  const product = getProduct(line.slug);
  return product ? getProductPrice(product, line.qty) : null;
}

export function loadCart(): CartLine[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(stored)
      ? stored.flatMap((line) => {
          const normalized = normalizeStoredLine(line);
          return normalized ? [normalized] : [];
        })
      : [];
  } catch {
    return [];
  }
}

export function saveCart(lines: CartLine[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event("suriyan-cart-change"));
}

export function addCartLine(line: CartLine) {
  return addCartLines([line]);
}

export function addCartLines(incoming: readonly CartLine[]) {
  let next = loadCart();
  for (const line of incoming) {
    const existing = next.find((item) =>
      item.slug === line.slug
      && item.materialType === line.materialType
      && item.printMethod === line.printMethod
      && item.artworkName === line.artworkName
      && Boolean(item.embroidery) === Boolean(line.embroidery)
      && item.customisation === line.customisation
    );
    next = existing
      ? next.map((item) => (item === existing ? { ...item, qty: item.qty + line.qty } : item))
      : [...next, line];
  }
  saveCart(next);
  return next;
}

export function getCartTotals(lines: readonly CartLine[]) {
  let subtotal = 0;
  let marketTotal = 0;
  let itemCount = 0;
  let quoteOnlyCount = 0;
  for (const line of lines) {
    itemCount += line.qty;
    const pricing = getCartLinePricing(line);
    if (pricing) {
      subtotal += pricing.amount;
      marketTotal += pricing.marketPrice;
    } else {
      quoteOnlyCount += 1;
    }
  }
  return {
    subtotal,
    marketTotal,
    savings: Math.max(0, marketTotal - subtotal),
    itemCount,
    quoteOnlyCount,
  };
}

