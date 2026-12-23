import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
} from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import {
  CATALOG_CATEGORIES,
  formatINR,
  getCatalogProductsByCategory,
  searchCatalog,
  type CatalogCategory,
  type CatalogProduct,
} from "@/data/catalog";
import { SITE_CONTACT, whatsappUrl } from "@/data/site";
import { SITE_CONFIG } from "@/data/siteConfig";
import { loadCart } from "@/lib/cart";
import { getResponsiveImageProps } from "@/lib/images";
import { QuoteCartDrawer } from "@/components/quote-cart-drawer";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import logoUrl from "../../../assets/suriyanprintslogo-optimized.jpg";

const POPULAR_SEARCHES = [
  "Visiting Cards",
  "Custom T-Shirts",
  "Polo T-Shirts",
  "Coffee Mugs",
  "Self Inking Stamps",
  "Die Cut Stickers",
];
const POPULAR_PRODUCTS = new Set([
  "standard-visiting-cards",
  "custom-tshirts",
  "custom-polo-tshirts",
  "ceramic-coffee-mugs",
  "self-inking-stamps",
  "die-cut-stickers",
]);
const PRODUCT_BADGES: Record<string, string> = {
  "standard-visiting-cards": "Popular",
  "custom-tshirts": "Popular",
  "custom-polo-tshirts": "Save 20%",
  "ceramic-coffee-mugs": "Popular",
  "self-inking-stamps": "Popular",
  "die-cut-stickers": "Popular",
};

function productPrice(product: CatalogProduct) {
  if (!product.price) return "Custom quote";
  return `${formatINR(product.price.amount)}/${product.price.quantity === 1 ? "pc" : product.price.quantity}`;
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
    ? CATALOG_CATEGORIES.filter((category) =>
        `${category.name} ${category.shortName} ${category.description}`
          .toLocaleLowerCase()
          .includes(term.toLocaleLowerCase()),
      ).slice(0, 4)
    : [];
  const matchingProducts = term ? searchCatalog(term).slice(0, 6) : [];
  const optionCount = matchingCategories.length + matchingProducts.length;

  useEffect(() => setActiveIndex(-1), [query]);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (activeIndex >= 0 && activeIndex < matchingCategories.length) {
      const category = matchingCategories[activeIndex];
      onChoose();
      window.location.assign(`/category/${category.slug}`);
      return;
    }
    if (activeIndex >= matchingCategories.length) {
      const product = matchingProducts[activeIndex - matchingCategories.length];
      if (product) {
        onChoose();
        window.location.assign(`/products/${product.slug}`);
        return;
      }
    }
    if (term) {
      onChoose();
      window.location.assign(`/products?q=${encodeURIComponent(term)}`);
    }
  };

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

  return (
    <form onSubmit={submit} role="search" className="relative w-full">
      <label htmlFor={inputId} className="sr-only">
        Search products
      </label>
      <div className="flex rounded-lg border border-border bg-background focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/20">
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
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
          placeholder="Search products..."
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-controls={listId}
          aria-expanded={open}
          aria-activedescendant={activeIndex >= 0 ? `${listId}-option-${activeIndex}` : undefined}
          className="min-w-0 flex-1 rounded-l-lg bg-transparent px-4 py-2.5 text-sm outline-none"
        />
        <button
          type="submit"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-r-lg bg-brand-primary px-3 text-brand-primary-foreground hover:bg-brand-primary-hover"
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
          className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[420px] overflow-y-auto rounded-xl border border-brand-border bg-background p-3 shadow-elevated"
        >
          {!term ? (
            <div>
              <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wide text-brand-muted">
                Popular searches
              </p>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((search) => (
                  <button
                    key={search}
                    type="button"
                    onClick={() => {
                      setQuery(search);
                      onOpenChange(true);
                    }}
                    className="whitespace-nowrap rounded-full border border-brand-border px-3 py-1.5 text-xs font-semibold hover:bg-brand-tint"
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
                  <p className="mb-1 px-1 text-xs font-bold uppercase tracking-wide text-brand-muted">
                    Matching categories
                  </p>
                  {matchingCategories.map((category, index) => (
                    <a
                      id={`${listId}-option-${index}`}
                      key={category.slug}
                      role="option"
                      aria-selected={activeIndex === index}
                      href={`/category/${category.slug}`}
                      onClick={onChoose}
                      className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border border-brand-border px-3 py-1.5 text-xs font-semibold ${activeIndex === index ? "bg-brand-tint" : "hover:bg-brand-tint"}`}
                    >
                      {category.name}
                      <ChevronRight className="h-4 w-4 text-brand-muted" />
                    </a>
                  ))}
                </div>
              ) : null}
              {matchingProducts.length ? (
                <div>
                  <p className="mb-1 px-1 text-xs font-bold uppercase tracking-wide text-brand-muted">
                    Matching products
                  </p>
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
                        className={`flex min-h-14 items-center gap-3 rounded-lg px-2 py-2 ${activeIndex === optionIndex ? "bg-brand-tint" : "hover:bg-brand-tint"}`}
                      >
                        <img
                          {...getResponsiveImageProps(product.image)}
                          alt=""
                          width="40"
                          height="40"
                          className="h-10 w-10 shrink-0 rounded-md bg-brand-product-image object-cover"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold">{product.name}</span>
                          <span className="block text-xs text-brand-muted">
                            {product.price
                              ? `BUY ${product.price.quantity} @ ${formatINR(product.price.amount)}`
                              : "Custom quote"}
                          </span>
                        </span>
                        {product.price ? (
                          <span className="shrink-0 text-right text-xs text-brand-muted">
                            <del>{formatINR(product.price.marketPrice)}</del>
                          </span>
                        ) : null}
                      </a>
                    );
                  })}
                </div>
              ) : null}
              <a
                href={`/products?q=${encodeURIComponent(term)}`}
                onClick={onChoose}
                className="mt-2 flex min-h-10 items-center justify-between border-t border-brand-border px-2 pt-2 text-sm font-semibold text-brand-text hover:text-brand-primary"
              >
                See all results <ArrowRight className="h-4 w-4" />
              </a>
            </>
          ) : (
            <p className="px-2 py-3 text-sm text-brand-muted">No matches yet. Try another search.</p>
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
  category: CatalogCategory;
  onNavigate: () => void;
}) {
  const products = getCatalogProductsByCategory(category.slug);
  const groupedProducts = [...new Set(products.map((product) => product.subCategory))]
    .map((subCategory) => ({
      subCategory,
      products: products.filter((product) => product.subCategory === subCategory),
    }));
  const columns: typeof groupedProducts[] = [[], [], []];
  groupedProducts.forEach((group, index) => columns[index % 3].push(group));
  const featured = products.find((product) => POPULAR_PRODUCTS.has(product.slug) && product.price)
    ?? products.find((product) => product.price)
    ?? products[0];

  return (
    <div className="absolute left-0 right-0 top-full z-50 max-h-[60vh] overflow-y-auto border-y border-brand-border bg-background shadow-elevated animate-in fade-in slide-in-from-top-1 duration-150">
      <div className="container-page grid gap-6 py-6 lg:grid-cols-[minmax(0,3fr)_minmax(220px,1fr)]">
        <div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {columns.map((column, columnIndex) => (
              <div key={columnIndex} className="space-y-5">
                {column.map((group) => (
                  <section key={group.subCategory}>
                    <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-muted">
                      {group.subCategory}
                    </h3>
                    <ul className="space-y-0.5">
                      {group.products.map((product) => (
                        <li key={product.slug}>
                          <a
                            href={`/products/${product.slug}`}
                            onClick={onNavigate}
                            className="group flex min-h-9 items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-brand-tint focus-visible:bg-brand-tint"
                          >
                            <span className="min-w-0 flex-1 truncate">{product.name}</span>
                            {PRODUCT_BADGES[product.slug] ? (
                              <span className="rounded-full bg-brand-accent/20 px-1.5 py-0.5 text-[10px] font-bold text-brand-text">
                                {PRODUCT_BADGES[product.slug]}
                              </span>
                            ) : null}
                            <span className="shrink-0 text-xs text-brand-muted group-hover:text-brand-text">
                              {productPrice(product)}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ))}
          </div>
          <a
            href={`/category/${category.slug}`}
            onClick={onNavigate}
            className="mt-5 inline-flex min-h-10 items-center gap-1 border-t border-brand-border pt-3 text-sm font-bold text-brand-text hover:text-brand-primary"
          >
            Shop All {category.shortName} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        {featured ? (
          <aside className="rounded-xl border border-brand-border bg-brand-tint p-3">
            <a href={`/products/${featured.slug}`} onClick={onNavigate} className="group block">
              <div className="overflow-hidden rounded-lg bg-brand-product-image">
                <img
                  {...getResponsiveImageProps(featured.image)}
                  alt={featured.name}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <p className="mt-3 text-xs font-bold uppercase tracking-wide text-brand-muted">
                Featured product
              </p>
              <h3 className="mt-1 font-bold">{featured.name}</h3>
              {featured.price ? (
                <span className="mt-2 inline-flex rounded-md bg-brand-primary px-2.5 py-1.5 text-xs font-bold text-brand-primary-foreground">
                  BUY {featured.price.quantity} @ {formatINR(featured.price.amount)}
                </span>
              ) : null}
              <span className="mt-3 flex items-center gap-1 text-sm font-bold text-brand-text group-hover:text-brand-primary">
                Customize Now <ArrowRight className="h-4 w-4" />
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
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileCategory, setMobileCategory] = useState<CatalogCategory | null>(null);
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
      setCartCount(loadCart().reduce((total, line) => total + line.qty, 0));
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
  // Route changes always dismiss transient navigation surfaces.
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
  // Functions close over state setters only; timer refs are stable.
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

  return (
    <>
      {openCategory ? (
        <button
          type="button"
          aria-label="Close product category menu"
          className="fixed inset-0 z-[39] cursor-default bg-black/25 backdrop-blur-[1px]"
          onClick={closeHeaderMenus}
        />
      ) : null}
      <header ref={headerRef} className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="bg-brand-secondary py-1.5 text-brand-secondary-foreground">
          <div className="container-page min-h-8 text-xs font-semibold">
            <p className="no-scrollbar overflow-x-auto whitespace-nowrap py-1 text-center">
              {SITE_CONFIG.announcement}
            </p>
          </div>
        </div>

        <div className="container-page flex min-h-[76px] items-center gap-3 py-3">
          <button
            type="button"
            className="rounded-lg p-2 hover:bg-brand-tint lg:hidden"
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

          <a href="/" className="shrink-0 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary">
            <img
              src={logoUrl}
              alt="Suriyan Prints"
              className="h-10 w-auto max-w-[150px] object-contain sm:max-w-[175px]"
              width="175"
              height="40"
            />
          </a>

          <div className="mx-auto hidden w-full max-w-xl md:block">
            <ProductSearch
              open={desktopSearchOpen}
              onOpenChange={(open) => {
                setDesktopSearchOpen(open);
                if (open) setOpenCategory(null);
              }}
              onChoose={chooseSuggestion}
            />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
            <a
              href={SITE_CONFIG.designToolPath}
              className="hidden min-h-10 items-center rounded-lg px-2 text-sm font-semibold hover:bg-brand-tint lg:inline-flex"
            >
              Design Tool
            </a>
            <a
              href={`tel:${SITE_CONTACT.phoneTel}`}
              className="hidden min-h-10 items-center rounded-lg px-2 text-sm font-semibold hover:bg-brand-tint xl:inline-flex"
            >
              Call {SITE_CONTACT.phone}
            </a>
            <a
              href={whatsappUrl("Hi Suriyan Prints, I'm interested in custom printing.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Suriyan Prints on WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#128c4a] hover:bg-brand-tint sm:w-auto sm:gap-2 sm:px-3"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="hidden text-sm font-semibold text-foreground sm:inline">WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={openCartDrawer}
              aria-label={`Open quote list, ${cartCount} items`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-brand-tint"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-accent px-1 text-[10px] font-bold text-brand-text">
                  {cartCount}
                </span>
              ) : null}
            </button>
            <a
              href="/#quote"
              className="hidden min-h-10 items-center justify-center rounded-lg bg-brand-primary px-3 py-2 text-sm font-bold text-brand-primary-foreground hover:bg-brand-primary-hover sm:inline-flex"
            >
              Bulk Quote
            </a>
          </div>
        </div>

        <div className="relative border-t border-border">
          <nav
            aria-label="Product categories"
            className="no-scrollbar container-page relative hidden scroll-smooth items-center justify-start gap-1 overflow-x-auto whitespace-nowrap py-1 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-3 before:bg-gradient-to-r before:from-background before:to-transparent before:content-[''] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-3 after:bg-gradient-to-l after:from-background after:to-transparent after:content-[''] lg:flex lg:gap-0.5"
          >
            {CATALOG_CATEGORIES.map((category) => {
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
                  className={`relative inline-flex min-h-11 shrink-0 items-center gap-1 whitespace-nowrap border-b-[2.5px] px-2.5 text-[13px] font-medium transition-colors hover:border-brand-primary hover:text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary sm:px-3 lg:text-sm ${isOpen ? "border-brand-primary text-brand-primary" : "border-transparent text-foreground"}`}
                >
                  {category.shortName}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`} />
                </button>
              );
            })}
            <a
              href="/products"
              className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap border-b-[2.5px] border-transparent px-2.5 text-[13px] font-medium hover:border-brand-primary hover:text-brand-primary sm:px-3 lg:text-sm"
            >
              All products
            </a>
          </nav>
        </div>

        {openCategory ? (() => {
          const category = CATALOG_CATEGORIES.find((item) => item.slug === openCategory);
          return category ? (
            <div
              id={`mega-menu-${category.slug}`}
              onMouseEnter={() => {
                if (closeTimer.current) clearTimeout(closeTimer.current);
              }}
              onMouseLeave={scheduleClose}
              onFocus={() => {
                if (closeTimer.current) clearTimeout(closeTimer.current);
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) scheduleClose();
              }}
            >
              <MegaMenu category={category} onNavigate={chooseSuggestion} />
            </div>
          ) : null;
        })() : null}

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
            className="flex h-full w-full max-w-md flex-col gap-0 overflow-hidden p-0 lg:hidden"
          >
            <SheetHeader className="flex-row items-center justify-between border-b border-brand-border p-4 pr-14 text-left">
              <a href="/" onClick={() => setMobileOpen(false)}>
                <img src={logoUrl} alt="Suriyan Prints" className="h-8 w-auto object-contain" width="140" height="32" />
              </a>
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">
                Browse product categories, search products, and contact Suriyan Prints.
              </SheetDescription>
            </SheetHeader>
            <div className="border-b border-brand-border p-4">
              <ProductSearch
                mobile
                open={mobileSearchOpen}
                onOpenChange={setMobileSearchOpen}
                onChoose={chooseSuggestion}
              />
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <nav
                aria-label={mobileCategory ? `${mobileCategory.name} products` : "Mobile product categories"}
                className="absolute inset-0 overflow-y-auto p-3"
                hidden={Boolean(mobileCategory)}
              >
                <a
                  href="/products"
                  onClick={chooseSuggestion}
                  className="mb-2 flex min-h-12 items-center justify-between rounded-lg bg-brand-tint px-4 py-3 text-sm font-bold"
                >
                  Browse all products <ArrowRight className="h-4 w-4" />
                </a>
                {CATALOG_CATEGORIES.map((category) => (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => {
                      setMobileSearchOpen(false);
                      setMobileCategory(category);
                    }}
                    className="flex min-h-12 w-full items-center justify-between border-b border-brand-border px-3 py-3 text-left text-sm font-semibold hover:bg-brand-tint"
                  >
                    {category.name}
                    <ChevronRight className="h-4 w-4 text-brand-muted" />
                  </button>
                ))}
              </nav>
              {mobileCategory ? (
                <div className="absolute inset-0 flex flex-col overflow-y-auto bg-background p-3 animate-in slide-in-from-right duration-200">
                  <button
                    type="button"
                    onClick={() => setMobileCategory(null)}
                    className="mb-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-left text-sm font-semibold hover:bg-brand-tint"
                  >
                    <ChevronLeft className="h-4 w-4" /> Back to Categories
                  </button>
                  <a
                    href={`/category/${mobileCategory.slug}`}
                    onClick={chooseSuggestion}
                    className="mb-2 flex min-h-12 items-center justify-between rounded-lg bg-brand-tint px-3 py-3 text-sm font-bold"
                  >
                    View All {mobileCategory.shortName} <ArrowRight className="h-4 w-4" />
                  </a>
                  <ul className="divide-y divide-brand-border">
                    {getCatalogProductsByCategory(mobileCategory.slug).map((product) => (
                      <li key={product.slug}>
                        <a
                          href={`/products/${product.slug}`}
                          onClick={chooseSuggestion}
                          className="flex min-h-12 items-center gap-2 px-3 py-3 text-sm hover:bg-brand-tint"
                        >
                          <span className="min-w-0 flex-1">{product.name}</span>
                          <span className="shrink-0 text-xs text-brand-muted">{productPrice(product)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
            <div className="grid shrink-0 grid-cols-3 gap-2 border-t border-brand-border bg-background p-3">
              <a href={SITE_CONFIG.designToolPath} onClick={chooseSuggestion} className="flex min-h-12 items-center justify-center rounded-lg bg-brand-tint px-2 text-center text-xs font-semibold">
                Design Tool
              </a>
              <a href={`tel:${SITE_CONTACT.phoneTel}`} onClick={chooseSuggestion} className="flex min-h-12 items-center justify-center rounded-lg bg-brand-tint px-2 text-center text-xs font-semibold">
                Call {SITE_CONTACT.phone}
              </a>
              <a href={whatsappUrl("Hi Suriyan Prints, I need a quote for a bulk order.")} target="_blank" rel="noopener noreferrer" onClick={chooseSuggestion} className="flex min-h-12 items-center justify-center gap-1 rounded-lg bg-brand-primary px-2 text-center text-xs font-bold text-brand-primary-foreground">
                <MessageCircle className="h-4 w-4" /> WhatsApp Bulk Quote
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </header>
      <QuoteCartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
