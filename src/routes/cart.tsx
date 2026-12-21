import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { loadCart, saveCart, type CartLine } from "@/lib/cart";
import { whatsappUrl } from "@/data/site";

export const Route = createFileRoute("/cart")({ component: CartPage });

function CartPage() {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => setLines(loadCart()), []);

  const persist = (next: CartLine[]) => {
    setLines(next);
    saveCart(next);
  };

  const items = lines
    .map((line) => ({
      line,
      product: PRODUCTS.find((product) => product.slug === line.slug),
    }))
    .filter(
      (item): item is { line: CartLine; product: (typeof PRODUCTS)[number] } =>
        Boolean(item.product),
    );

  const updateQuantity = (line: CartLine, change: number) => {
    persist(
      lines.map((item) =>
        item === line ? { ...item, qty: Math.max(1, item.qty + change) } : item,
      ),
    );
  };

  const remove = (line: CartLine) => {
    persist(lines.filter((item) => item !== line));
  };

  const quoteMessage = [
    "Hi Suriyan Prints, I'd like a quote for these products:",
    "",
    ...items.flatMap(({ line, product }) => [
      `- ${product.name} x ${line.qty}`,
      ...(line.embroidery ? ["  Embroidery requested"] : []),
      ...(line.customisation ? [`  Customisation: ${line.customisation}`] : []),
    ]),
    "",
    "Please confirm available options, pricing, and delivery details.",
  ].join("\n");

  if (!items.length) {
    return (
      <div className="container-page py-24 text-center">
        <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
        <h1 className="mb-2 text-3xl font-bold">Your quote list is empty</h1>
        <p className="mb-6 text-muted-foreground">
          Browse products and add the items you want to ask about.
        </p>
        <Link
          to="/explore"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page py-10 md:py-14">
      <div className="mb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Enquiry basket
        </p>
        <h1 className="text-3xl font-black md:text-4xl">Your quote list</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This is an enquiry list, not an order. Send it to us to confirm
          availability, customisation, pricing, and delivery details.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          {items.map(({ line, product }) => (
            <article
              key={`${product.slug}-${Boolean(line.embroidery)}-${line.customisation ?? ""}`}
              className="flex gap-4 rounded-2xl border border-border bg-card p-4"
            >
              <img
                src={`/images/${product.slug}.png`}
                alt={product.name}
                className="h-24 w-24 shrink-0 rounded-xl border border-border bg-muted object-cover"
                loading="lazy"
              />
              <div className="min-w-0 flex-1">
                <Link
                  to="/product/$slug"
                  params={{ slug: product.slug }}
                  className="font-bold hover:text-primary"
                >
                  {product.name}
                </Link>
                <p className="mt-1 text-sm text-muted-foreground">
                  {product.subCategory}
                  {line.embroidery ? " · Embroidery requested" : ""}
                </p>
                {line.customisation ? (
                  <p className="mt-2 text-sm text-muted-foreground">
                    {line.customisation}
                  </p>
                ) : null}
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div className="inline-flex items-center rounded-lg border border-border">
                    <button
                      type="button"
                      onClick={() => updateQuantity(line, -1)}
                      className="p-2 hover:bg-muted"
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
                      className="p-2 hover:bg-muted"
                      aria-label={`Increase ${product.name} quantity`}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(line)}
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive"
                    aria-label={`Remove ${product.name} from quote list`}
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-card p-6 shadow-card lg:sticky lg:top-32">
          <h2 className="text-xl font-bold">Request your quote</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Send your list through WhatsApp. You can add your contact details
            and any additional requirements in the message.
          </p>
          <a
            href={whatsappUrl(quoteMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-primary px-5 py-3 text-center font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Send quote request on WhatsApp
          </a>
          <Link
            to="/explore"
            className="mt-4 block text-center text-sm font-semibold text-primary hover:underline"
          >
            Continue browsing
          </Link>
        </aside>
      </div>
    </div>
  );
}
