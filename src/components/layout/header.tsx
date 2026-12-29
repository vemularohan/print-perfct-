import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  MessageCircle,
  Palette,
  Phone,
  Search,
  ShoppingBag,
} from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import {
  CATALOG_CATEGORIES,
  formatINR,
  getCatalogProductsByCategory,
  getProductPrice,
  searchCatalog,
  type CatalogCategory,
  type CatalogProduct,
} from "@/data/catalog";
import { SITE_CONTACT, whatsappUrl } from "@/data/site";
import { SITE_CONFIG } from "@/data/siteConfig";
import { loadCart } from "@/lib/cart";
import { getResponsiveImageProps } from "@/lib/images";
import { ProductImage } from "@/components/product-image";
import { QuoteCartDrawer } from "@/components/quote-cart-drawer";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import logoUrl from "../../../assets/suriyanprintslogo-optimized.jpg";

const NAV_ORDER_AND_LABELS: readonly { slug: CatalogCategory["slug"]; label: string }[] = [
  { slug: "visiting-cards", label: "Visiting Cards" },
  { slug: "clothing-caps-bags", label: "Apparel & Bags" },
  { slug: "drinkware", label: "Drinkware" },
  { slug: "stationery-diaries", label: "Stationery" },
  { slug: "corporate-gifts-pens", label: "Gifts & Pens" },
  { slug: "signs-banners-marketing", label: "Signs & Banners" },
  { slug: "labels-stickers", label: "Stickers" },
  { slug: "stamps-ink", label: "Stamps" },
];

const ORDERED_CATEGORIES = NAV_ORDER_AND_LABELS.map((entry) => {
  const category = CATALOG_CATEGORIES.find((item) => item.slug === entry.slug)!;
  return { ...category, navLabel: entry.label };
});

const POPULAR_SEARCHES = [
  "Visiting Cards",
  "Custom T-Shirts",
  "Polo T-Shirts",
  "Coffee Mugs",
  "Self Inking Stamps",
  "Die Cut Stickers",
  "Backpacks",
  "Metal Pens",
];

const FEATURED_BY_CATEGORY: Record<string, string> = {
  "visiting-cards": "spot-uv-visiting-cards",
  "clothing-caps-bags": "custom-polo-tshirts",
  drinkware: "custom-water-bottles",
  "stationery-diaries": "custom-branded-diaries",
  "corporate-gifts-pens": "premium-pen-gift-sets",
  "signs-banners-marketing": "retractable-roll-up-banners",
  "labels-stickers": "die-cut-stickers",
  "stamps-ink": "self-inking-stamps",
};

function compactPrice(product: CatalogProduct) {
  if (!product.price) return "Quote";
  if (product.price.quantity > 1) {
    return `${formatINR(product.price.amount)}/${product.price.quantity}`;
  }
  return formatINR(product.price.amount);
}

type ProductSearchProps = {
  mobile?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChoose: () => void;
};

function ProductSearch({
  mobile = false,
  open,
  onOpenChange,
  onChoose,
}: ProductSearchProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputId = mobile ? "mobile-product-search" : "product-search";
  const listId = `${inputId}-suggestions`;
  const term = query.trim();
  const matchingCategories = term
    ? ORDERED_CATEGORIES.filter((category) =>
        `${category.name} ${category.navLabel} ${category.description}`
          .toLocaleLowerCase()
          .includes(term.toLocaleLowerCase()),
      ).slice(0, 3)
    : [];
  const matchingProducts = term ? searchCatalog(term).slice(0, 6) : [];
  const optionCount = matchingCategories.length + matchingProducts.length;

  useEffect(() => setActiveIndex(-1), [query]);

  const navigateOption = (index: number) => {
    if (index < 0 || index >= optionCount) return;
    if (index < matchingCategories.length) {
      onChoose();
      window.location.assign(`/category/${matchingCategories[index].slug}`);
      return;
    }
    const product = matchingProducts[index - matchingCategories.length];
    if (product) {
      onChoose();
      window.location.assign(`/products/${product.slug}`);
    }
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (activeIndex >= 0) {
      navigateOption(activeIndex);
      return;
    }
    if (term) {
      onChoose();
      window.location.assign(`/products?q=${encodeURIComponent(term)}`);
    }
  };

  return (
    <form onSubmit={submit} role="search" className="relative w-full">
      <label htmlFor={inputId} className="sr-only">
        Search products
      </label>
      <div className="flex overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F6F7F9] transition-colors focus-within:border-brand-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-primary/15">
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            onOpenChange(true);
          }}
          onFocus={() => onOpenChange(true)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" && optionCount) {
              event.preventDefault();
              onOpenChange(true);
              setActiveIndex((index) => (index + 1) % optionCount);
            } else if (event.key === "ArrowUp" && optionCount) {
              event.preventDefault();
              onOpenChange(true);
              setActiveIndex((index) => (index <= 0 ? optionCount - 1 : index - 1));
            } else if (event.key === "Escape") {
              onOpenChange(false);
              setActiveIndex(-1);
            } else if (event.key === "Enter" && activeIndex >= 0) {
              event.preventDefault();
              navigateOption(activeIndex);
            }
          }}
          placeholder="Search visiting cards, t-shirts, mugs..."
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-controls={listId}
          aria-expanded={open}
          aria-activedescendant={activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined}
          className="h-10 min-w-0 flex-1 bg-transparent px-3.5 text-sm text-[#111827] placeholder:text-[#6B7280] outline-none"
        />
        <button
          type="submit"
          className="inline-flex h-10 w-11 shrink-0 items-center justify-center bg-brand-primary text-white transition-colors hover:bg-brand-primary-dark"
          aria-label="Search products"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>
      {open ? (
        <div
          id={listId}
          role="listbox"
          aria-label="Product and category suggestions"
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[420px] overflow-y-auto rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-elevated"
        >
          {!term ? (
            <div>
              <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                Popular searches
              </p>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_SEARCHES.map((search) => (
                  <button
                    key={search}
                    type="button"
                    onClick={() => {
                      setQuery(search);
                      onOpenChange(true);
                    }}
                    className="whitespace-nowrap rounded-full border border-[#E5E7EB] bg-[#F6F7F9] px-3 py-1.5 text-xs font-semibold text-[#111827] transition-colors hover:border-brand-primary hover:bg-brand-tint hover:text-brand-primary"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          ) : optionCount ? (
            <>
              {matchingCategories.length ? (
                <div className="mb-3">
                  <p className="mb-1.5 px-1 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                    Categories
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {matchingCategories.map((category, index) => (
                      <a
                        id={`${listId}-option-${index}`}
                        key={category.slug}
                        role="option"
                        aria-selected={activeIndex === index}
                        href={`/category/${category.slug}`}
                        onClick={onChoose}
                        className={`inline-flex items-center gap-1 rounded-full border border-[#E5E7EB] px-3 py-1 text-xs font-semibold ${activeIndex === index ? "border-brand-primary bg-brand-tint text-brand-primary" : "bg-white text-[#111827] hover:bg-brand-tint"}`}
                      >
                        {category.navLabel}
                        <ChevronRight className="h-3.5 w-3.5 text-[#6B7280]" />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
              {matchingProducts.length ? (
                <div>
                  <p className="mb-1 px-1 text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                    Products
                  </p>
                  <div className="space-y-0.5">
                    {matchingProducts.map((product, index) => {
                      const optionIndex = matchingCategories.length + index;
                      return (
                        <a
                          id={`${listId}-option-${optionIndex}`}
                          key={product.slug}
                          role="option"
                          aria-selected={activeIndex === optionIndex}
                          href={`/products/${product.slug}`}
                          onClick={onChoose}
                          className={`flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors ${activeIndex === optionIndex ? "bg-brand-tint" : "hover:bg-[#F6F7F9]"}`}
                        >
                          <img
                            {...getResponsiveImageProps(product.image)}
                            alt=""
                            width="44"
                            height="44"
                            className="h-11 w-11 shrink-0 rounded-md border border-[#E5E7EB] bg-[#F6F7F9] object-cover"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-bold text-[#111827]">
                              {product.name}
                            </span>
                            <span className="block text-xs text-[#6B7280]">
                              {product.subCategory}
                              {product.price && product.price.quantity > 1
                                ? ` • ${product.price.quantity} pcs`
                                : ""}
                            </span>
                          </span>
                          <span className="shrink-0 text-right">
                            {product.price ? (
                              <>
                                <span className="block text-sm font-extrabold text-brand-primary">
                                  {formatINR(product.price.amount)}
                                </span>
                                <del className="block text-[11px] text-[#6B7280]">
                                  {formatINR(product.price.marketPrice)}
                                </del>
                              </>
                            ) : (
                              <span className="text-xs font-semibold text-[#6B7280]">
                                Quote
                              </span>
                            )}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              ) : null}
              <a
                href={`/products?q=${encodeURIComponent(term)}`}
                onClick={onChoose}
                className="mt-2 flex items-center justify-between border-t border-[#E5E7EB] px-2 pt-2.5 text-xs font-bold text-brand-primary hover:underline"
              >
                See all results for “{term}” <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </>
          ) : (
            <p className="px-2 py-3 text-sm text-[#6B7280]">
              No matches for “{term}”. Try visiting cards, mugs, or t-shirts.
            </p>
          )}
        </div>
      ) : null}
    </form>
  );
}

function MegaMenu({
  category,
  onNavigate,
}: {
  category: CatalogCategory & { navLabel: string };
  onNavigate: () => void;
}) {
  const products = getCatalogProductsByCategory(category.slug);
  const groupedProducts = [...new Set(products.map((product) => product.subCategory))].map(
    (subCategory) => ({
      subCategory,
      products: products.filter((product) => product.subCategory === subCategory),
    }),
  );
  const columns: (typeof groupedProducts)[] = [[], [], []];
  groupedProducts.forEach((group, index) => columns[index % 3].push(group));

  const preferredSlug = FEATURED_BY_CATEGORY[category.slug];
  const featured =
    products.find((product) => product.slug === preferredSlug) ??
    products.find((product) => product.price) ??
    products[0];
  const featuredPricing =
    featured?.price ? getProductPrice(featured, featured.price.quantity) : null;

  return (
    <div className="absolute left-0 right-0 top-full z-50 border-b border-[#E5E7EB] bg-white shadow-elevated animate-in fade-in slide-in-from-top-1 duration-150">
      <div className="container-page grid gap-6 py-5 lg:grid-cols-4">
        <div className="grid grid-cols-3 gap-6 lg:col-span-3">
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="space-y-4">
              {column.map((group) => (
                <section key={group.subCategory}>
                  <h3 className="mb-1.5 border-b border-[#E5E7EB] pb-1 text-[11px] font-extrabold uppercase tracking-wider text-brand-secondary">
                    {group.subCategory}
                  </h3>
                  <ul className="space-y-0.5">
                    {group.products.map((product) => (
                      <li key={product.slug}>
                        <a
                          href={`/products/${product.slug}`}
                          onClick={onNavigate}
                          className="group flex items-center justify-between gap-2 rounded-md px-1.5 py-1.5 text-[13px] transition-colors hover:bg-brand-tint"
                        >
                          <span className="truncate font-medium text-[#111827] group-hover:font-semibold group-hover:text-brand-primary">
                            {product.name}
                          </span>
                          <span className="shrink-0 text-xs font-semibold tabular-nums text-[#6B7280] group-hover:text-brand-primary">
                            {compactPrice(product)}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ))}
          <div className="col-span-3 flex items-center justify-between border-t border-[#E5E7EB] pt-3">
            <a
              href={`/category/${category.slug}`}
              onClick={onNavigate}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary hover:underline"
            >
              Shop All {category.navLabel} ({products.length}) <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappUrl(`Hi Suriyan Prints, I need bulk pricing for ${category.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onNavigate}
              className="text-xs font-bold text-[#0D7A3E] hover:underline"
            >
              Need 50–5,000+ units? WhatsApp Quote →
            </a>
          </div>
        </div>

        {featured ? (
          <aside className="rounded-xl border border-[#E5E7EB] bg-brand-tint p-3">
            <a
              href={`/products/${featured.slug}`}
              onClick={onNavigate}
              className="group block"
            >
              <div className="relative overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F6F7F9]">
                <ProductImage
                  slug={featured.slug}
                  name={featured.name}
                  imageClassName="transition-transform duration-300 group-hover:scale-105"
                  sizes="280px"
                />
                {featuredPricing ? (
                  <span className="absolute left-2 top-2 rounded-full bg-brand-accent px-2 py-0.5 text-[10px] font-extrabold text-brand-accent-foreground shadow-sm">
                    SAVE {featuredPricing.discountPercent}%
                  </span>
                ) : null}
              </div>
              <p className="mt-2.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-primary">
                Best Seller
              </p>
              <h3 className="mt-0.5 truncate text-sm font-bold text-[#111827]">
                {featured.name}
              </h3>
              {featured.price ? (
                <div className="mt-2 flex items-center gap-2">
                  <span className="inline-flex rounded-md bg-brand-primary px-2.5 py-1 text-xs font-extrabold text-white">
                    BUY {featured.price.quantity} @ {formatINR(featured.price.amount)}
                  </span>
                  <del className="text-xs text-[#6B7280]">
                    {formatINR(featured.price.marketPrice)}
                  </del>
                </div>
              ) : null}
              <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-brand-secondary group-hover:text-brand-primary">
                Customize Now <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </aside>
        ) : null}
      </div>
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [cartPulse, setCartPulse] = useState(false);
  const prevCartCount = useRef(0);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileCategory, setMobileCategory] = useState<
    (CatalogCategory & { navLabel: string }) | null
  >(null);
  const headerRef = useRef<HTMLElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();

  const clearTimers = () => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    openTimer.current = null;
    closeTimer.current = null;
  };

  const closeHeaderMenus = () => {
    clearTimers();
    setOpenCategory(null);
    setDesktopSearchOpen(false);
    setMobileSearchOpen(false);
  };

  const scheduleOpen = (slug: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    if (openTimer.current) clearTimeout(openTimer.current);
    openTimer.current = setTimeout(() => {
      setDesktopSearchOpen(false);
      setOpenCategory(slug);
    }, 100);
  };

  const scheduleClose = () => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenCategory(null), 180);
  };

  useEffect(() => {
    const updateCartCount = () => {
      const nextCount = loadCart().reduce((total, line) => total + line.qty, 0);
      if (nextCount > prevCartCount.current) {
        setCartPulse(true);
        window.setTimeout(() => setCartPulse(false), 450);
      }
      prevCartCount.current = nextCount;
      setCartCount(nextCount);
    };
    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    window.addEventListener("suriyan-cart-change", updateCartCount);
    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("suriyan-cart-change", updateCartCount);
    };
  }, []);

  useEffect(() => {
    closeHeaderMenus();
    setMobileOpen(false);
    setMobileCategory(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) {
        closeHeaderMenus();
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeHeaderMenus();
        setMobileOpen(false);
        setMobileCategory(null);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openCartDrawer = () => {
    closeHeaderMenus();
    setMobileOpen(false);
    setMobileCategory(null);
    setCartOpen(true);
  };

  const chooseSuggestion = () => {
    closeHeaderMenus();
    setMobileOpen(false);
    setMobileCategory(null);
    setMobileSearchOpen(false);
  };

  const activeMegaCategory = openCategory
    ? ORDERED_CATEGORIES.find((item) => item.slug === openCategory) ?? null
    : null;

  return (
    <>
      {openCategory ? (
        <button
          type="button"
          aria-label="Close product category menu"
          className="fixed inset-0 z-[39] cursor-default bg-[#031A3E]/25 backdrop-blur-[1px]"
          onClick={closeHeaderMenus}
        />
      ) : null}

      <header
        ref={headerRef}
        className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white shadow-sm"
      >
        {/* Slim Navy Top Bar */}
        <div className="bg-brand-secondary text-white">
          <div className="container-page flex h-7 items-center justify-center text-[11px] font-semibold tracking-wide sm:h-8 sm:text-xs">
            <p className="truncate whitespace-nowrap sm:hidden">
              Save ~20% • Hyderabad &amp; Pan-India • GST Billing
            </p>
            <p className="hidden items-center gap-2 whitespace-nowrap sm:flex">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" aria-hidden="true" />
                Save ~20% vs Market Rates
              </span>
              <span className="text-white/40" aria-hidden="true">•</span>
              <span>Fast Hyderabad &amp; Pan-India Delivery</span>
              <span className="text-white/40" aria-hidden="true">•</span>
              <span>GST Billing</span>
              <span className="text-white/40" aria-hidden="true">•</span>
              <a
                href={`tel:${SITE_CONTACT.phoneTel}`}
                className="inline-flex items-center gap-1 font-bold text-brand-accent hover:underline"
              >
                <Phone className="h-3 w-3" aria-hidden="true" />
                {SITE_CONTACT.phone}
              </a>
            </p>
          </div>
        </div>

        {/* Utility Bar (Compact Row 1 on Mobile: Logo | Cart + Hamburger) */}
        <div className="container-page flex h-14 items-center gap-2.5 sm:h-16 sm:gap-4">
          <a
            href="/"
            className="shrink-0 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
          >
            <img
              src={logoUrl}
              alt="Suriyan Prints — by Surya Enterprises"
              className="h-8 w-auto max-w-[138px] object-contain mix-blend-multiply sm:h-10 sm:max-w-[168px]"
              width="168"
              height="40"
            />
          </a>

          <div className="mx-auto hidden w-full max-w-2xl flex-1 md:block">
            <ProductSearch
              open={desktopSearchOpen}
              onOpenChange={(open) => {
                setDesktopSearchOpen(open);
                if (open) setOpenCategory(null);
              }}
              onChoose={chooseSuggestion}
            />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <a
              href={SITE_CONFIG.designToolPath}
              className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] px-3 text-xs font-bold text-[#111827] transition-colors duration-200 hover:border-brand-primary hover:bg-brand-tint hover:text-brand-primary lg:inline-flex"
            >
              <Palette className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
              Kit Builder
            </a>

            <button
              type="button"
              onClick={openCartDrawer}
              aria-label={`Open cart, ${cartCount} items`}
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-xs font-bold text-[#111827] transition-colors duration-200 hover:border-brand-primary hover:bg-brand-tint sm:h-9 sm:px-3"
            >
              <ShoppingBag className="h-4 w-4 text-brand-secondary" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-extrabold tabular-nums ${cartCount > 0 ? "bg-brand-accent text-brand-accent-foreground" : "bg-[#F6F7F9] text-[#6B7280]"} ${cartPulse ? "animate-cart-bounce" : ""}`}
              >
                {cartCount}
              </span>
            </button>

            <a
              href={whatsappUrl("Hi Suriyan Prints, I need custom printing pricing.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0D7A3E] px-3.5 text-xs font-bold text-white transition-colors duration-200 hover:bg-[#096030] md:inline-flex"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#111827] hover:bg-[#F6F7F9] lg:hidden"
              onClick={() => {
                closeHeaderMenus();
                setMobileCategory(null);
                setMobileOpen(true);
              }}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Mobile Row 2: Full-width Search Bar */}
        <div className="container-page pb-2 md:hidden">
          <ProductSearch
            mobile
            open={mobileSearchOpen}
            onOpenChange={(open) => {
              setMobileSearchOpen(open);
              if (open) setOpenCategory(null);
            }}
            onChoose={chooseSuggestion}
          />
        </div>

        {/* Mobile Row 3: Swipeable Quick-Category Chips */}
        <div className="border-t border-[#E5E7EB] bg-white lg:hidden">
          <nav
            aria-label="Quick product categories"
            className="no-scrollbar flex gap-2 overflow-x-auto px-3 py-2"
          >
            <a
              href="/#all-products"
              className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full bg-brand-primary px-3.5 text-xs font-bold text-white"
            >
              All 52
            </a>
            {ORDERED_CATEGORIES.map((category) => (
              <a
                key={category.slug}
                href={`/category/${category.slug}`}
                className="inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full border border-[#E5E7EB] bg-[#F6F7F9] px-3 text-xs font-bold text-[#111827] transition-colors duration-200 hover:border-brand-primary hover:bg-brand-tint hover:text-brand-primary"
              >
                {category.navLabel === "Apparel & Bags"
                  ? "Apparel"
                  : category.navLabel === "Signs & Banners"
                    ? "Banners"
                    : category.navLabel}
              </a>
            ))}
          </nav>
        </div>

        {/* Single-Row 8-Category Tab Bar */}
        <div className="relative hidden border-t border-[#E5E7EB] bg-white lg:block">
          <nav
            aria-label="Product categories"
            className="container-page flex h-11 items-center justify-between gap-0.5 overflow-hidden"
          >
            {ORDERED_CATEGORIES.map((category) => {
              const isOpen = openCategory === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  aria-controls={`mega-menu-${category.slug}`}
                  onMouseEnter={() => scheduleOpen(category.slug)}
                  onMouseLeave={scheduleClose}
                  onFocus={() => scheduleOpen(category.slug)}
                  onClick={() => {
                    clearTimers();
                    setDesktopSearchOpen(false);
                    setOpenCategory(isOpen ? null : category.slug);
                  }}
                  className={`inline-flex h-full shrink-0 items-center gap-1 whitespace-nowrap border-b-[2.5px] px-2 text-[12.5px] font-semibold transition-colors xl:px-3 xl:text-[13.5px] ${isOpen ? "border-brand-primary text-brand-primary" : "border-transparent text-[#111827] hover:border-brand-primary hover:text-brand-primary"}`}
                >
                  {category.navLabel}
                  <ChevronDown
                    className={`h-3 w-3 shrink-0 transition-transform duration-150 ${isOpen ? "rotate-180 text-brand-primary" : "text-[#6B7280]"}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
            <a
              href="/#all-products"
              className="inline-flex h-full shrink-0 items-center whitespace-nowrap border-b-[2.5px] border-transparent px-2 text-[12.5px] font-bold text-brand-primary transition-colors hover:border-brand-primary xl:px-3 xl:text-[13.5px]"
            >
              All 52
            </a>
          </nav>
        </div>

        {/* Full-Width 4-Column Mega Menu */}
        {activeMegaCategory ? (
          <div
            id={`mega-menu-${activeMegaCategory.slug}`}
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
            }}
            onMouseLeave={scheduleClose}
            onFocus={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                scheduleClose();
              }
            }}
          >
            <MegaMenu category={activeMegaCategory} onNavigate={chooseSuggestion} />
          </div>
        ) : null}

        {/* Mobile Drill-Down Drawer */}
        <Sheet
          open={mobileOpen}
          onOpenChange={(open) => {
            setMobileOpen(open);
            if (!open) setMobileCategory(null);
          }}
        >
          <SheetContent
            side="left"
            id="mobile-navigation"
            className="flex h-full w-full max-w-sm flex-col gap-0 overflow-hidden p-0 lg:hidden"
          >
            <SheetHeader className="flex-row items-center justify-between border-b border-[#E5E7EB] p-4 pr-12 text-left">
              <a href="/" onClick={() => setMobileOpen(false)}>
                <img
                  src={logoUrl}
                  alt="Suriyan Prints"
                  className="h-8 w-auto object-contain mix-blend-multiply"
                  width="136"
                  height="32"
                />
              </a>
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">
                Browse product categories, search products, and contact Suriyan Prints.
              </SheetDescription>
            </SheetHeader>

            <div className="border-b border-[#E5E7EB] p-3">
              <ProductSearch
                mobile
                open={mobileSearchOpen}
                onOpenChange={setMobileSearchOpen}
                onChoose={chooseSuggestion}
              />
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden">
              <nav
                aria-label="Mobile product categories"
                className="absolute inset-0 overflow-y-auto p-3"
                hidden={Boolean(mobileCategory)}
              >
                <a
                  href="/#all-products"
                  onClick={chooseSuggestion}
                  className="mb-2 flex min-h-11 items-center justify-between rounded-lg bg-brand-tint px-3.5 py-2.5 text-sm font-bold text-brand-primary"
                >
                  Browse All 52 Products <ArrowRight className="h-4 w-4" />
                </a>
                {ORDERED_CATEGORIES.map((category) => (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => {
                      setMobileSearchOpen(false);
                      setMobileCategory(category);
                    }}
                    className="flex min-h-12 w-full items-center justify-between border-b border-[#E5E7EB] px-2.5 py-2.5 text-left text-sm font-semibold text-[#111827] hover:bg-[#F6F7F9]"
                  >
                    <span>{category.navLabel}</span>
                    <ChevronRight className="h-4 w-4 text-[#6B7280]" />
                  </button>
                ))}
              </nav>

              {mobileCategory ? (
                <div className="absolute inset-0 flex flex-col overflow-y-auto bg-white p-3 animate-in slide-in-from-right duration-200">
                  <button
                    type="button"
                    onClick={() => setMobileCategory(null)}
                    className="mb-2 inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-left text-sm font-bold text-brand-secondary hover:bg-[#F6F7F9]"
                  >
                    <ChevronLeft className="h-4 w-4" /> All Categories
                  </button>
                  <a
                    href={`/category/${mobileCategory.slug}`}
                    onClick={chooseSuggestion}
                    className="mb-2 flex min-h-11 items-center justify-between rounded-lg bg-brand-tint px-3 py-2 text-sm font-bold text-brand-primary"
                  >
                    View All {mobileCategory.navLabel} <ArrowRight className="h-4 w-4" />
                  </a>
                  <ul className="divide-y divide-[#E5E7EB]">
                    {getCatalogProductsByCategory(mobileCategory.slug).map((product) => (
                      <li key={product.slug}>
                        <a
                          href={`/products/${product.slug}`}
                          onClick={chooseSuggestion}
                          className="flex min-h-11 items-center justify-between gap-2 px-2.5 py-2 text-sm text-[#111827] hover:bg-[#F6F7F9]"
                        >
                          <span className="truncate font-medium">{product.name}</span>
                          <span className="shrink-0 text-xs font-bold text-brand-primary">
                            {compactPrice(product)}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-[#E5E7EB] bg-white p-3">
              <a
                href={SITE_CONFIG.designToolPath}
                onClick={chooseSuggestion}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F6F7F9] text-xs font-bold text-[#111827]"
              >
                <Palette className="h-4 w-4 text-brand-primary" />
                Kit Builder
              </a>
              <a
                href={whatsappUrl("Hi Suriyan Prints, I need a bulk quote.")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={chooseSuggestion}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-[#0D7A3E] text-xs font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Quote
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </header>

      <QuoteCartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
