import {
  CATALOG,
  getCatalogProduct,
  getCatalogProductsByCategory,
  getRelatedCatalogProducts,
  type CatalogProduct,
} from "@/data/catalog";

export type Product = CatalogProduct;
export const PRODUCTS = CATALOG;
export const getProduct = getCatalogProduct;
export const getProductsByCategory = getCatalogProductsByCategory;
export const getRelated = getRelatedCatalogProducts;
