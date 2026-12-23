import { useEffect, useState } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatINR } from "@/data/catalog";
import { getProduct } from "@/data/products";
import {
  getCartLinePricing,
  loadCart,
  saveCart,
  type CartLine,
} from "@/lib/cart";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function QuoteCartDrawer({ open, onOpenChange }: Props) {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    const update = () => setLines(loadCart());
    update();
    window.addEventListener("storage", update);
    window.addEventListener("suriyan-cart-change", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("suriyan-cart-change", update);
    };
  }, []);

  const removeLine = (line: CartLine) => {
    const next = lines.filter((item) => item !== line);
    setLines(next);
    saveCart(next);
  };

  const changeQuantity = (line: CartLine, change: number) => {
    const product = getProduct(line.slug);
    if (!product) return;
    const next = lines.map((item) =>
      item === line
        ? {
            ...item,
            qty: Math.max(
              product.minQty,
              item.qty + change * product.quantityStep,
            ),
          }
        : item,
    );
    setLines(next);
    saveCart(next);
  };

  const items = lines.flatMap((line) => {
    const product = getProduct(line.slug);
    return product
      ? [{ line, product, pricing: getCartLinePricing(line) }]
      : [];
  });
  const itemCount = items.reduce((total, item) => total + item.line.qty, 0);
  const pricedSubtotal = items.reduce(
    (total, item) => total + (item.pricing?.amount ?? 0),
    0,
  );
  const quoteOnlyCount = items.filter((item) => item.pricing === null).length;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex h-full w-[min(100vw,420px)] flex-col gap-0 overflow-y-auto p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-6 pr-14 text-left">
          <SheetTitle>Your quote list</SheetTitle>
          <SheetDescription>
            {itemCount
              ? `${itemCount} ${itemCount === 1 ? "item" : "items"} saved for an enquiry.`
              : "Add products to prepare a quote enquiry."}
          </SheetDescription>
        </SheetHeader>

        {items.length ? (
          <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
            {items.map(({ line, product, pricing }) => (
              <li
                key={`${line.slug}-${line.materialType ?? ""}-${line.printMethod ?? ""}-${line.artworkName ?? ""}-${line.customisation ?? ""}-${Boolean(line.embroidery)}`}
                className="flex gap-3 py-5"
              >
                <img
                  src={product.image}
                  alt=""
                  className="h-16 w-16 shrink-0 rounded-lg bg-muted object-cover"
                  loading="lazy"
                />
                <div className="min-w-0 flex-1">
                  <a
                    href={`/products/${product.slug}`}
                    className="font-semibold hover:text-primary"
                    onClick={() => onOpenChange(false)}
                  >
                    {product.name}
                  </a>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Quantity: {line.qty} pcs
                    {line.materialType ? ` · ${line.materialType}` : ""}
                  </p>
                  {line.printMethod ? (
                    <p className="text-sm text-muted-foreground">
                      {line.printMethod}
                    </p>
                  ) : null}
                  {line.artworkName ? (
                    <p className="mt-1 break-all text-xs text-muted-foreground">
                      Artwork: {line.artworkName}
                    </p>
                  ) : null}
                  {pricing ? (
                    <p className="mt-1 text-sm font-bold">
                      {formatINR(pricing.amount)}
                      <span className="ml-1 text-xs font-normal text-muted-foreground">
                        estimated
                      </span>
                    </p>
                  ) : (
                    <p className="mt-1 text-sm font-semibold text-muted-foreground">
                      Price on request
                    </p>
                  )}
                  <div className="mt-2 inline-flex min-h-9 items-center rounded-md border border-border">
                    <button
                      type="button"
                      onClick={() => changeQuantity(line, -1)}
                      disabled={line.qty <= product.minQty}
                      aria-label={`Decrease ${product.name} quantity`}
                      className="flex h-9 w-9 items-center justify-center rounded-l-md hover:bg-muted disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-10 px-2 text-center text-xs">
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => changeQuantity(line, 1)}
                      aria-label={`Increase ${product.name} quantity`}
                      className="flex h-9 w-9 items-center justify-center rounded-r-md hover:bg-muted"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeLine(line)}
                  className="self-start rounded p-2 text-muted-foreground hover:bg-muted hover:text-destructive focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  aria-label={`Remove ${product.name} from quote list`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="mb-4 h-10 w-10 text-muted-foreground" />
            <p className="font-semibold">Your quote list is empty</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Browse products and add the items you want to ask about.
            </p>
          </div>
        )}

        <div className="border-t border-border p-6">
          {items.length ? (
            <div className="mb-4 text-sm">
              {pricedSubtotal > 0 ? (
                <p className="flex justify-between gap-3 font-bold">
                  <span>Estimated subtotal</span>
                  <span>{formatINR(pricedSubtotal)}</span>
                </p>
              ) : (
                <p className="font-bold">Pricing confirmed in your quote</p>
              )}
              <p className="mt-1 text-xs text-muted-foreground">
                {quoteOnlyCount
                  ? `${quoteOnlyCount} quote-only ${quoteOnlyCount === 1 ? "item is" : "items are"} excluded. GST is confirmed in your quote.`
                  : "GST and delivery are confirmed in your quote."}
              </p>
            </div>
          ) : null}
          <a
            href={items.length ? "/cart" : "/products"}
            onClick={() => onOpenChange(false)}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-center font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {items.length ? "Review quote list" : "Browse products"}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
