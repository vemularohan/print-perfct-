import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Menu,
  MessageCircle,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { NAV_TABS } from "@/data/categories";
import { SITE_CONTACT, whatsappUrl } from "@/data/site";
import { loadCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import logoUrl from "../../../assets/suriyanprintslogo-optimized.jpg";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);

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

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;
    window.location.assign(`/explore?q=${encodeURIComponent(query)}`);
  };

  const navLink = (tab: (typeof NAV_TABS)[number], mobile = false) => (
    <Link
      key={tab.label}
      to={tab.to}
      hash={tab.hash}
      onClick={() => setMobileOpen(false)}
      className={cn(
        "transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        mobile
          ? "block rounded-lg px-4 py-3 text-sm font-semibold hover:bg-muted"
          : "whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold hover:bg-muted hover:text-primary",
        tab.cta &&
          (mobile
            ? "bg-primary text-center text-primary-foreground hover:bg-primary/90"
            : "bg-primary text-primary-foreground hover:bg-primary/90"),
      )}
    >
      {tab.label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 shadow-sm backdrop-blur">
      <div className="bg-secondary text-secondary-foreground">
        <div className="container-page flex min-h-9 items-center justify-between gap-4 text-xs">
          <p>Custom printing and corporate gifts in Hyderabad</p>
          <a
            href={`tel:${SITE_CONTACT.phoneTel}`}
            className="hidden items-center font-semibold hover:underline sm:inline-flex"
          >
            Call {SITE_CONTACT.phone}
          </a>
        </div>
      </div>

      <div className="container-page flex min-h-[76px] items-center gap-3 py-3">
        <button
          type="button"
          className="rounded-lg p-2 hover:bg-muted lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
        >
          <Menu className="h-6 w-6" />
        </button>

        <Link to="/" className="shrink-0 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <img
            src={logoUrl}
            alt="Suriyan Prints"
            className="h-10 w-auto max-w-[170px] object-contain"
          />
        </Link>

        <form
          onSubmit={submitSearch}
          role="search"
          className="mx-4 hidden max-w-xl flex-1 items-center overflow-hidden rounded-full border border-border bg-muted/40 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 md:flex"
        >
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <input
            id="site-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search T-shirts, bottles, gifts..."
            className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm outline-none"
          />
          <button
            type="submit"
            className="inline-flex h-full items-center justify-center px-5 text-muted-foreground hover:text-primary"
            aria-label="Search products"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>

        <div className="ml-auto flex items-center gap-2">
          <a
            href={whatsappUrl("Hi Suriyan Prints, I'm interested in custom printing.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Suriyan Prints on WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#128c4a] transition-colors hover:bg-muted sm:w-auto sm:gap-2 sm:px-3"
          >
            <MessageCircle className="h-5 w-5" />
            <span className="hidden text-sm font-semibold text-foreground sm:inline">
              WhatsApp
            </span>
          </a>
          <Link
            to="/cart"
            aria-label={`Quote list, ${cartCount} items`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-muted"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                {cartCount}
              </span>
            ) : null}
          </Link>
          <Link
            to="/"
            hash="quote"
            className="hidden min-h-10 items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            Get a Quote
          </Link>
        </div>
      </div>

      <nav aria-label="Main navigation" className="container-page hidden items-center justify-center gap-1 pb-3 lg:flex">
        {NAV_TABS.map((tab) => navLink(tab))}
      </nav>

      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          mobileOpen ? "visible" : "invisible pointer-events-none",
        )}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className={cn(
            "absolute inset-0 bg-foreground/50 transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
        />
        <div
          className={cn(
            "absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-background shadow-xl transition-transform",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-border p-4">
            <span className="font-bold">Menu</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="rounded-lg p-2 hover:bg-muted"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="space-y-1 overflow-y-auto p-3">
            {NAV_TABS.map((tab) => navLink(tab, true))}
          </nav>
          <div className="mt-auto border-t border-border p-4">
            <form onSubmit={submitSearch} role="search" className="flex gap-2">
              <label htmlFor="mobile-site-search" className="sr-only">
                Search products
              </label>
              <input
                id="mobile-site-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search products"
                className="min-w-0 flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-3 text-primary-foreground"
                aria-label="Search products"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </header>
  );
}
