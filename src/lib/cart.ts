import type { Product } from "@/data/products";

const CART_KEY = "suriyanprints_cart";

export type CartLine = {
  slug: string;
  qty: number;
  embroidery?: boolean;
  customisation?: string;
};
export function supportsEmbroidery(product: Product) {
  return product.slug === "custom-tshirts" || product.slug === "polo-tshirts" || product.categorySlug === "sports-jerseys";
}

export function loadCart(): CartLine[] {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]") as CartLine[]; } catch { return []; }
}

export function saveCart(lines: CartLine[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event("suriyan-cart-change"));
}

export function addCartLine(line: CartLine) {
  const lines = loadCart();
  const existing = lines.find((item) =>
    item.slug === line.slug
    && Boolean(item.embroidery) === Boolean(line.embroidery)
    && item.customisation === line.customisation
  );
  const next = existing ? lines.map((item) => item === existing ? { ...item, qty: item.qty + line.qty } : item) : [...lines, line];
  saveCart(next);
  return next;
}

