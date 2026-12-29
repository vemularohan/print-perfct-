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
      <div className="fixed inset-x-0 bottom-0 z-30 hidden border-t border-white/15 bg-[#111318] text-white md:block">
        {/* Sharp 2px Progress sliver */}
        <div className="h-[2px] w-full bg-white/15">
          <div
            className="h-full bg-brand-accent transition-all duration-300 ease-out"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
        <div className="container-page flex items-center justify-between gap-3 py-2.5 pr-24">
          <div className="flex min-w-0 items-center gap-3 font-mono text-xs">
            <ShoppingBag className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
            <span className="truncate uppercase tracking-wide">
              {totals.itemCount} {totals.itemCount === 1 ? "ITEM" : "ITEMS"} ·{" "}
              <strong className="text-white">{formatINR(totals.subtotal)}</strong>
              {totals.savings > 0 ? (
                <span className="ml-2 text-brand-accent">
                  SAVE {formatINR(totals.savings)}
                </span>
              ) : null}
            </span>
            <span className="hidden text-white/40 lg:inline" aria-hidden="true">|</span>
            <span className="hidden truncate text-[11px] text-white/75 lg:inline">
              <Trophy className="mr-1 inline h-3 w-3 text-brand-accent" aria-hidden="true" />
              {progress.nextTier
                ? `Add ${formatINR(progress.remaining)} for ${progress.nextTier.label}`
                : "All bulk perks unlocked"}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-8 shrink-0 items-center rounded-[3px] bg-brand-accent px-3.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#111318] transition-colors hover:bg-brand-accent/90"
          >
            View Cart →
          </button>
        </div>
      </div>
      <QuoteCartDrawer open={open} onOpenChange={setOpen} />
    </>
  );
}
