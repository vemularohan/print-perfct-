import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { Category } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { FadeIn } from "@/components/ui/fade-in";
import { whatsappUrl } from "@/data/site";

export function CategoryPage({ category }: { category: Category }) {
  const products = getProductsByCategory(category.slug);
  const location = useLocation();
  const [active, setActive] = useState("View All");

  useEffect(() => {
    const sub = new URLSearchParams(location.search).get("sub");
    setActive(sub && category.subCategories.includes(sub) ? sub : "View All");
  }, [location.search, category.subCategories]);

  const filtered =
    active === "View All"
      ? products
      : products.filter((product) => product.subCategory === active);

  return (
    <div>
      <section className="border-b border-border bg-muted/50">
        <div className="container-page py-10">
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page" className="text-foreground">
              {category.name}
            </span>
          </nav>
          <h1 className="mb-3 text-3xl font-black md:text-4xl">{category.name}</h1>
          <p className="max-w-3xl text-muted-foreground">{category.blurb}</p>
        </div>
      </section>

      <div className="container-page border-b border-border py-4">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {["View All", ...category.subCategories].map((subCategory) => (
            <button
              key={subCategory}
              type="button"
              onClick={() => setActive(subCategory)}
              aria-pressed={active === subCategory}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                active === subCategory
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
              }`}
            >
              {subCategory}
            </button>
          ))}
        </div>
      </div>

      <section className="container-page py-10 md:py-14">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3 border-b border-border/50 pb-4">
          <h2 className="text-xl font-bold tracking-tight">
            {active}
            <span className="ml-2 font-normal text-muted-foreground">
              ({filtered.length})
            </span>
          </h2>
          <Link
            to="/"
            hash="quote"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Request a quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {filtered.length ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {filtered.map((product, index) => (
              <FadeIn key={product.slug} delay={index * 0.02}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card py-16 text-center">
            <p className="font-semibold">No products in this category yet.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Contact us to ask about a custom requirement.
            </p>
            <a
              href={whatsappUrl(`Hi Suriyan Prints, I'm looking for ${category.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block font-semibold text-primary hover:underline"
            >
              Ask on WhatsApp
            </a>
          </div>
        )}
      </section>

      <section className="border-t border-border bg-muted/50">
        <div className="container-page py-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold">Need a custom option?</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Share your product, quantity, and customisation requirements.
              Pricing and available options are confirmed in your quote.
            </p>
            <Link
              to="/"
              hash="quote"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
