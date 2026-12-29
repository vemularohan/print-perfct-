import { lazy, Suspense } from "react";
import { createRoute, notFound } from "@tanstack/react-router";
import {
  getCatalogCategory,
  getCatalogProduct,
} from "@/data/catalog";
import { Route as RootRoute } from "@/routes/__root";

const canonicalOrigin = "https://www.suriyanprints.com";
const ProductsPage = lazy(() =>
  import("@/components/catalog-pages").then((module) => ({
    default: module.ProductsPage,
  })),
);
const CategoryPage = lazy(() =>
  import("@/components/catalog-pages").then((module) => ({
    default: module.CategoryPage,
  })),
);
const ProductPage = lazy(() =>
  import("@/components/catalog-pages").then((module) => ({
    default: module.ProductPage,
  })),
);
const KitBuilder = lazy(() =>
  import("@/components/kit-builder").then((module) => ({
    default: module.KitBuilder,
  })),
);

function CatalogLoading() {
  return (
    <div className="container-page py-16" aria-busy="true">
      <div className="h-8 w-2/3 animate-pulse rounded bg-muted" />
      <div className="mt-4 h-4 w-full animate-pulse rounded bg-muted" />
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="aspect-[4/5] animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    </div>
  );
}

function CatalogNotFound({ title }: { title: string }) {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-3xl font-black">{title}</h1>
      <p className="mt-2 text-muted-foreground">
        The requested catalog item may have changed.
      </p>
      <a href="/products" className="mt-5 inline-flex font-semibold text-primary hover:underline">
        Browse products
      </a>
    </div>
  );
}

export const ProductsRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/products",
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  head: () => ({
    links: [{ rel: "canonical", href: `${canonicalOrigin}/products` }],
    meta: [
      { title: "Browse Custom Printing Products | Suriyan Prints" },
      {
        name: "description",
        content:
          "Browse custom apparel, corporate gifts, drinkware, bags, stationery and printing services from Suriyan Prints in Hyderabad.",
      },
    ],
  }),
  component: ProductsRouteComponent,
});

function ProductsRouteComponent() {
  const { q } = ProductsRoute.useSearch();
  return (
    <Suspense fallback={<CatalogLoading />}>
      <ProductsPage query={q} />
    </Suspense>
  );
}

export const CategoryRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/category/$slug",
  loader: ({ params }) => {
    const category = getCatalogCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    const category = loaderData?.category;
    if (!category) return { meta: [{ title: "Category | Suriyan Prints" }] };
    const canonical = `${canonicalOrigin}/category/${category.slug}`;
    const image = new URL(category.image, canonicalOrigin).toString();
    return {
      links: [{ rel: "canonical", href: canonical }],
      meta: [
        { title: `${category.name} | Suriyan Prints` },
        { name: "description", content: `${category.description} Request a quote from Suriyan Prints in Hyderabad.` },
        { property: "og:title", content: `${category.name} | Suriyan Prints` },
        { property: "og:description", content: category.description },
        { property: "og:url", content: canonical },
        { property: "og:image", content: image },
      ],
    };
  },
  component: CategoryRouteComponent,
  notFoundComponent: () => <CatalogNotFound title="Category not found" />,
});

function CategoryRouteComponent() {
  const { category } = CategoryRoute.useLoaderData();
  return (
    <Suspense fallback={<CatalogLoading />}>
      <CategoryPage categorySlug={category.slug} />
    </Suspense>
  );
}

export const CatalogProductRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/products/$slug",
  loader: ({ params }) => {
    const product = getCatalogProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    if (!product) return { meta: [{ title: "Product | Suriyan Prints" }] };
    const canonical = `${canonicalOrigin}/products/${product.slug}`;
    const image = new URL(product.image, canonicalOrigin).toString();
    return {
      links: [{ rel: "canonical", href: canonical }],
      meta: [
        { title: `${product.name} | Suriyan Prints` },
        {
          name: "description",
          content: `${product.shortDescription} Request a quote from Suriyan Prints in Hyderabad.`,
        },
        { property: "og:title", content: `${product.name} | Suriyan Prints` },
        { property: "og:description", content: product.shortDescription },
        { property: "og:url", content: canonical },
        { property: "og:type", content: "product" },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: image },
      ],
    };
  },
  component: CatalogProductRouteComponent,
  notFoundComponent: () => <CatalogNotFound title="Product not found" />,
});

function CatalogProductRouteComponent() {
  const { product } = CatalogProductRoute.useLoaderData();
  return (
    <Suspense fallback={<CatalogLoading />}>
      <ProductPage product={product} />
    </Suspense>
  );
}

export const KitBuilderRoute = createRoute({
  getParentRoute: () => RootRoute,
  path: "/kit-builder",
  validateSearch: (search: Record<string, unknown>) => ({
    mission: typeof search.mission === "string" ? search.mission : "",
  }),
  head: () => ({
    links: [{ rel: "canonical", href: `${canonicalOrigin}/kit-builder` }],
    meta: [
      { title: "Build Your Custom Kit | Suriyan Prints" },
      {
        name: "description",
        content:
          "Build employee welcome kits, college fest packs, startup launch kits & event bundles with live factory pricing and reward tiers.",
      },
    ],
  }),
  component: KitBuilderRouteComponent,
});

function KitBuilderRouteComponent() {
  const { mission } = KitBuilderRoute.useSearch();
  return (
    <Suspense fallback={<CatalogLoading />}>
      <KitBuilder initialMission={mission} />
    </Suspense>
  );
}

// TanStack route definitions are exports, not React components; keep the mixed module HMR warning scoped here.
// eslint-disable-next-line react-refresh/only-export-components
export const catalogRoutes = [
  ProductsRoute,
  CategoryRoute,
  CatalogProductRoute,
  KitBuilderRoute,
] as const;
