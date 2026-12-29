import { useEffect, useState } from "react";
import { ShoppingBag, Trophy } from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import { formatINR } from "@/data/catalog";
import { getCartTotals, loadCart } from "@/lib/cart";
import { getRewardProgress } from "@/lib/celebrate";
import { QuoteCartDrawer } from "@/components/quote-cart-drawer";

export function MiniCartBar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [totals, setTotals] = useState(() => getCartTotals([]));

  useEffect(() => {
    const sync = () => setTotals(getCartTotals(loadCart()));
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("suriyan-cart-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("suriyan-cart-change", sync);
    };
  }, []);

  if (totals.itemCount === 0 || location.pathname === "/cart") {
    return null;
  }

  const progress = getRewardProgress(totals.subtotal);

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 hidden border-t border-white/15 bg-brand-secondary text-white shadow-elevated md:block">
        {/* Progress sliver */}
        <div className="h-1 w-full bg-white/15">
          <div
            className="h-full bg-brand-accent transition-all duration-500 ease-out"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
        <div className="container-page flex items-center justify-between gap-3 py-2.5 pr-20 sm:pr-24">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary text-xs font-extrabold text-white">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold sm:text-sm">
                {totals.itemCount} {totals.itemCount === 1 ? "item" : "items"} •{" "}
                <span className="text-brand-accent">{formatINR(totals.subtotal)}</span>
                {totals.savings > 0 ? (
                  <span className="ml-2 hidden rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-bold text-white sm:inline">
                    Save {formatINR(totals.savings)}
                  </span>
                ) : null}
              </p>
              <p className="truncate text-[10px] text-white/75 sm:text-xs">
                <Trophy className="mr-1 inline h-3 w-3 text-brand-accent" aria-hidden="true" />
                {progress.nextTier
                  ? `Add ${formatINR(progress.remaining)} for ${progress.nextTier.label}`
                  : "All reward perks unlocked!"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-9 shrink-0 items-center rounded-lg bg-brand-accent px-3.5 text-xs font-extrabold text-brand-accent-foreground transition-colors hover:bg-brand-accent/90"
          >
            View Cart →
          </button>
        </div>
      </div>
      <QuoteCartDrawer open={open} onOpenChange={setOpen} />
    </>
  );
}
