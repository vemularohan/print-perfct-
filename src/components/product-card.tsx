import { Link } from "@tanstack/react-router";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

type Props = {
  product: Product;
  size?: "default" | "large";
};

export function ProductCard({ product, size = "default" }: Props) {
  const isLarge = size === "large";

  return (
    <Link
      to="/product/$slug"
      params={{ slug: product.slug }}
      className={cn(
        "group flex flex-col rounded-2xl bg-card shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-border/60",
        isLarge ? "hover:-translate-y-1.5" : "hover:-translate-y-0.5 rounded-xl",
      )}
    >
      <div className={cn("relative bg-muted overflow-hidden w-full", isLarge ? "aspect-[4/5] md:aspect-[3/4]" : "aspect-[4/5]")}>
        <img
          src={`/images/${product.slug}.png`}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      
      <div className={cn(isLarge ? "p-5" : "p-4", "flex flex-col flex-1 flex-grow justify-between gap-3 text-left")}>
        <div>
          <h3 className={cn("font-extrabold text-foreground line-clamp-1 mb-1 group-hover:text-primary transition-colors", isLarge ? "text-lg" : "text-base")}>
            {product.name}
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Ask about customisation options and request a quote.
          </p>
        </div>
        <div className="w-full bg-primary/5 group-hover:bg-primary text-primary group-hover:text-primary-foreground font-bold text-[11px] uppercase tracking-wider text-center py-3 rounded-xl transition-all duration-300 mt-2">
          View product & request a quote
        </div>
      </div>
    </Link>
  );
}
