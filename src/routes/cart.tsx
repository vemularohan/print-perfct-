import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatINR } from "@/data/catalog";
import { getProduct } from "@/data/products";
import {
  getCartLinePricing,
  loadCart,
  saveCart,
  type CartLine,
} from "@/lib/cart";
import { whatsappUrl } from "@/data/site";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Quote List | Suriyan Prints" },
      { name: "robots", content: "noindex,follow" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const [lines, setLines] = useState<CartLine[]>(() => loadCart());
  const items = lines.flatMap((line) => {
    const product = getProduct(line.slug);
    return product
      ? [{ line, product, pricing: getCartLinePricing(line) }]
      : [];
  });
  const pricedSubtotal = items.reduce(
    (total, item) => total + (item.pricing?.amount ?? 0),
    0,
  );
  const quoteOnlyCount = items.filter((item) => item.pricing === null).length;

  const persist = (next: CartLine[]) => {
    setLines(next);
    saveCart(next);
  };

  const updateQuantity = (line: CartLine, change: number) => {
    const product = getProduct(line.slug);
    if (!product) return;
    persist(
      lines.map((item) =>
        item === line
          ? {
              ...item,
              qty: Math.max(
                item.qty + change * product.quantityStep,
                product.minQty,
              ),
            }
          : item,
      ),
    );
  };

  const remove = (line: CartLine) => {
    persist(lines.filter((item) => item !== line));
  };

  const quoteMessage = [
    "Hi Suriyan Prints, I'd like a quote for these products:",
    "",
    ...items.flatMap(({ line, product, pricing }) => [
      `- ${product.name}`,
      `  Quantity: ${line.qty} pcs`,
      ...(product.price && pricing
        ? [
            `  Rate: ${formatINR(product.price.amount)} per ${product.price.quantity} ${product.price.quantity === 1 ? "piece" : "pieces"}`,
            `  Estimated total: ${formatINR(pricing.amount)}`,
          ]
        : ["  Rate: Quote required"]),
      ...(line.materialType ? [`  Product type/material: ${line.materialType}`] : []),
      ...(line.printMethod ? [`  Print method: ${line.printMethod}`] : []),
      ...(line.artworkName
        ? [`  Artwork filename: ${line.artworkName} (I will share the file in WhatsApp)`]
        : []),
      ...(line.embroidery ? ["  Embroidery requested"] : []),
      ...(line.customisation ? [`  Customisation: ${line.customisation}`] : []),
    ]),
    "",
    "Please confirm available options, pricing, minimum quantity, and delivery details.",
  ].join("\n");

  if (!items.length) {
    return (
      <div className="container-page py-20 text-center md:py-28">
        <ShoppingBag className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
        <h1 className="text-3xl font-black">Your quote list is empty</h1>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          Browse products and add the items you want to ask Suriyan Prints about.
        </p>
        <a
          href="/products"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Browse products
        </a>
      </div>
    );
  }

  return (
    <div className="container-page py-8 md:py-12">
      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
          Enquiry basket
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
          Your quote list
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          This is an enquiry list, not an order. Send it to confirm availability,
          customisation, pricing, minimum quantities, and delivery details.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <ul className="space-y-3">
          {items.map(({ line, product, pricing }) => (
            <li
              key={`${line.slug}-${line.materialType ?? ""}-${line.printMethod ?? ""}-${line.artworkName ?? ""}-${line.customisation ?? ""}`}
              className="flex gap-3 rounded-xl border border-border bg-card p-3 sm:gap-4 sm:p-4"
            >
              <img
                src={product.image}
                alt=""
                className="h-20 w-20 shrink-0 rounded-lg bg-muted object-cover sm:h-24 sm:w-24"
                loading="lazy"
                decoding="async"
                width="96"
                height="96"
              />
              <div className="min-w-0 flex-1">
                <a href={`/products/${product.slug}`} className="font-bold hover:text-primary">
                  {product.name}
                </a>
                <p className="mt-1 text-sm text-muted-foreground">
                  Quantity: {line.qty} pcs
                  {line.materialType ? ` · ${line.materialType}` : ""}
                  {line.printMethod ? ` · ${line.printMethod}` : ""}
                </p>
                {pricing ? (
                  <p className="mt-2 text-sm font-bold">
                    Estimated total: {formatINR(pricing.amount)}
                  </p>
                ) : (
                  <p className="mt-2 text-sm font-semibold text-muted-foreground">
                    Price on request
                  </p>
                )}
                {line.artworkName ? (
                  <p className="mt-1 break-all text-xs text-muted-foreground">
                    Artwork: {line.artworkName} (share in WhatsApp)
                  </p>
                ) : null}
                {line.customisation ? (
                  <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">
                    {line.customisation}
                  </p>
                ) : null}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex min-h-10 items-center rounded-lg border border-border">
                    <button
                      type="button"
                      onClick={() => updateQuantity(line, -1)}
                      disabled={line.qty <= product.minQty}
                      className="rounded-l-lg p-2 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label={`Decrease ${product.name} quantity`}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-10 px-2 text-center text-sm" aria-live="polite">
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(line, 1)}
                      className="rounded-r-lg p-2 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                      aria-label={`Increase ${product.name} quantity`}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(line)}
                    className="inline-flex min-h-10 items-center gap-1 rounded px-2 text-sm text-muted-foreground hover:bg-muted hover:text-destructive"
                    aria-label={`Remove ${product.name} from quote list`}
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-xl border border-border bg-card p-5 lg:sticky lg:top-36">
          <h2 className="text-xl font-bold">Request your quote</h2>
          <div className="mt-4 rounded-lg bg-muted/50 p-3 text-sm">
            {pricedSubtotal > 0 ? (
              <p className="flex justify-between gap-3 font-bold">
                <span>Estimated subtotal</span>
                <span>{formatINR(pricedSubtotal)}</span>
              </p>
            ) : (
              <p className="font-bold">Pricing confirmed in your quote</p>
            )}
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {quoteOnlyCount
                ? `${quoteOnlyCount} quote-only ${quoteOnlyCount === 1 ? "item is" : "items are"} excluded. GST is confirmed in your quote.`
                : "GST and delivery are confirmed in your quote."}
            </p>
          </div>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Send your list through WhatsApp. You can add contact details and any
            other requirements in the message.
          </p>
          <a
            href={whatsappUrl(quoteMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-primary px-4 py-3 text-center font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Send quote request on WhatsApp
          </a>
          <a
            href="/products"
            className="mt-3 block min-h-10 py-2 text-center text-sm font-semibold text-primary hover:underline"
          >
            Continue browsing
          </a>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">
            No order is placed and no payment is taken until details are confirmed.
          </p>
        </aside>
      </div>
    </div>
  );
}
