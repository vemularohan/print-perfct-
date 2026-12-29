import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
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
  if (!product.price) return "QUOTE";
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
      <div className="flex overflow-hidden rounded-[4px] border border-[#D4CFC5] bg-[#F9F7F3] transition-colors focus-within:border-[#111318] focus-within:bg-white">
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
          placeholder="Search cards, t-shirts, mugs, stamps..."
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-controls={listId}
          aria-expanded={open}
          aria-activedescendant={activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined}
          className="h-10 min-w-0 flex-1 bg-transparent px-3.5 text-sm text-[#111318] placeholder:text-[#5A606B] outline-none"
        />
        <button
          type="submit"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center border-l border-[#D4CFC5] text-[#111318] transition-colors hover:bg-[#111318] hover:text-white"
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
          className="absolute left-0 right-0 top-full z-50 mt-1 max-h-[420px] overflow-y-auto border border-[#111318] bg-white p-3 shadow-xl"
        >
          {!term ? (
            <div>
              <p className="mb-2 px-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#5A606B]">
                Popular queries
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
                    className="whitespace-nowrap rounded-[3px] border border-[#E3DFD7] bg-[#F9F7F3] px-2.5 py-1 text-xs font-medium text-[#111318] transition-colors hover:border-[#111318] hover:bg-white"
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
                  <p className="mb-1.5 px-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#5A606B]">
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
                        className={`inline-flex items-center gap-1 rounded-[3px] border border-[#E3DFD7] px-2.5 py-1 text-xs font-medium ${activeIndex === index ? "border-[#111318] bg-[#F4F1EA]" : "bg-white hover:bg-[#F9F7F3]"}`}
                      >
                        {category.navLabel}
                        <ChevronRight className="h-3 w-3 text-[#5A606B]" />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
              {matchingProducts.length ? (
                <div>
                  <p className="mb-1 px-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#5A606B]">
                    Products
                  </p>
                  <div className="divide-y divide-[#E3DFD7]">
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
                          className={`flex items-center gap-3 px-2 py-2 transition-colors ${activeIndex === optionIndex ? "bg-[#F4F1EA]" : "hover:bg-[#F9F7F3]"}`}
                        >
                          <img
                            {...getResponsiveImageProps(product.image)}
                            alt=""
                            width="44"
                            height="44"
                            className="h-10 w-12 shrink-0 border border-[#E3DFD7] bg-white object-cover"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium text-[#111318]">
                              {product.name}
                            </span>
                            <span className="block font-mono text-[10px] uppercase tracking-wide text-[#5A606B]">
                              {product.subCategory}
                              {product.price && product.price.quantity > 1
                                ? ` · ${product.price.quantity} PCS`
                                : ""}
                            </span>
                          </span>
                          <span className="shrink-0 text-right font-mono">
                            {product.price ? (
                              <>
                                <span className="block text-xs font-semibold text-[#111318]">
                                  {formatINR(product.price.amount)}
                                </span>
                                <del className="block text-[10px] text-[#5A606B]">
                                  {formatINR(product.price.marketPrice)}
                                </del>
                              </>
                            ) : (
                              <span className="text-[10px] font-semibold uppercase text-[#5A606B]">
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
                className="mt-2 flex items-center justify-between border-t border-[#E3DFD7] px-2 pt-2.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-brand-primary hover:underline"
              >
                All results for “{term}” <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </>
          ) : (
            <p className="px-2 py-3 text-sm text-[#5A606B]">
              No matches for “{term}”.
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
    <div className="absolute left-0 right-0 top-full z-50 rounded-none border-b border-[#E3DFD7] bg-white shadow-xl animate-in fade-in duration-150">
      <div className="container-page grid gap-8 py-6 lg:grid-cols-4">
        <div className="grid grid-cols-3 gap-6 lg:col-span-3">
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="space-y-5">
              {column.map((group) => (
                <section key={group.subCategory}>
                  <h3 className="mb-2 border-b border-[#E3DFD7] pb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5A606B]">
                    {group.subCategory}
                  </h3>
                  <ul className="space-y-0.5">
                    {group.products.map((product) => (
                      <li key={product.slug}>
                        <a
                          href={`/products/${product.slug}`}
                          onClick={onNavigate}
                          className="group flex items-center justify-between gap-2 px-1 py-1.5 text-[13px] transition-colors hover:bg-[#F4F1EA]"
                        >
                          <span className="truncate font-medium text-[#111318] group-hover:text-brand-primary">
                            {product.name}
                          </span>
                          <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums text-[#5A606B]">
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
          <div className="col-span-3 flex items-center justify-between border-t border-[#E3DFD7] pt-3">
            <a
              href={`/category/${category.slug}`}
              onClick={onNavigate}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-brand-primary hover:underline"
            >
              View all {category.navLabel} ({products.length}) <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={whatsappUrl(`Hi Suriyan Prints, I need bulk pricing for ${category.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onNavigate}
              className="font-mono text-[11px] font-semibold uppercase tracking-wide text-[#031A3E] hover:text-brand-primary hover:underline"
            >
              Bulk 50–5,000+ Quote →
            </a>
          </div>
        </div>

        {featured ? (
          <aside className="border border-[#E3DFD7] bg-[#F9F7F3] p-3">
            <a
              href={`/products/${featured.slug}`}
              onClick={onNavigate}
              className="group block"
            >
              <div className="overflow-hidden border border-[#E3DFD7] bg-white">
                <ProductImage
                  slug={featured.slug}
                  name={featured.name}
                  imageClassName="transition-transform duration-300 group-hover:scale-[1.04]"
                  sizes="300px"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-brand-primary">
                  Featured
                </span>
                {featuredPricing ? (
                  <span className="font-mono text-[10px] font-semibold text-[#5A606B]">
                    -{featuredPricing.discountPercent}%
                  </span>
                ) : null}
              </div>
              <h3 className="mt-0.5 truncate text-sm font-semibold text-[#111318]">
                {featured.name}
              </h3>
              {featured.price ? (
                <div className="mt-1.5 flex items-baseline gap-2 font-mono text-xs">
                  <span className="font-semibold text-[#111318]">
                    {formatINR(featured.price.amount)}
                  </span>
                  <del className="text-[11px] text-[#5A606B]">
                    {formatINR(featured.price.marketPrice)}
                  </del>
                  <span className="text-[10px] text-[#5A606B]">
                    / {featured.price.quantity} PCS
                  </span>
                </div>
              ) : null}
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
          className="fixed inset-0 z-[39] cursor-default bg-[#111318]/25"
          onClick={closeHeaderMenus}
        />
      ) : null}

      <header ref={headerRef} className="sticky top-0 z-40 bg-white">
        {/* Slim 28px Monospace Utility Strip */}
        <div className="bg-brand-secondary text-white">
          <div className="container-page flex h-7 items-center justify-between gap-4 font-mono text-[10px] font-medium uppercase tracking-[0.06em] sm:text-[11px]">
            <span className="truncate">
              Hyderabad &amp; Pan-India Dispatch • GSTIN 36BOZPV6383R1Z7
            </span>
            <span className="hidden shrink-0 items-center gap-3 md:flex">
              <span className="text-white/75">Bulk Orders 50–5,000+</span>
              <span className="text-white/30" aria-hidden="true">|</span>
              <a
                href={`tel:${SITE_CONTACT.phoneTel}`}
                className="font-semibold text-brand-accent hover:underline"
              >
                {SITE_CONTACT.phone}
              </a>
            </span>
          </div>
        </div>

        {/* Main Header */}
        <div className="border-b border-[#E3DFD7] bg-white">
          <div className="container-page flex h-14 items-center gap-3 sm:h-[68px] sm:gap-5">
            <a
              href="/"
              className="shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
            >
              <img
                src={logoUrl}
                alt="Suriyan Prints — by Surya Enterprises"
                className="h-8 w-auto max-w-[144px] object-contain mix-blend-multiply sm:h-10 sm:max-w-[172px]"
                width="172"
                height="40"
              />
            </a>

            <div className="mx-auto hidden w-full max-w-xl flex-1 md:block">
              <ProductSearch
                open={desktopSearchOpen}
                onOpenChange={(open) => {
                  setDesktopSearchOpen(open);
                  if (open) setOpenCategory(null);
                }}
                onChoose={chooseSuggestion}
              />
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-4 lg:gap-5">
              <a
                href="/#proof-sheet"
                className="hidden whitespace-nowrap text-[13px] font-medium text-[#111318] transition-colors hover:text-brand-primary lg:inline-flex"
              >
                Print Lab
              </a>
              <a
                href="/kit-builder"
                className="hidden whitespace-nowrap text-[13px] font-medium text-[#111318] transition-colors hover:text-brand-primary lg:inline-flex"
              >
                Kit Builder
              </a>
              <button
                type="button"
                onClick={openCartDrawer}
                aria-label={`Open cart, ${cartCount} items`}
                className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap text-[13px] font-medium text-[#111318] transition-colors hover:text-brand-primary"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Cart</span>
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${cartCount > 0 ? "text-brand-primary" : "text-[#5A606B]"} ${cartPulse ? "inline-block animate-cart-bounce" : ""}`}
                >
                  ({cartCount})
                </span>
              </button>
              <a
                href={whatsappUrl("Hi Suriyan Prints, I'd like to place a printing order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-9 items-center justify-center whitespace-nowrap rounded-[4px] bg-[#0D7A3E] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#096030] md:inline-flex"
              >
                WhatsApp Order
              </a>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[#D4CFC5] text-[#111318] hover:bg-[#F9F7F3] lg:hidden"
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

          {/* Mobile Search Row */}
          <div className="container-page pb-2.5 md:hidden">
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
        </div>

        {/* Mobile Horizontal Swipeable Category Strip */}
        <div className="border-b border-[#E3DFD7] bg-white lg:hidden">
          <nav
            aria-label="Quick product categories"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-3 py-2"
          >
            <a
              href="/#all-products"
              className="inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-[3px] bg-[#111318] px-3 font-mono text-[11px] font-semibold uppercase tracking-wide text-white"
            >
              All 52
            </a>
            {ORDERED_CATEGORIES.map((category) => (
              <a
                key={category.slug}
                href={`/category/${category.slug}`}
                className="inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-[3px] border border-[#E3DFD7] bg-[#F9F7F3] px-2.5 text-xs font-medium text-[#111318] hover:border-[#111318] hover:bg-white"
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

        {/* Desktop Single-Row Category Strip */}
        <div className="relative hidden border-b border-[#E3DFD7] bg-white lg:block">
          <nav
            aria-label="Product categories"
            className="container-page flex h-11 items-center justify-between gap-1 overflow-hidden"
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
                  className={`inline-flex h-full shrink-0 items-center gap-1 whitespace-nowrap border-b-2 px-2 text-[13px] font-medium transition-colors xl:px-2.5 ${isOpen ? "border-brand-primary text-brand-primary" : "border-transparent text-[#111318] hover:border-brand-primary hover:text-brand-primary"}`}
                >
                  {category.navLabel}
                  <ChevronDown
                    className={`h-3 w-3 shrink-0 transition-transform duration-150 ${isOpen ? "rotate-180 text-brand-primary" : "text-[#5A606B]"}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
            <a
              href="/#all-products"
              className="inline-flex h-full shrink-0 items-center whitespace-nowrap border-b-2 border-transparent px-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-brand-primary transition-colors hover:border-brand-primary"
            >
              All 52
            </a>
          </nav>
        </div>

        {/* Sharp Full-Width 4-Column Mega Menu */}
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
            className="flex h-full w-full max-w-sm flex-col gap-0 overflow-hidden rounded-none border-r border-[#E3DFD7] p-0 lg:hidden"
          >
            <SheetHeader className="flex-row items-center justify-between border-b border-[#E3DFD7] p-4 pr-12 text-left">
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
                Browse Suriyan Prints categories and products.
              </SheetDescription>
            </SheetHeader>

            <div className="relative min-h-0 flex-1 overflow-hidden">
              <nav
                aria-label="Mobile product categories"
                className="absolute inset-0 overflow-y-auto"
                hidden={Boolean(mobileCategory)}
              >
                <a
                  href="/#all-products"
                  onClick={chooseSuggestion}
                  className="flex min-h-12 items-center justify-between border-b border-[#E3DFD7] bg-[#F4F1EA] px-4 font-mono text-xs font-semibold uppercase tracking-wide text-brand-primary"
                >
                  All 52 Products <ArrowRight className="h-4 w-4" />
                </a>
                {ORDERED_CATEGORIES.map((category) => (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => setMobileCategory(category)}
                    className="flex min-h-12 w-full items-center justify-between border-b border-[#E3DFD7] px-4 text-left text-sm font-medium text-[#111318] hover:bg-[#F9F7F3]"
                  >
                    <span>{category.navLabel}</span>
                    <ChevronRight className="h-4 w-4 text-[#5A606B]" />
                  </button>
                ))}
                <a
                  href="/#proof-sheet"
                  onClick={chooseSuggestion}
                  className="flex min-h-12 items-center justify-between border-b border-[#E3DFD7] px-4 text-sm font-medium text-[#111318]"
                >
                  Print Lab
                  <ArrowRight className="h-4 w-4 text-[#5A606B]" />
                </a>
                <a
                  href="/kit-builder"
                  onClick={chooseSuggestion}
                  className="flex min-h-12 items-center justify-between border-b border-[#E3DFD7] px-4 text-sm font-medium text-[#111318]"
                >
                  Kit Builder
                  <ArrowRight className="h-4 w-4 text-[#5A606B]" />
                </a>
              </nav>

              {mobileCategory ? (
                <div className="absolute inset-0 flex flex-col overflow-y-auto bg-white animate-in slide-in-from-right duration-200">
                  <button
                    type="button"
                    onClick={() => setMobileCategory(null)}
                    className="flex min-h-11 items-center gap-1.5 border-b border-[#E3DFD7] px-4 font-mono text-xs font-semibold uppercase tracking-wide text-[#031A3E]"
                  >
                    <ChevronLeft className="h-4 w-4" /> Categories
                  </button>
                  <a
                    href={`/category/${mobileCategory.slug}`}
                    onClick={chooseSuggestion}
                    className="flex min-h-11 items-center justify-between border-b border-[#E3DFD7] bg-[#F4F1EA] px-4 text-sm font-semibold text-brand-primary"
                  >
                    All {mobileCategory.navLabel} <ArrowRight className="h-4 w-4" />
                  </a>
                  <ul className="divide-y divide-[#E3DFD7]">
                    {getCatalogProductsByCategory(mobileCategory.slug).map((product) => (
                      <li key={product.slug}>
                        <a
                          href={`/products/${product.slug}`}
                          onClick={chooseSuggestion}
                          className="flex min-h-11 items-center justify-between gap-2 px-4 py-2 text-sm text-[#111318] hover:bg-[#F9F7F3]"
                        >
                          <span className="truncate">{product.name}</span>
                          <span className="shrink-0 font-mono text-xs font-semibold text-[#5A606B]">
                            {compactPrice(product)}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-[#E3DFD7] bg-white p-3">
              <a
                href={`tel:${SITE_CONTACT.phoneTel}`}
                className="inline-flex h-11 items-center justify-center rounded-[4px] border border-[#111318] font-mono text-[11px] font-semibold uppercase text-[#111318]"
              >
                Call Studio
              </a>
              <a
                href={whatsappUrl("Hi Suriyan Prints, I need a bulk quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-[4px] bg-[#0D7A3E] text-xs font-semibold text-white"
              >
                WhatsApp Order
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </header>

      <QuoteCartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
