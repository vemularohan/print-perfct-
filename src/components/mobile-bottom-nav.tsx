import { useEffect, useState } from "react";
import { Home, LayoutGrid, MessageCircle, ShoppingBag, Sparkles } from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import { whatsappUrl } from "@/data/site";
import { loadCart } from "@/lib/cart";
import { QuoteCartDrawer } from "@/components/quote-cart-drawer";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const location = useLocation();
  const [cartCount, setCartCount] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const sync = () =>
      setCartCount(loadCart().reduce((total, line) => total + line.qty, 0));
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("suriyan-cart-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("suriyan-cart-change", sync);
    };
  }, []);

  const isHome = location.pathname === "/";
  const isKit = location.pathname === "/kit-builder";
  const isCatalog =
    location.pathname.startsWith("/products") ||
    location.pathname.startsWith("/category");

  return (
    <>
      <nav
        aria-label="Mobile quick navigation"
        className="fixed inset-x-0 bottom-0 z-50 grid h-[60px] grid-cols-5 border-t border-brand-border bg-white/95 backdrop-blur md:hidden"
      >
        <a
          href="/"
          className={cn(
            "flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors",
            isHome ? "text-brand-primary" : "text-brand-muted",
          )}
        >
          <Home className="h-5 w-5" aria-hidden="true" />
          <span>Home</span>
        </a>

        <a
          href="/#all-products"
          className={cn(
            "flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors",
            isCatalog ? "text-brand-primary" : "text-brand-muted",
          )}
        >
          <LayoutGrid className="h-5 w-5" aria-hidden="true" />
          <span>All 52</span>
        </a>

        <a
          href="/kit-builder"
          className={cn(
            "flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors",
            isKit ? "text-brand-primary" : "text-brand-muted",
          )}
        >
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <span>Kit Builder</span>
        </a>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart, ${cartCount} items`}
          className="relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-brand-muted transition-colors hover:text-brand-primary"
        >
          <span className="relative">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="absolute -right-2 -top-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-accent px-1 text-[9px] font-extrabold text-brand-accent-foreground">
                {cartCount}
              </span>
            ) : null}
          </span>
          <span>Cart</span>
        </button>

        <a
          href={whatsappUrl("Hi Suriyan Prints, I need custom printing pricing.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 bg-[#0D7A3E] text-[10px] font-extrabold text-white transition-colors hover:bg-[#096030]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </nav>
      <QuoteCartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
