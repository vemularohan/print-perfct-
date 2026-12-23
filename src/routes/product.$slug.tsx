import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ChevronRight, MessageCircle, Minus, Plus } from "lucide-react";
import { getProduct, getRelated, type Product } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { CATEGORIES } from "@/data/categories";
import { addCartLine, supportsEmbroidery } from "@/lib/cart";
import { whatsappUrl } from "@/data/site";
import { getResponsiveImageProps } from "@/lib/images";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    if (!product) {
      return {
        meta: [{ title: "Product | Suriyan Prints" }],
      };
    }
    const canonical = `https://www.suriyanprints.com/product/${product.slug}`;
    return {
      links: [{ rel: "canonical", href: canonical }],
      meta: [
        { title: `${product.name} | Suriyan Prints` },
        {
          name: "description",
          content: `${product.name} from Suriyan Prints in Hyderabad. Ask about customisation and request a quote.`,
        },
        { property: "og:title", content: `${product.name} | Suriyan Prints` },
        {
          property: "og:description",
          content: `Ask Suriyan Prints about customisation options for ${product.name} and request a quote.`,
        },
        { property: "og:url", content: canonical },
        { property: "og:image", content: `https://www.suriyanprints.com${getResponsiveImageProps(`/images/${product.slug}.png`).src}` },
      ],
    };
  },
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="container-page py-24 text-center">
      <h1>Product not found</h1>
      <Link to="/explore" className="mt-4 inline-block text-primary">
        Browse products
      </Link>
    </div>
  ),
});

function ProductDetail() {
  const { product } = Route.useLoaderData() as { product: Product };
  const category = CATEGORIES.find((item) => item.slug === product.categorySlug);
  const related = getRelated(product.slug);
  const [quantity, setQuantity] = useState(1);
  const [customisation, setCustomisation] = useState("");
  const [embroidery, setEmbroidery] = useState(false);
  const navigate = useNavigate();
  const embroideryAvailable = supportsEmbroidery(product);
  const enquiry = [
    `Hi Suriyan Prints, I'm interested in ${product.name}.`,
    `Quantity: ${quantity}`,
    customisation.trim() ? `Customisation: ${customisation.trim()}` : "",
    embroidery ? "Please include embroidery in the quote." : "",
  ]
    .filter(Boolean)
    .join("\n");

  const addToQuoteList = () => {
    addCartLine({
      slug: product.slug,
      qty: quantity,
      embroidery: embroideryAvailable && embroidery,
      customisation: customisation.trim(),
    });
    navigate({ to: "/cart" });
  };

  return (
    <div>
      <div className="container-page pt-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          {category ? (
            <>
              <Link to={category.route} className="hover:text-primary">
                {category.name}
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
            </>
          ) : null}
          <span aria-current="page" className="text-foreground">
            {product.name}
          </span>
        </nav>
      </div>

      <div className="container-page grid gap-10 py-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-2xl border border-border bg-muted">
          <img
            {...getResponsiveImageProps(`/images/${product.slug}.png`)}
            alt={product.name}
            className="aspect-square w-full object-cover"
            loading="eager"
            decoding="async"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col justify-center">
          {category ? (
            <p className="mb-3 text-sm font-semibold text-primary">{category.name}</p>
          ) : null}
          <h1 className="text-3xl font-black tracking-tight md:text-4xl">{product.name}</h1>
          <p className="mt-5 leading-7 text-muted-foreground">
            Explore customisation options for this product and share your
            requirements with Suriyan Prints.
          </p>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Pricing and available customisation depend on your requirements.
            Share the quantity and design details to request a quote.
          </p>

          <div className="mt-7 space-y-5 rounded-2xl border border-border bg-card p-5 md:p-6">
            <label className="block text-sm font-semibold">
              Quantity
              <span className="mt-2 flex w-fit items-center rounded-lg border border-input">
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  className="p-3 hover:bg-muted"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={quantity}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    if (Number.isSafeInteger(value) && value >= 1) setQuantity(value);
                  }}
                  className="w-16 border-x border-input bg-transparent py-2 text-center"
                  aria-label="Quantity"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((current) => current + 1)}
                  className="p-3 hover:bg-muted"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </span>
            </label>

            {embroideryAvailable ? (
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border p-4">
                <input
                  type="checkbox"
                  checked={embroidery}
                  onChange={(event) => setEmbroidery(event.target.checked)}
                  className="mt-1 h-4 w-4 accent-[var(--primary)]"
                />
                <span>
                  <span className="block text-sm font-semibold">Ask about embroidery</span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    We will confirm availability and pricing with your quote.
                  </span>
                </span>
              </label>
            ) : null}

            <label className="block text-sm font-semibold">
              Customisation details
              <textarea
                rows={4}
                value={customisation}
                onChange={(event) => setCustomisation(event.target.value)}
                placeholder="Share design, colour, size, or placement requirements."
                className="mt-2 w-full resize-y rounded-lg border border-input bg-background px-3 py-3 font-normal"
              />
            </label>

            <button
              type="button"
              onClick={addToQuoteList}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Add to quote list <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={whatsappUrl(enquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 font-bold transition-colors hover:bg-muted"
            >
              <MessageCircle className="h-4 w-4 text-primary" />
              Ask about this product on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="container-page border-t border-border py-12">
          <h2 className="mb-6 text-2xl font-bold">Related products</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.slice(0, 4).map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
