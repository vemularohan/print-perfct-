import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  Eye,
  Image as ImageIcon,
  Minus,
  MessageCircle,
  Plus,
  Sparkles,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import {
  MockupGraphic,
  type MockupKind,
} from "@/components/logo-preview-studio";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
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
import {
  LOGO_PRESETS,
  LOGO_SWATCHES,
  REWARD_TIERS,
  SITE_CONFIG,
  type LogoPresetId,
  type SwatchId,
} from "@/data/siteConfig";
import { addCartLines, getCartTotals, loadCart } from "@/lib/cart";
import { fireConfettiBurst, getHighestTierIndex } from "@/lib/celebrate";
import { whatsappUrl } from "@/data/site";
import { cn } from "@/lib/utils";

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

function resolveMockupKind(product: CatalogProduct): MockupKind {
  if (product.slug.includes("polo")) return "polo";
  if (product.categorySlug === "clothing-caps-bags") return "tshirt";
  if (product.slug.includes("bottle") || product.slug.includes("tumbler")) return "bottle";
  if (product.categorySlug === "drinkware") return "mug";
  if (product.categorySlug === "visiting-cards") return "card";
  return "diary";
}

function getQuickQtyPills(product: CatalogProduct): number[] {
  const step = product.quantityStep;
  if (step === 100) return [100, 200, 500, 1000];
  if (step === 1000) return [1000, 2000, 5000];
  if (step > 1) return [step, step * 2, step * 5, step * 10];
  return [1, 10, 25, 50, 100];
}

export function ProductPage({ product }: { product: CatalogProduct }) {
  const category = getCatalogCategory(product.categorySlug);
  const related = getRelatedCatalogProducts(product.slug);
  const mockupKind = resolveMockupKind(product);
  const qtyPills = getQuickQtyPills(product);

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

  const [viewMode, setViewMode] = useState<"photo" | "preview">("photo");
  const [swatchId, setSwatchId] = useState<SwatchId>("navy");
  const [presetId, setPresetId] = useState<LogoPresetId>("tech-startup");
  const [uploadedLogoUrl, setUploadedLogoUrl] = useState<string | null>(null);
  const [quantityText, setQuantityText] = useState(String(product.minQty));
  const [materialType, setMaterialType] = useState(product.options.materialTypes[0] ?? "");
  const [printMethod, setPrintMethod] = useState(product.options.printMethods[0] ?? "");
  const [customisation, setCustomisation] = useState("");
  const [artworkName, setArtworkName] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [activeDetailsTab, setActiveDetailsTab] = useState("specs");

  useEffect(() => {
    setViewMode("photo");
    setUploadedLogoUrl(null);
    setQuantityText(String(product.minQty));
    setMaterialType(product.options.materialTypes[0] ?? "");
    setPrintMethod(product.options.printMethods[0] ?? "");
    setCustomisation("");
    setArtworkName("");
    setActiveDetailsTab("specs");
  }, [product]);

  const swatch = LOGO_SWATCHES.find((item) => item.id === swatchId) ?? LOGO_SWATCHES[2];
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

  const handleArtworkFile = (file?: File | null) => {
    if (!file) return;
    setArtworkName(file.name);
    if (/^image\/(png|jpeg|jpg|svg\+xml|webp)$/i.test(file.type)) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setUploadedLogoUrl(reader.result);
          setViewMode("preview");
          toast.success(`Live preview updated with "${file.name}"!`);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const adjustQuantity = (change: number) => {
    const current = Number(quantityText);
    const base = Number.isSafeInteger(current) ? current : product.minQty;
    setQuantityText(
      String(Math.max(product.minQty, base + change * product.quantityStep)),
    );
  };

  const addToQuote = () => {
    if (quantityError) return;
    const prevSubtotal = getCartTotals(loadCart()).subtotal;
    const prevTier = getHighestTierIndex(prevSubtotal);

    const next = addCartLines([
      {
        slug: product.slug,
        qty: quantity,
        materialType,
        printMethod,
        artworkName: artworkName || undefined,
        customisation:
          customisation.trim() ||
          (viewMode === "preview" ? `Color: ${swatch.label}` : undefined),
      },
    ]);

    const nextSubtotal = getCartTotals(next).subtotal;
    const nextTier = getHighestTierIndex(nextSubtotal);

    if (nextTier > prevTier && nextTier >= 0) {
      fireConfettiBurst();
      toast.success(`Added & unlocked ${REWARD_TIERS[nextTier].label}!`);
    } else {
      toast.success(`${product.name} (${quantity} pcs) added to cart!`);
    }
    setCartOpen(true);
  };

  const enquiryMessage = [
    `Hi Suriyan Prints, I'm interested in ${product.name}.`,
    `Quantity: ${quantityValid ? `${quantity} pcs` : quantityText}`,
    pricing ? `Estimated total: ${formatINR(pricing.amount)}` : "Price: Please quote",
    pricing ? `You Save: ${formatINR(pricing.savings)} vs Market Rates` : "",
    materialType ? `Material/type: ${materialType}` : "",
    printMethod ? `Print method: ${printMethod}` : "",
    viewMode === "preview" ? `Preferred color: ${swatch.label}` : "",
    artworkName ? `Artwork file: ${artworkName}` : "",
    customisation.trim() ? `Notes: ${customisation.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(productStructuredData)}
      </script>
      <div className="bg-white">
        <div className="container-page py-4 text-xs font-medium text-brand-muted sm:text-sm">
          <a href="/" className="hover:text-brand-primary">Home</a>
          <ChevronRight className="mx-1 inline h-3.5 w-3.5" aria-hidden="true" />
          <a href="/products" className="hover:text-brand-primary">Products</a>
          {category ? (
            <>
              <ChevronRight className="mx-1 inline h-3.5 w-3.5" aria-hidden="true" />
              <a href={`/category/${category.slug}`} className="hover:text-brand-primary">
                {category.name}
              </a>
            </>
          ) : null}
          <ChevronRight className="mx-1 inline h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="font-bold text-brand-text">{product.name}</span>
        </div>

        <section className="container-page grid gap-6 pb-10 lg:grid-cols-2 lg:gap-10">
          {/* LEFT: Showcase with Studio Photo + Interactive Live Logo Preview */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setViewMode("photo")}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-bold transition-colors",
                  viewMode === "photo"
                    ? "border-brand-secondary bg-brand-secondary text-white"
                    : "border-brand-border bg-white text-brand-text hover:bg-brand-tint",
                )}
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Studio Photo
              </button>
              <button
                type="button"
                onClick={() => setViewMode("preview")}
                className={cn(
                  "inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-bold transition-colors",
                  viewMode === "preview"
                    ? "border-brand-primary bg-brand-primary text-white"
                    : "border-brand-border bg-white text-brand-text hover:bg-brand-tint",
                )}
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Live Logo Preview
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-brand-border bg-[#F7F7F7] shadow-card">
              {viewMode === "photo" ? (
                <ProductImage
                  slug={product.slug}
                  name={product.name}
                  aspectClassName="aspect-square"
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <MockupGraphic
                  kind={mockupKind}
                  colorHex={swatch.hex}
                  uploadedUrl={uploadedLogoUrl}
                  presetId={presetId}
                  className="aspect-square"
                />
              )}
              {packagePricing ? (
                <span className="absolute left-3 top-3 rounded-full bg-brand-accent px-3 py-1 text-xs font-extrabold text-brand-accent-foreground shadow-sm">
                  Save ~{packagePricing.discountPercent}%
                </span>
              ) : null}
            </div>

            {/* Interactive Swatches & Presets */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-border bg-[#F6F7F9] p-3">
              <div className="flex items-center gap-1.5">
                <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                  Finish:
                </span>
                {LOGO_SWATCHES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Preview ${item.label}`}
                    onClick={() => {
                      setSwatchId(item.id);
                      setViewMode("preview");
                    }}
                    style={{ backgroundColor: item.hex, borderColor: item.border }}
                    className={cn(
                      "h-6 w-6 rounded-full border-2 transition-transform hover:scale-110",
                      viewMode === "preview" && swatchId === item.id
                        ? "ring-2 ring-brand-primary ring-offset-2"
                        : "",
                    )}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-1">
                {LOGO_PRESETS.slice(0, 3).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setUploadedLogoUrl(null);
                      setPresetId(preset.id);
                      setViewMode("preview");
                    }}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[10px] font-bold transition-colors",
                      viewMode === "preview" && !uploadedLogoUrl && presetId === preset.id
                        ? "border-brand-primary bg-brand-primary text-white"
                        : "border-brand-border bg-white text-brand-text hover:border-brand-primary",
                    )}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Bold Pricing, Quantity Pills, Dropzone & CTAs */}
          <div className="space-y-4">
            <div>
              {category ? (
                <a href={`/category/${category.slug}`} className="text-xs font-bold uppercase tracking-wider text-brand-primary hover:underline">
                  {category.name}
                </a>
              ) : null}
              <h1 className="mt-1 font-heading text-2xl font-black tracking-tight text-brand-text sm:text-3xl">
                {product.name}
              </h1>
            </div>

            {product.price && packagePricing ? (
              <div className="rounded-xl border border-brand-border bg-brand-tint p-4">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="font-heading text-3xl font-black text-brand-primary">
                    {formatINR(product.price.amount)}
                  </span>
                  <del className="text-base font-semibold text-brand-muted">
                    {formatINR(product.price.marketPrice)}
                  </del>
                  <span className="rounded-full bg-brand-accent px-2.5 py-0.5 text-xs font-extrabold text-brand-accent-foreground">
                    You Save {formatINR(packagePricing.savings)}
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold text-brand-muted">
                  Pack rate for {product.price.quantity} {product.price.quantity === 1 ? "piece" : "pieces"} • GST billing available
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-brand-border bg-[#F6F7F9] p-4">
                <p className="font-bold text-brand-text">Bulk Custom Quote</p>
                <p className="text-xs text-brand-muted">Confirm options &amp; volume pricing on WhatsApp.</p>
              </div>
            )}

            <div className="space-y-4 rounded-2xl border border-brand-border bg-white p-4 shadow-card sm:p-5">
              {/* Visual Quantity Pills */}
              <div>
                <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-brand-muted">
                  Select Quantity
                </p>
                <div className="flex flex-wrap gap-2">
                  {qtyPills.map((pillQty) => {
                    const active = quantityValid && quantity === pillQty;
                    return (
                      <button
                        key={pillQty}
                        type="button"
                        onClick={() => setQuantityText(String(pillQty))}
                        className={cn(
                          "h-9 rounded-lg border px-3.5 text-xs font-extrabold transition-colors",
                          active
                            ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                            : "border-brand-border bg-white text-brand-text hover:border-brand-primary hover:bg-brand-tint",
                        )}
                      >
                        {pillQty} pcs
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2.5 flex h-10 items-center rounded-lg border border-input bg-white">
                  <button
                    type="button"
                    onClick={() => adjustQuantity(-1)}
                    disabled={quantity <= product.minQty}
                    aria-label={`Decrease ${product.name} quantity`}
                    className="flex h-10 w-10 items-center justify-center rounded-l-lg hover:bg-brand-tint disabled:opacity-40"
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
                    aria-label="Custom quantity"
                    className="min-w-0 flex-1 bg-transparent px-2 text-center text-sm font-bold outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => adjustQuantity(1)}
                    aria-label={`Increase ${product.name} quantity`}
                    className="flex h-10 w-10 items-center justify-center rounded-r-lg hover:bg-brand-tint"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                {quantityError ? (
                  <p role="alert" className="mt-1 text-xs font-semibold text-destructive">
                    {quantityError}
                  </p>
                ) : null}
              </div>

              {pricing ? (
                <div className="flex items-center justify-between rounded-xl bg-[#F6F7F9] px-3.5 py-2.5 text-sm">
                  <span className="font-semibold text-brand-muted">Estimated Total</span>
                  <div className="text-right">
                    <span className="font-heading text-xl font-black text-brand-secondary">
                      {formatINR(pricing.amount)}
                    </span>
                    <span className="ml-2 text-xs font-bold text-[#0D7A3E]">
                      Save {formatINR(pricing.savings)}
                    </span>
                  </div>
                </div>
              ) : null}

              {product.options.materialTypes.length || product.options.printMethods.length ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {product.options.materialTypes.length ? (
                    <label className="text-xs font-bold text-brand-text">
                      Material / Type
                      <select
                        value={materialType}
                        onChange={(event) => setMaterialType(event.target.value)}
                        className="mt-1 h-10 w-full rounded-lg border border-input bg-white px-3 text-xs font-medium"
                      >
                        {product.options.materialTypes.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </label>
                  ) : null}
                  {product.options.printMethods.length ? (
                    <label className="text-xs font-bold text-brand-text">
                      Print Method
                      <select
                        value={printMethod}
                        onChange={(event) => setPrintMethod(event.target.value)}
                        className="mt-1 h-10 w-full rounded-lg border border-input bg-white px-3 text-xs font-medium"
                      >
                        {product.options.printMethods.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    </label>
                  ) : null}
                </div>
              ) : null}

              {/* Artwork Upload Dropzone */}
              <label className="flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-brand-border bg-brand-tint/60 px-4 py-3 text-center transition-colors hover:border-brand-primary">
                <Upload className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                <span className="text-xs font-bold text-brand-text">
                  {artworkName ? `Selected: ${artworkName}` : "Drop Logo / Artwork (PNG, SVG, JPG, PDF)"}
                </span>
                <span className="text-[10px] text-brand-muted">
                  Auto-previews image logos live on the left
                </span>
                <input
                  type="file"
                  accept=".png,.jpg,.jpeg,.webp,.pdf,.svg"
                  onChange={(event) => handleArtworkFile(event.target.files?.[0])}
                  className="hidden"
                />
              </label>

              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  disabled={Boolean(quantityError)}
                  onClick={addToQuote}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-brand-primary-dark disabled:opacity-50"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add to Cart
                </button>
                <a
                  href={whatsappUrl(enquiryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#0D7A3E] px-4 text-sm font-extrabold text-white transition-colors hover:bg-[#096030]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Order on WhatsApp
                </a>
              </div>

              <a
                href="/kit-builder"
                className="flex items-center justify-center gap-1.5 text-xs font-bold text-brand-secondary hover:text-brand-primary hover:underline"
              >
                <Sparkles className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                Bundle in Kit Builder for extra perks →
              </a>
            </div>
          </div>
        </section>

        {/* Below the fold: Compact Tabs (Specs | Print Options | Delivery & GST) */}
        <section className="container-page pb-10" aria-label="Product details">
          <Tabs value={activeDetailsTab} onValueChange={setActiveDetailsTab}>
            <div className="no-scrollbar overflow-x-auto">
              <TabsList aria-label="Product details">
                <TabsTrigger value="specs">Specs</TabsTrigger>
                <TabsTrigger value="print">Print Options</TabsTrigger>
                <TabsTrigger value="delivery">Delivery &amp; GST</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="specs" className="mt-4 rounded-xl border border-brand-border bg-white p-4">
              <dl className="grid gap-3 text-sm sm:grid-cols-3">
                <div><dt className="text-xs font-bold uppercase text-brand-muted">Category</dt><dd className="mt-0.5 font-bold text-brand-text">{category?.name ?? "Custom Printing"}</dd></div>
                <div><dt className="text-xs font-bold uppercase text-brand-muted">Starting Pack</dt><dd className="mt-0.5 font-bold text-brand-text">{product.price ? `${product.price.quantity} ${product.price.quantity === 1 ? "piece" : "pieces"}` : "Quote Basis"}</dd></div>
                <div><dt className="text-xs font-bold uppercase text-brand-muted">Order Scale</dt><dd className="mt-0.5 font-bold text-brand-text">1 unit to 5,000+ bulk</dd></div>
              </dl>
            </TabsContent>
            <TabsContent value="print" className="mt-4 rounded-xl border border-brand-border bg-white p-4">
              <div className="flex flex-wrap gap-2">
                {product.options.printMethods.map((method) => (
                  <span key={method} className="rounded-full border border-brand-border bg-brand-tint px-3 py-1 text-xs font-bold text-brand-primary">
                    {method}
                  </span>
                ))}
                {product.options.materialTypes.map((mat) => (
                  <span key={mat} className="rounded-full border border-brand-border bg-[#F6F7F9] px-3 py-1 text-xs font-bold text-brand-secondary">
                    {mat}
                  </span>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="delivery" className="mt-4 rounded-xl border border-brand-border bg-white p-4">
              <ul className="grid gap-2 text-xs font-semibold text-brand-text sm:grid-cols-3 sm:text-sm">
                <li>✓ Fast Hyderabad dispatch</li>
                <li>✓ Pan-India courier shipping</li>
                <li>✓ GSTIN: {SITE_CONFIG.gstin}</li>
              </ul>
            </TabsContent>
          </Tabs>
        </section>

        {related.length ? (
          <section className="border-t border-brand-border bg-[#F6F7F9]/60 py-10">
            <div className="container-page">
              <h2 className="mb-4 font-heading text-xl font-black sm:text-2xl">Related Products</h2>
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
