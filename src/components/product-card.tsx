import { useState } from "react";
import { Check, Plus } from "lucide-react";
import type { Product } from "@/data/products";
import { formatINR, getProductPrice } from "@/data/catalog";
import { ProductImage } from "@/components/product-image";
import { addCartLine } from "@/lib/cart";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
  size?: "default" | "large";
  isClone?: boolean;
  showQuickAdd?: boolean;
};

export function ProductCard({
  product,
  size = "default",
  isClone = false,
  showQuickAdd = true,
}: Props) {
  const isLarge = size === "large";
  const [added, setAdded] = useState(false);
  const pricing = product.price
    ? getProductPrice(product, product.price.quantity)
    : null;

  const badgeLabel = product.price
    ? `BUY ${product.price.quantity} @ ${formatINR(product.price.amount)}`
    : "CUSTOM QUOTE";
  const mobileBadgeLabel = product.price
    ? product.price.quantity > 1
      ? `${formatINR(product.price.amount)} / ${product.price.quantity}`
      : formatINR(product.price.amount)
    : "QUOTE";

  const handleQuickAdd = () => {
    addCartLine({
      slug: product.slug,
      qty: product.minQty,
      materialType: product.options.materialTypes[0] ?? "",
      printMethod: product.options.printMethods[0] ?? "",
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article
      aria-hidden={isClone || undefined}
      className={cn(
        "group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-brand-border bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:shadow-lg",
        isLarge ? "rounded-2xl" : "",
      )}
    >
      <a
        href={`/products/${product.slug}`}
        tabIndex={isClone ? -1 : undefined}
        className="relative block w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-primary"
      >
        <ProductImage
          slug={product.slug}
          name={product.name}
          imageClassName="transition-transform duration-200 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 240px"
        />
        {product.price && pricing ? (
          <span className="absolute left-1.5 top-1.5 rounded-full bg-brand-accent px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-brand-accent-foreground shadow-sm sm:left-2 sm:top-2 sm:px-2.5 sm:text-[11px]">
            Save ~{pricing.discountPercent}%
          </span>
        ) : (
          <span className="absolute left-1.5 top-1.5 rounded-full bg-brand-secondary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm sm:left-2 sm:top-2 sm:px-2.5">
            Bulk Order
          </span>
        )}
        <span
          className={cn(
            "absolute bottom-1.5 left-1.5 rounded-md px-2 py-0.5 text-[11px] font-extrabold tracking-tight shadow-sm sm:bottom-2 sm:left-2 sm:px-2.5 sm:py-1 sm:text-xs",
            product.price
              ? "bg-brand-primary text-brand-primary-foreground"
              : "bg-brand-secondary text-white",
          )}
        >
          <span className="sm:hidden">{mobileBadgeLabel}</span>
          <span className="hidden sm:inline">{badgeLabel}</span>
        </span>
      </a>

      <div className={cn("flex flex-1 flex-col gap-1.5 p-2.5 sm:gap-2 sm:p-3", isLarge ? "sm:p-4" : "")}>
        <a
          href={`/products/${product.slug}`}
          tabIndex={isClone ? -1 : undefined}
          className="min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
        >
          <p className="truncate text-[10px] font-bold uppercase tracking-wider text-brand-muted">
            {product.subCategory}
          </p>
          <h3
            title={product.name}
            className={cn(
              "mt-0.5 line-clamp-2 min-h-[2rem] font-bold leading-4 text-brand-text transition-colors duration-200 group-hover:text-brand-primary sm:min-h-[2.5rem] sm:leading-5",
              isLarge ? "text-base sm:text-lg" : "text-xs sm:text-sm",
            )}
          >
            {product.name}
          </h3>
        </a>

        <div className="flex min-h-[1.2rem] flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[11px] sm:text-xs">
          {product.price ? (
            <>
              <span className="font-extrabold text-brand-text">
                {formatINR(product.price.amount)}
              </span>
              <del className="text-[10px] font-medium text-brand-muted sm:text-[11px]">
                {formatINR(product.price.marketPrice)}
              </del>
            </>
          ) : (
            <span className="text-[11px] font-semibold text-brand-muted">
              Bulk quote
            </span>
          )}
        </div>

        <div className="mt-auto flex flex-col gap-1.5 pt-1 sm:flex-row sm:items-center">
          {showQuickAdd ? (
            <button
              type="button"
              tabIndex={isClone ? -1 : undefined}
              onClick={handleQuickAdd}
              className={cn(
                "inline-flex min-h-[36px] w-full items-center justify-center gap-1 rounded-lg border px-2 text-xs font-bold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary sm:flex-1",
                added
                  ? "border-[#0D7A3E] bg-[#0D7A3E] text-white"
                  : "border-brand-border bg-white text-brand-text hover:border-brand-primary hover:bg-brand-tint hover:text-brand-primary",
              )}
            >
              {added ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Added
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add
                </>
              )}
            </button>
          ) : null}
          <a
            href={`/products/${product.slug}`}
            tabIndex={isClone ? -1 : undefined}
            className={cn(
              "inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1 rounded-lg bg-brand-primary px-2.5 text-xs font-bold text-brand-primary-foreground transition-colors duration-200 hover:bg-brand-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary",
              !showQuickAdd ? "w-full" : "w-full sm:w-auto",
            )}
          >
            Customize <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </article>
  );
}
