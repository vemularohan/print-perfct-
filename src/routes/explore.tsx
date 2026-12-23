import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { PRODUCTS } from "@/data/products";
import { whatsappUrl } from "@/data/site";
import { getResponsiveImageProps } from "@/lib/images";

export const Route = createFileRoute("/explore")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.suriyanprints.com/explore" }],
    meta: [
      { title: "Browse Custom Printing Products | Suriyan Prints" },
      {
        name: "description",
        content:
          "Browse custom apparel, corporate gifts, drinkware, and printing products from Suriyan Prints in Hyderabad.",
      },
    ],
  }),
  component: ExplorePage,
});

const categories = [
  {
    name: "Custom T-Shirts & Apparel",
    description: "T-shirts, polo shirts, jerseys, caps, and bags.",
    image: "/images/custom-tshirts.png",
    to: "/clothing-bags",
  },
  {
    name: "Corporate Gifts",
    description: "Branded gift sets and merchandise for teams and clients.",
    image: "/images/photo-albums.png",
    to: "/photo-gifts",
  },
  {
    name: "Custom Drinkware",
    description: "Bottles, mugs, and other drinkware options.",
    image: "/images/water-bottles.png",
    to: "/drinkware",
  },
  {
    name: "Business Stationery",
    description: "Printed stationery, notebooks, folders, and diaries.",
    image: "/images/diaries.png",
    to: "/stationery",
  },
  {
    name: "Badges & Lanyards",
    description: "Branded items for events and identification.",
    image: "/images/bumper-stickers.png",
    to: "/labels-stickers",
  },
  {
    name: "Custom Pens",
    description: "Browse pens and pen sets for custom orders.",
    image: "/images/metal-pens.png",
    to: "/pens",
  },
] as const;

function ExplorePage() {
  const { q } = Route.useSearch();
  const [query, setQuery] = useState(q);
  const normalizedQuery = q.trim().toLocaleLowerCase();
  const results = normalizedQuery
    ? PRODUCTS.filter((product) =>
        `${product.name} ${product.subCategory} ${product.categorySlug}`
          .toLocaleLowerCase()
          .includes(normalizedQuery),
      )
    : [];

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const search = query.trim();
    window.location.assign(search ? `/explore?q=${encodeURIComponent(search)}` : "/explore");
  };

  return (
    <div className="min-h-screen bg-background">
      <section className="border-b border-border bg-muted/50 py-12 md:py-16">
        <div className="container-page text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Suriyan Prints catalogue
          </p>
          <h1 className="text-3xl font-black tracking-tight md:text-5xl">
            Browse products
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Explore custom apparel, corporate gifts, drinkware, and business
            printing. Request a quote for pricing and customisation.
          </p>
          <form
            role="search"
            onSubmit={submitSearch}
            className="mx-auto mt-7 flex max-w-xl overflow-hidden rounded-xl border border-border bg-card text-left focus-within:ring-2 focus-within:ring-primary/20"
          >
            <label htmlFor="catalog-search" className="sr-only">
              Search products
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products..."
              className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary/90"
            >
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>
        </div>
      </section>

      {normalizedQuery ? (
        <section className="container-page py-12 md:py-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold">Search results</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {results.length} {results.length === 1 ? "product" : "products"} for “{q}”
              </p>
            </div>
            <Link to="/explore" className="text-sm font-semibold text-primary hover:underline">
              Clear search
            </Link>
          </div>
          {results.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {results.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-8 text-center">
              <p className="font-semibold">No matching products found.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try another search or ask us about a custom requirement.
              </p>
              <a
                href={whatsappUrl(`Hi Suriyan Prints, I'm looking for: ${q}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
              >
                Ask on WhatsApp <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </section>
      ) : (
        <section className="container-page py-12 md:py-20">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.to}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    {...getResponsiveImageProps(category.image)}
                    alt={category.name}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <div>
                    <h2 className="font-bold group-hover:text-primary">{category.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
