import { useEffect, useState } from "react";
import { Grid3X3, Home, MessageCircle, PenTool, ShoppingBag } from "lucide-react";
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
  const isCatalog =
    location.pathname.startsWith("/products") ||
    location.pathname.startsWith("/category");

  return (
    <>
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 grid h-[58px] grid-cols-5 border-t border-[#E3DFD7] bg-white md:hidden"
      >
        <a
          href="/"
          className={cn(
            "flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold tracking-tight",
            isHome ? "text-brand-primary" : "text-[#5A606B]",
          )}
        >
          <Home className="h-[18px] w-[18px]" aria-hidden="true" />
          <span>Home</span>
        </a>

        <a
          href="/#all-products"
          className={cn(
            "flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold tracking-tight",
            isCatalog ? "text-brand-primary" : "text-[#5A606B]",
          )}
        >
          <Grid3X3 className="h-[18px] w-[18px]" aria-hidden="true" />
          <span>Catalog</span>
        </a>

        <a
          href="/#proof-sheet"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold tracking-tight text-[#5A606B]"
        >
          <PenTool className="h-[18px] w-[18px]" aria-hidden="true" />
          <span>Proof Lab</span>
        </a>

        <button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Open cart, ${cartCount} items`}
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-semibold tracking-tight text-[#5A606B]"
        >
          <span className="relative">
            <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
            {cartCount > 0 ? (
              <span className="absolute -right-2.5 -top-1.5 bg-brand-primary px-1 font-mono text-[9px] font-semibold leading-tight text-white">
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
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 bg-[#0D7A3E] text-[10px] font-semibold tracking-tight text-white"
        >
          <MessageCircle className="h-[18px] w-[18px]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </nav>
      <QuoteCartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
