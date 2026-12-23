import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  Minus,
  MessageCircle,
  Plus,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { QuoteCartDrawer } from "@/components/quote-cart-drawer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CATALOG,
  CATALOG_CATEGORIES,
  formatINR,
  getCatalogCategory,
  getCatalogProductsByCategory,
  getProductPrice,
  getRelatedCatalogProducts,
  searchCatalog,
  type CatalogProduct,
} from "@/data/catalog";
import { SITE_CONFIG } from "@/data/siteConfig";
import { addCartLine } from "@/lib/cart";
import { getResponsiveImageProps } from "@/lib/images";
import { whatsappUrl } from "@/data/site";

type ProductsPageProps = {
  query?: string;
};

export function ProductsPage({ query = "" }: ProductsPageProps) {
  const term = query.trim();
  const results = term ? searchCatalog(term) : CATALOG;

  return (
    <div>
      <header className="border-b border-border bg-muted/40 py-10 md:py-14">
        <div className="container-page">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
            Suriyan Prints catalogue
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            {term ? `Search results for “${term}”` : "Browse all products"}
          </h1>
          <p className="mt-3 max-w-2xl leading-6 text-muted-foreground">
            Explore custom printed products and services. Choose an item to see
            available options and add it to your quote list.
          </p>
          <form action="/products" role="search" className="mt-5 flex max-w-xl">
            <label htmlFor="catalog-page-search" className="sr-only">
              Search products
            </label>
            <input
              id="catalog-page-search"
              name="q"
              type="search"
              defaultValue={term}
              placeholder="Search products..."
              className="min-h-11 min-w-0 flex-1 rounded-l-lg border border-input bg-background px-4 py-2 text-sm"
            />
            <button
              type="submit"
              className="min-h-11 rounded-r-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Search
            </button>
          </form>
        </div>
      </header>

      <div className="container-page py-8 md:py-12">
        {term ? (
          results.length ? (
            <section aria-label="Search results">
              <p className="mb-5 text-sm text-muted-foreground">
                {results.length} {results.length === 1 ? "result" : "results"}
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {results.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            </section>
          ) : (
            <div className="rounded-xl border border-border bg-card p-8 text-center">
              <h2 className="text-lg font-bold">No matching products found</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Try another search or ask about a custom requirement.
              </p>
              <a
                href={whatsappUrl(`Hi Suriyan Prints, I'm looking for: ${term}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
              >
                Ask on WhatsApp <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          )
        ) : (
          <div className="space-y-12">
            {CATALOG_CATEGORIES.map((category) => {
              const products = getCatalogProductsByCategory(category.slug);
              return (
                <section key={category.slug} id={category.slug} className="scroll-mt-32">
                  <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h2 className="text-2xl font-black tracking-tight">
                        {category.name}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                    <a
                      href={`/category/${category.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                    >
                      View category <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                    {products.map((product) => (
                      <ProductCard key={product.slug} product={product} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function CategoryPage({ categorySlug }: { categorySlug: string }) {
  const [selectedSubCategory, setSelectedSubCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState<"low-to-high" | "high-to-low">(
    "low-to-high",
  );
  useEffect(() => {
    setSelectedSubCategory("All");
  }, [categorySlug]);
  const category = getCatalogCategory(categorySlug);
  if (!category) return <NotFound title="Category not found" />;
  const products = getCatalogProductsByCategory(category.slug);
  const subCategories = [...new Set(products.map((product) => product.subCategory))];
  const filteredProducts = products
    .filter(
      (product) =>
        selectedSubCategory === "All" ||
        product.subCategory === selectedSubCategory,
    )
    .sort((a, b) => {
      if (!a.price) return b.price ? 1 : 0;
      if (!b.price) return -1;
      const aPrice = a.price.amount;
      const bPrice = b.price.amount;
      return sortOrder === "low-to-high" ? aPrice - bPrice : bPrice - aPrice;
    });

  return (
    <div>
      <div className="container-page py-5 text-sm text-muted-foreground">
        <a href="/" className="hover:text-primary">Home</a>
        <ChevronRight className="mx-1 inline h-3.5 w-3.5" aria-hidden="true" />
        <a href="/products" className="hover:text-primary">Products</a>
        <ChevronRight className="mx-1 inline h-3.5 w-3.5" aria-hidden="true" />
        <span aria-current="page" className="text-foreground">{category.name}</span>
      </div>
      <header className="border-y border-border bg-muted/40 py-9 md:py-12">
        <div className="container-page">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
            Product category
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            {category.name}
          </h1>
          <p className="mt-3 max-w-2xl leading-6 text-muted-foreground">
            {category.description}
          </p>
        </div>
      </header>
      <section className="container-page py-8 md:py-12" aria-label={`${category.name} products`}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
          </p>
          <label className="flex items-center gap-2 text-sm font-semibold">
            Sort by price
            <select
              value={sortOrder}
              onChange={(event) => {
                if (
                  event.target.value === "low-to-high" ||
                  event.target.value === "high-to-low"
                ) {
                  setSortOrder(event.target.value);
                }
              }}
              className="min-h-10 rounded-lg border border-input bg-background px-3"
            >
              <option value="low-to-high">Low to high</option>
              <option value="high-to-low">High to low</option>
            </select>
          </label>
        </div>
        <Tabs value={selectedSubCategory} onValueChange={setSelectedSubCategory} className="mb-6">
          <div className="no-scrollbar overflow-x-auto">
            <TabsList aria-label="Filter by subcategory">
              {["All", ...subCategories].map((subCategory) => {
                const count = subCategory === "All"
                  ? products.length
                  : products.filter((product) => product.subCategory === subCategory).length;
                return (
                  <TabsTrigger key={subCategory} value={subCategory}>
                    {subCategory} ({count})
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>
          <TabsContent value={selectedSubCategory} className="mt-5">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}

export function ProductPage({ product }: { product: CatalogProduct }) {
  const category = getCatalogCategory(product.categorySlug);
  const related = getRelatedCatalogProducts(product.slug);
  const productStructuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    image: new URL(product.image, "https://www.suriyanprints.com").toString(),
    category: category?.name,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.brandName,
    },
    offers: product.price
      ? {
          "@type": "Offer",
          priceCurrency: "INR",
          price: product.price.amount,
          url: `https://www.suriyanprints.com/products/${product.slug}`,
          description: `Price for ${product.price.quantity} ${product.price.quantity === 1 ? "piece" : "pieces"}.`,
        }
      : undefined,
  };
  const [quantityText, setQuantityText] = useState(String(product.minQty));
  const [materialType, setMaterialType] = useState(product.options.materialTypes[0] ?? "");
  const [printMethod, setPrintMethod] = useState(product.options.printMethods[0] ?? "");
  const [customisation, setCustomisation] = useState("");
  const [artworkName, setArtworkName] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [activeDetailsTab, setActiveDetailsTab] = useState("overview");

  useEffect(() => {
    setQuantityText(String(product.minQty));
    setMaterialType(product.options.materialTypes[0] ?? "");
    setPrintMethod(product.options.printMethods[0] ?? "");
    setCustomisation("");
    setArtworkName("");
    setActiveDetailsTab("overview");
  }, [product]);

  const quantity = Number(quantityText);
  const quantityValid =
    Number.isSafeInteger(quantity) &&
    quantity >= product.minQty &&
    (quantity - product.minQty) % product.quantityStep === 0;
  const quantityError = !Number.isSafeInteger(quantity) || quantity <= 0
    ? "Enter a whole number greater than zero."
    : quantity < product.minQty
      ? `Enter at least ${product.minQty} ${product.minQty === 1 ? "piece" : "pieces"}.`
      : !quantityValid
        ? `Enter a quantity in increments of ${product.quantityStep}.`
        : "";
  const pricing = quantityValid ? getProductPrice(product, quantity) : null;
  const packagePricing = product.price
    ? getProductPrice(product, product.price.quantity)
    : null;

  const adjustQuantity = (change: number) => {
    const current = Number(quantityText);
    const base = Number.isSafeInteger(current) ? current : product.minQty;
    setQuantityText(
      String(Math.max(product.minQty, base + change * product.quantityStep)),
    );
  };

  const addToQuote = () => {
    if (quantityError) return;
    addCartLine({
      slug: product.slug,
      qty: quantity,
      materialType,
      printMethod,
      artworkName: artworkName || undefined,
      customisation: customisation.trim() || undefined,
    });
    setCartOpen(true);
  };

  const enquiryMessage = [
    `Hi Suriyan Prints, I'm interested in ${product.name}.`,
    `Quantity: ${quantityValid ? `${quantity} pcs` : quantityText}`,
    product.price
      ? `Our price: ${formatINR(product.price.amount)} per ${product.price.quantity} ${product.price.quantity === 1 ? "piece" : "pieces"}`
      : "Price: Please provide a quote",
    pricing ? `Estimated total: ${formatINR(pricing.amount)}` : "",
    materialType ? `Material/type: ${materialType}` : "",
    printMethod ? `Print method: ${printMethod}` : "",
    artworkName ? `Artwork filename: ${artworkName} (I will share the file in WhatsApp)` : "",
    customisation.trim() ? `Requirements: ${customisation.trim()}` : "",
    "Please confirm available options, GST, and delivery details.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(productStructuredData)}
      </script>
      <div>
      <div className="container-page py-5 text-sm text-muted-foreground">
        <a href="/" className="hover:text-primary">Home</a>
        <ChevronRight className="mx-1 inline h-3.5 w-3.5" aria-hidden="true" />
        <a href="/products" className="hover:text-primary">Products</a>
        {category ? (
          <>
            <ChevronRight className="mx-1 inline h-3.5 w-3.5" aria-hidden="true" />
            <a href={`/category/${category.slug}`} className="hover:text-primary">
              {category.name}
            </a>
          </>
        ) : null}
        <ChevronRight className="mx-1 inline h-3.5 w-3.5" aria-hidden="true" />
        <span aria-current="page" className="text-foreground">{product.name}</span>
      </div>

      <section className="container-page grid gap-8 pb-12 md:pb-16 lg:grid-cols-2 lg:gap-12">
        <div className="h-fit overflow-hidden rounded-xl border border-border bg-brand-product-image">
          <img
            {...getResponsiveImageProps(product.image)}
            alt={product.name}
            className="aspect-square w-full object-cover"
            loading="eager"
            decoding="async"
            sizes="(max-width: 1024px) 100vw, 50vw"
            width="900"
            height="900"
          />
          {product.isPlaceholderImage ? (
            <p className="px-4 py-2 text-sm text-muted-foreground">
              Product photography is being prepared; ask us about this item.
            </p>
          ) : null}
        </div>

        <div>
          {category ? (
            <a href={`/category/${category.slug}`} className="text-sm font-semibold text-primary hover:underline">
              {category.name}
            </a>
          ) : null}
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 leading-7 text-muted-foreground">
            {product.shortDescription}
          </p>
          {product.price && packagePricing ? (
            <div className="mt-5 rounded-xl border border-brand-border bg-brand-tint p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-brand-muted">
                Our price
              </p>
              <p className="mt-1 text-2xl font-black text-brand-text">
                {formatINR(product.price.amount)}
                <span className="ml-1 text-sm font-semibold text-brand-muted">
                  / {product.price.quantity} {product.price.quantity === 1 ? "pc" : "pcs"}
                </span>
              </p>
              <p className="mt-2 inline-flex rounded-md bg-brand-primary px-3 py-1.5 text-sm font-extrabold text-brand-primary-foreground">
                BUY {product.price.quantity} @ {formatINR(product.price.amount)}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                <span className="text-brand-muted">Market Price</span>
                <del className="font-semibold text-brand-muted">
                  {formatINR(product.price.marketPrice)}
                </del>
                <span className="rounded-full bg-brand-accent px-2.5 py-1 text-xs font-extrabold text-brand-accent-foreground">
                  {packagePricing.discountPercent}% OFF
                </span>
              </div>
              <p className="mt-1 text-sm font-bold text-brand-text">
                You save {formatINR(packagePricing.savings)} per pack
              </p>
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-brand-border bg-[#F7F7F7] p-4">
              <p className="font-bold text-brand-text">Custom quote</p>
              <p className="mt-1 text-sm text-brand-muted">
                Ask us to confirm available options, pricing, and delivery.
              </p>
            </div>
          )}

          <div className="mt-6 space-y-5 rounded-xl border border-border bg-card p-5 sm:p-6">
            <label className="block text-sm font-semibold">
              Quantity (pieces)
              <div className="mt-1.5 flex min-h-11 items-center rounded-lg border border-input bg-background">
                <button
                  type="button"
                  onClick={() => adjustQuantity(-1)}
                  disabled={quantity <= product.minQty}
                  aria-label={`Decrease ${product.name} quantity`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-l-lg hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  type="number"
                  min={product.minQty}
                  step={product.quantityStep}
                  inputMode="numeric"
                  value={quantityText}
                  onChange={(event) => setQuantityText(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent px-2 py-2 text-center font-normal outline-none"
                  aria-describedby={
                    quantityError
                      ? "quantity-guidance quantity-error"
                      : "quantity-guidance"
                  }
                />
                <button
                  type="button"
                  onClick={() => adjustQuantity(1)}
                  aria-label={`Increase ${product.name} quantity`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-r-lg hover:bg-muted"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </label>
            <p id="quantity-guidance" className="text-xs leading-5 text-muted-foreground">
              {product.price
                ? `Pricing is per ${product.price.quantity} ${product.price.quantity === 1 ? "piece" : "pieces"}; adjust quantity in increments of ${product.quantityStep}.`
                : "Enter the quantity you need. The team will confirm production availability and pricing."}
            </p>
            {quantityError ? (
              <p id="quantity-error" role="alert" className="text-sm font-medium text-destructive">
                {quantityError}
              </p>
            ) : null}
            {product.price ? (
              <div aria-live="polite" className="rounded-lg bg-[#F7F7F7] p-3 text-sm">
                <span className="text-muted-foreground">Estimated total: </span>
                <strong>
                  {pricing ? formatINR(pricing.amount) : "Enter a valid quantity"}
                </strong>
                <p className="mt-1 text-xs text-muted-foreground">
                  Market-price comparison for this quantity:{" "}
                  {pricing ? formatINR(pricing.marketPrice) : "—"}
                </p>
              </div>
            ) : null}

            {product.options.materialTypes.length ? (
              <label className="block text-sm font-semibold">
                Product type / material
                <select
                  value={materialType}
                  onChange={(event) => setMaterialType(event.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 font-normal"
                >
                  {product.options.materialTypes.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
            ) : null}
            {product.options.printMethods.length ? (
              <label className="block text-sm font-semibold">
                Print method
                <select
                  value={printMethod}
                  onChange={(event) => setPrintMethod(event.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 font-normal"
                >
                  {product.options.printMethods.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </label>
            ) : null}
            <label className="block text-sm font-semibold">
              Artwork file (optional)
              <input
                type="file"
                accept=".png,.jpg,.jpeg,.webp,.pdf,.svg"
                onChange={(event) => setArtworkName(event.target.files?.[0]?.name ?? "")}
                className="mt-1.5 block min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1 file:text-sm file:font-semibold"
              />
              <span className="mt-1 block text-xs font-normal leading-5 text-muted-foreground">
                The filename is saved with your enquiry. Share the actual file separately in WhatsApp.
              </span>
            </label>
            <label className="block text-sm font-semibold">
              Customisation details
              <textarea
                rows={4}
                value={customisation}
                onChange={(event) => setCustomisation(event.target.value)}
                placeholder="Share colours, sizes, placement, or other requirements."
                className="mt-1.5 w-full resize-y rounded-lg border border-input bg-background px-3 py-2 font-normal"
              />
            </label>
            <button
              type="button"
              disabled={Boolean(quantityError)}
              onClick={addToQuote}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-5 py-3 font-semibold text-brand-primary-foreground hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              Add to Cart
            </button>
            <a
              href={whatsappUrl(enquiryMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-border px-5 py-3 text-center font-semibold hover:bg-muted"
            >
              <MessageCircle className="h-4 w-4 text-primary" />
              Order / Bulk Quote on WhatsApp
            </a>
            <a href={SITE_CONFIG.designToolPath} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-brand-primary px-4 py-2.5 text-sm font-semibold hover:bg-brand-tint">
              <ArrowRight className="h-4 w-4 text-primary" />
              Customize in Design Tool
            </a>
          </div>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            {SITE_CONFIG.serviceArea}. GST, availability, and delivery details are confirmed in the quote; no order is placed here.
          </p>
        </div>
      </section>

      <section className="container-page pb-10 md:pb-14" aria-label="Product details">
        <Tabs value={activeDetailsTab} onValueChange={setActiveDetailsTab}>
          <div className="no-scrollbar overflow-x-auto">
            <TabsList aria-label="Product details">
              <TabsTrigger value="overview">Overview &amp; Specs</TabsTrigger>
              <TabsTrigger value="customization">Print &amp; Customization Options</TabsTrigger>
              <TabsTrigger value="delivery">Bulk Pricing &amp; Delivery</TabsTrigger>
              <TabsTrigger value="artwork">Artwork Guidelines</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="overview" className="mt-5 rounded-xl border border-brand-border p-5">
            <h2 className="font-bold">Overview &amp; specifications</h2>
            <p className="mt-2 text-sm leading-6 text-brand-muted">{product.shortDescription}</p>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="font-semibold">Category</dt><dd className="text-brand-muted">{category?.name ?? "Custom printing"}</dd></div>
              <div><dt className="font-semibold">Starting package</dt><dd className="text-brand-muted">{product.price ? `${product.price.quantity} ${product.price.quantity === 1 ? "piece" : "pieces"}` : "Confirmed in quote"}</dd></div>
            </dl>
          </TabsContent>
          <TabsContent value="customization" className="mt-5 rounded-xl border border-brand-border p-5">
            <h2 className="font-bold">Print &amp; customization options</h2>
            <p className="mt-2 text-sm leading-6 text-brand-muted">
              {product.options.printMethods.length
                ? `Available print methods: ${product.options.printMethods.join(", ")}.`
                : "Print methods and available customizations are confirmed in your quote."}
              {product.options.materialTypes.length
                ? ` Product types: ${product.options.materialTypes.join(", ")}.`
                : ""}
            </p>
          </TabsContent>
          <TabsContent value="delivery" className="mt-5 rounded-xl border border-brand-border p-5">
            <h2 className="font-bold">Bulk pricing &amp; delivery</h2>
            <p className="mt-2 text-sm leading-6 text-brand-muted">
              {product.price
                ? `The displayed price is for ${product.price.quantity} ${product.price.quantity === 1 ? "piece" : "pieces"}. Quantity must use increments of ${product.quantityStep}. Ask for a quote for larger orders or delivery details.`
                : "Pricing, minimum quantities, and production availability are confirmed in your quote."}
              {" "}{SITE_CONFIG.serviceArea}. GST and delivery details are confirmed before an order is placed.
            </p>
          </TabsContent>
          <TabsContent value="artwork" className="mt-5 rounded-xl border border-brand-border p-5">
            <h2 className="font-bold">Artwork guidelines</h2>
            <p className="mt-2 text-sm leading-6 text-brand-muted">
              Share your artwork or design brief with the team in WhatsApp after requesting a quote. The optional file field records only the filename; it does not upload or store the artwork.
            </p>
          </TabsContent>
        </Tabs>
      </section>

      {related.length ? (
        <section className="border-t border-border bg-muted/40 py-10 md:py-14">
          <div className="container-page">
            <h2 className="mb-5 text-2xl font-black">Related products</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {related.slice(0, 4).map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <QuoteCartDrawer open={cartOpen} onOpenChange={setCartOpen} />
      </div>
    </>
  );
}

export function NotFound({ title }: { title: string }) {
  return (
    <div className="container-page py-24 text-center">
      <h1 className="text-3xl font-black">{title}</h1>
      <p className="mt-2 text-muted-foreground">
        The requested catalog item may have changed.
      </p>
      <a href="/products" className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
        Browse products <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}
