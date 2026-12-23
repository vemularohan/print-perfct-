import type { Product } from "@/data/products";
import { formatINR, getProductPrice } from "@/data/catalog";
import { ProductImage } from "@/components/product-image";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
  size?: "default" | "large";
  isClone?: boolean;
};

export function ProductCard({ product, size = "default", isClone = false }: Props) {
  const isLarge = size === "large";
  const pricing = product.price
    ? getProductPrice(product, product.price.quantity)
    : null;

  return (
    <a
      href={`/products/${product.slug}`}
      tabIndex={isClone ? -1 : undefined}
      aria-hidden={isClone || undefined}
      className={cn(
        "group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-brand-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/50 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
        isLarge ? "rounded-2xl" : "",
      )}
    >
      <div className="relative w-full overflow-hidden">
        <ProductImage
          slug={product.slug}
          name={product.name}
          imageClassName="transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 76vw, (max-width: 1024px) 248px, 264px"
        />
        {product.price && pricing ? (
          <>
            <span className="absolute left-2 top-2 rounded-full bg-brand-accent px-2.5 py-1 text-[11px] font-bold text-brand-text shadow-sm">
              Save {pricing.discountPercent}%
            </span>
            <span className="absolute bottom-2 left-2 rounded-md bg-brand-primary px-2.5 py-1.5 text-xs font-extrabold text-brand-primary-foreground shadow-sm">
              BUY {product.price.quantity} @ {formatINR(product.price.amount)}
            </span>
          </>
        ) : null}
      </div>

      <div className={cn("flex flex-1 flex-col gap-2.5 p-3.5 sm:p-4", isLarge ? "sm:p-5" : "")}>
        <div className="min-h-[3rem]">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-muted">
            {product.subCategory}
          </p>
          <h3
            className={cn(
              "mt-1 line-clamp-2 min-h-[2.5rem] font-bold leading-5 text-brand-text",
              isLarge ? "text-lg" : "text-sm sm:text-base",
            )}
          >
            {product.name}
          </h3>
        </div>
        {product.price ? (
          <div className="flex min-h-6 flex-wrap items-center gap-x-2 gap-y-1 text-xs">
            <span className="font-semibold text-brand-text">Our Price {formatINR(product.price.amount)}</span>
            <span className="text-brand-muted">
              Market Price <del className="ml-1">{formatINR(product.price.marketPrice)}</del>
            </span>
          </div>
        ) : (
          <p className="min-h-6 text-xs font-semibold text-brand-muted">Custom quote</p>
        )}
        <span className="mt-auto inline-flex min-h-9 items-center gap-1 text-sm font-bold text-brand-text group-hover:underline group-hover:decoration-brand-secondary group-hover:decoration-2 group-hover:underline-offset-4">
          Customize <span aria-hidden="true" className="text-brand-secondary">→</span>
        </span>
      </div>
    </a>
  );
}
