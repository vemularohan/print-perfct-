import { useState } from "react";
import type { Product } from "@/data/products";
import { formatINR, getProductPrice } from "@/data/catalog";
import { ProductImage } from "@/components/product-image";
import { addCartLine } from "@/lib/cart";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
  size?: "default" | "large";
  isClone?: boolean;
};

export function ProductCard({ product, isClone = false }: Props) {
  const [added, setAdded] = useState(false);
  const pricing = product.price
    ? getProductPrice(product, product.price.quantity)
    : null;

  const tagLabel = product.price
    ? product.price.quantity > 1
      ? `${product.price.quantity} PCS`
      : `-${pricing?.discountPercent ?? 20}%`
    : "BULK";

  const handleQuickAdd = () => {
    addCartLine({
      slug: product.slug,
      qty: product.minQty,
      materialType: product.options.materialTypes[0] ?? "",
      printMethod: product.options.printMethods[0] ?? "",
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article
      aria-hidden={isClone || undefined}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[4px] border border-[#E5E2DC] bg-white transition-colors duration-200 hover:border-[#111318]"
    >
      <a
        href={`/products/${product.slug}`}
        tabIndex={isClone ? -1 : undefined}
        className="relative block w-full overflow-hidden border-b border-[#E5E2DC] bg-white"
      >
        <ProductImage
          slug={product.slug}
          name={product.name}
          imageClassName="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 240px"
        />
        <span
          className={cn(
            "absolute left-2 top-2 rounded-[2px] px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide",
            product.price && product.price.quantity > 1
              ? "bg-[#111318] text-white"
              : "bg-brand-primary text-white",
          )}
        >
          {tagLabel}
        </span>
      </a>

      <div className="flex flex-1 flex-col gap-2 p-3">
        <a
          href={`/products/${product.slug}`}
          tabIndex={isClone ? -1 : undefined}
          className="min-w-0"
        >
          <h3
            title={product.name}
            className="line-clamp-2 min-h-[2.4rem] text-[13px] font-medium leading-snug text-[#111318] transition-colors group-hover:text-brand-primary sm:text-sm"
          >
            {product.name}
          </h3>
        </a>

        <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 font-mono text-xs">
          {product.price ? (
            <>
              <span className="text-[13px] font-semibold text-[#111318] sm:text-sm">
                {formatINR(product.price.amount)}
              </span>
              <del className="text-[11px] font-normal text-[#5A606B]">
                {formatINR(product.price.marketPrice)}
              </del>
              <span className="text-[10px] text-[#5A606B]">
                / {product.price.quantity === 1 ? "pc" : `${product.price.quantity} pcs`}
              </span>
            </>
          ) : (
            <span className="text-[11px] font-semibold uppercase text-[#5A606B]">
              Custom Quote
            </span>
          )}
        </div>

        <button
          type="button"
          tabIndex={isClone ? -1 : undefined}
          onClick={handleQuickAdd}
          className={cn(
            "mt-auto inline-flex min-h-[36px] w-full items-center justify-center rounded-[3px] border font-mono text-[11px] font-semibold uppercase tracking-wide transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary",
            added
              ? "border-[#031A3E] bg-[#031A3E] text-white"
              : "border-[#D4CFC5] bg-[#F9F7F3] text-[#111318] hover:border-[#111318] hover:bg-[#111318] hover:text-white md:bg-white md:group-hover:border-[#111318]",
          )}
        >
          {added ? "✓ Added" : "+ Add"}
        </button>
      </div>
    </article>
  );
}
