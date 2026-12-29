import { useEffect, useRef, useState } from "react";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, Trophy } from "lucide-react";
import { toast } from "sonner";
import { formatINR } from "@/data/catalog";
import { getProduct } from "@/data/products";
import { whatsappUrl } from "@/data/site";
import { REWARD_TIERS } from "@/data/siteConfig";
import {
  getCartLinePricing,
  getCartTotals,
  loadCart,
  saveCart,
  type CartLine,
} from "@/lib/cart";
import { fireConfettiBurst, getHighestTierIndex, getRewardProgress } from "@/lib/celebrate";
import { ProductImage } from "@/components/product-image";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function QuoteCartDrawer({ open, onOpenChange }: Props) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const prevTierRef = useRef<number>(-1);

  useEffect(() => {
    const update = () => {
      const next = loadCart();
      setLines(next);
      const nextTier = getHighestTierIndex(getCartTotals(next).subtotal);
      prevTierRef.current = nextTier;
    };
    update();
    window.addEventListener("storage", update);
    window.addEventListener("suriyan-cart-change", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("suriyan-cart-change", update);
    };
  }, []);

  const persistAndCelebrate = (next: CartLine[]) => {
    const prevTier = prevTierRef.current;
    const nextTier = getHighestTierIndex(getCartTotals(next).subtotal);
    setLines(next);
    saveCart(next);
    prevTierRef.current = nextTier;
    if (nextTier > prevTier && nextTier >= 0) {
      fireConfettiBurst();
      toast.success(`Unlocked: ${REWARD_TIERS[nextTier].label}!`);
    }
  };

  const removeLine = (line: CartLine) => {
    persistAndCelebrate(lines.filter((item) => item !== line));
  };

  const changeQuantity = (line: CartLine, change: number) => {
    const product = getProduct(line.slug);
    if (!product) return;
    persistAndCelebrate(
      lines.map((item) =>
        item === line
          ? {
              ...item,
              qty: Math.max(
                product.minQty,
                item.qty + change * product.quantityStep,
              ),
            }
          : item,
      ),
    );
  };

  const items = lines.flatMap((line) => {
    const product = getProduct(line.slug);
    return product
      ? [{ line, product, pricing: getCartLinePricing(line) }]
      : [];
  });

  const totals = getCartTotals(lines);
  const progress = getRewardProgress(totals.subtotal);

  const checkoutWhatsAppMessage = [
    "Hi Suriyan Prints, I'd like to checkout / request a GST invoice for:",
    "",
    ...items.flatMap(({ line, product, pricing }) => [
      `- ${product.name} × ${line.qty} pcs${pricing ? ` = ${formatINR(pricing.amount)}` : " (Quote)"}`,
      ...(line.customisation ? [`  Note: ${line.customisation}`] : []),
      ...(line.artworkName ? [`  Artwork: ${line.artworkName}`] : []),
    ]),
    "",
    `Subtotal: ${formatINR(totals.subtotal)}`,
    `Total Saved vs Market Rates: ${formatINR(totals.savings)}`,
    progress.currentTier ? `Unlocked Reward: ${progress.currentTier.label}` : "",
    "Please confirm GST invoice & Hyderabad / courier delivery timeline.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex h-full w-[min(100vw,430px)] flex-col gap-0 overflow-hidden p-0 sm:max-w-md">
        <SheetHeader className="border-b border-brand-border p-5 pr-14 text-left">
          <SheetTitle className="font-heading text-xl font-black text-brand-secondary">
            Your Cart ({totals.itemCount})
          </SheetTitle>
          <SheetDescription className="text-xs">
            {totals.itemCount
              ? "Review quantities & unlock bulk rewards."
              : "Add products to prepare your GST quote & order."}
          </SheetDescription>

          {/* Live Tier Unlock Progress Bar */}
          <div className="mt-3 rounded-xl border border-brand-border bg-brand-tint p-3">
            <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 text-brand-primary">
                <Trophy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {progress.nextTier
                  ? `Add ${formatINR(progress.remaining)} more for ${progress.nextTier.label}!`
                  : "All Reward Tiers Unlocked!"}
              </span>
              <span className="shrink-0 tabular-nums text-brand-secondary">
                {progress.percent}%
              </span>
            </div>

            <div className="relative mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white ring-1 ring-brand-border">
              <div
                className="h-full rounded-full bg-brand-primary transition-all duration-500 ease-out"
                style={{ width: `${progress.percent}%` }}
              />
            </div>

            <div className="mt-2 grid grid-cols-3 gap-1 text-center">
              {REWARD_TIERS.map((tier) => {
                const unlocked = totals.subtotal >= tier.threshold;
                return (
                  <span
                    key={tier.id}
                    className={cn(
                      "rounded-md px-1 py-0.5 text-[10px] font-bold leading-tight",
                      unlocked
                        ? "bg-brand-accent text-brand-accent-foreground"
                        : "bg-white text-brand-muted ring-1 ring-brand-border",
                    )}
                  >
                    {unlocked ? "✓ " : ""}
                    {tier.shortLabel}
                  </span>
                );
              })}
            </div>
          </div>
        </SheetHeader>

        {items.length ? (
          <ul className="flex-1 divide-y divide-brand-border overflow-y-auto px-5">
            {items.map(({ line, product, pricing }, index) => (
              <li
                key={`${line.slug}-${line.materialType ?? ""}-${line.printMethod ?? ""}-${line.artworkName ?? ""}-${line.customisation ?? ""}-${index}`}
                className="flex gap-3 py-4"
              >
                <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-brand-border bg-[#F6F7F9]">
                  <ProductImage
                    slug={product.slug}
                    name={product.name}
                    sizes="80px"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <a
                    href={`/products/${product.slug}`}
                    className="line-clamp-1 text-sm font-bold text-brand-text hover:text-brand-primary"
                    onClick={() => onOpenChange(false)}
                  >
                    {product.name}
                  </a>
                  <p className="mt-0.5 text-[11px] text-brand-muted">
                    {line.qty} pcs
                    {line.printMethod ? ` • ${line.printMethod}` : ""}
                  </p>
                  {line.customisation ? (
                    <p className="mt-0.5 truncate text-[11px] font-medium text-brand-secondary">
                      {line.customisation}
                    </p>
                  ) : null}
                  {line.artworkName ? (
                    <p className="mt-0.5 truncate text-[11px] text-brand-muted">
                      File: {line.artworkName}
                    </p>
                  ) : null}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="inline-flex h-8 items-center rounded-md border border-brand-border bg-white">
                      <button
                        type="button"
                        onClick={() => changeQuantity(line, -1)}
                        disabled={line.qty <= product.minQty}
                        aria-label={`Decrease ${product.name} quantity`}
                        className="flex h-8 w-8 items-center justify-center rounded-l-md hover:bg-brand-tint disabled:opacity-40"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-9 px-1 text-center text-xs font-bold tabular-nums">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeQuantity(line, 1)}
                        aria-label={`Increase ${product.name} quantity`}
                        className="flex h-8 w-8 items-center justify-center rounded-r-md hover:bg-brand-tint"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    {pricing ? (
                      <div className="text-right leading-tight">
                        <span className="block text-sm font-extrabold text-brand-primary">
                          {formatINR(pricing.amount)}
                        </span>
                        <del className="text-[10px] text-brand-muted">
                          {formatINR(pricing.marketPrice)}
                        </del>
                      </div>
                    ) : (
                      <span className="text-xs font-semibold text-brand-muted">
                        Quote
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeLine(line)}
                  className="self-start rounded-md p-1.5 text-brand-muted hover:bg-brand-tint hover:text-destructive"
                  aria-label={`Remove ${product.name} from cart`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="mb-3 h-10 w-10 text-brand-muted" />
            <p className="font-bold text-brand-text">Your cart is empty</p>
            <p className="mt-1 text-xs text-brand-muted">
              Try the Live Logo Studio or build a custom kit to unlock perks.
            </p>
          </div>
        )}

        <div className="space-y-2.5 border-t border-brand-border bg-white p-5">
          {items.length ? (
            <>
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-bold text-brand-text">Estimated Subtotal</span>
                <span className="font-heading text-xl font-black text-brand-secondary">
                  {formatINR(totals.subtotal)}
                </span>
              </div>
              {totals.savings > 0 ? (
                <div className="rounded-lg bg-brand-accent/25 px-3 py-2 text-center text-xs font-extrabold text-brand-text">
                  Total You Save: {formatINR(totals.savings)} vs Market Rates
                </div>
              ) : null}
              <a
                href={whatsappUrl(checkoutWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0D7A3E] px-4 text-center text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#096030] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Checkout / GST Invoice via WhatsApp
              </a>
              <a
                href="/cart"
                onClick={() => onOpenChange(false)}
                className="block text-center text-xs font-bold text-brand-primary hover:underline"
              >
                Open full cart page →
              </a>
            </>
          ) : (
            <a
              href="/kit-builder"
              onClick={() => onOpenChange(false)}
              className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-brand-primary px-4 text-sm font-extrabold text-white hover:bg-brand-primary-dark"
            >
              Launch Kit Builder
            </a>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
