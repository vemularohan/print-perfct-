import {
  CATALOG_CATEGORIES,
  type CatalogCategory,
} from "@/data/catalog";

export type SiteRoutePath =
  | "/"
  | "/products"
  | "/category/$slug"
  | "/products/$slug"
  | "/cart"
  | "/design-services"
  | "/logomaker";

export type Category = CatalogCategory & {
  route: "/category/$slug";
  blurb: string;
};

export const CATEGORIES: Category[] = CATALOG_CATEGORIES.map((category) => ({
  ...category,
  route: "/category/$slug",
  blurb: category.description,
}));

export const HOMEPAGE_CATEGORIES = CATEGORIES.map((category) => ({
  name: category.shortName,
  route: `/category/${category.slug}`,
  image: category.image,
  blurb: category.description,
  emoji: "",
}));

export const TSHIRT_PRODUCT_SLUGS = [
  "custom-tshirts",
  "sports-jerseys",
] as const;

export const NAV_TABS = CATEGORIES.map((category) => ({
  label: category.name,
  slug: category.slug,
}));
