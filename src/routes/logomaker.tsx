import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Palette } from "lucide-react";
import { CATALOG } from "@/data/catalog";
import { whatsappUrl } from "@/data/site";

export const Route = createFileRoute("/logomaker")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.suriyanprints.com/logomaker" }],
    meta: [
      { title: "Design Brief Builder | Suriyan Prints" },
      {
        name: "description",
        content:
          "Create a simple design brief for custom printed products and send it to Suriyan Prints for a design enquiry.",
      },
    ],
  }),
  component: DesignBriefBuilder,
});

function DesignBriefBuilder() {
  const [brandName, setBrandName] = useState("");
  const [product, setProduct] = useState(CATALOG[0].name);
  const [color, setColor] = useState("Navy");
  const [details, setDetails] = useState("");
  const [preparedMessage, setPreparedMessage] = useState("");

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPreparedMessage(
      [
        "Hi Suriyan Prints, I'd like help preparing a design for a custom product.",
        `Brand or organisation: ${brandName.trim()}`,
        `Product: ${product}`,
        `Preferred colour: ${color}`,
        details.trim() ? `Design notes: ${details.trim()}` : "",
        "Please confirm design options, pricing, and production availability.",
      ]
        .filter(Boolean)
        .join("\n"),
    );
  };

  return (
    <div>
      <header className="border-b border-border bg-muted/40 py-10 md:py-14">
        <div className="container-page max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
            Design support
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Start a design brief
          </h1>
          <p className="mt-3 max-w-2xl leading-6 text-muted-foreground">
            Share a few details about your brand and product. This tool prepares
            an enquiry for WhatsApp; it does not generate final artwork or a
            production proof.
          </p>
        </div>
      </header>

      <section className="container-page grid gap-8 py-8 md:py-12 lg:grid-cols-[1fr_0.85fr]">
        <form
          onSubmit={submit}
          className="space-y-5 rounded-xl border border-border bg-card p-5 shadow-card sm:p-7"
        >
          <label className="block text-sm font-semibold">
            Brand or organisation name
            <input
              required
              maxLength={100}
              value={brandName}
              onChange={(event) => {
                setBrandName(event.target.value);
                setPreparedMessage("");
              }}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 font-normal"
            />
          </label>
          <label className="block text-sm font-semibold">
            Product
            <select
              value={product}
              onChange={(event) => {
                setProduct(event.target.value);
                setPreparedMessage("");
              }}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 font-normal"
            >
              {CATALOG.map((item) => (
                <option key={item.slug} value={item.name}>{item.name}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Preferred colour
            <select
              value={color}
              onChange={(event) => {
                setColor(event.target.value);
                setPreparedMessage("");
              }}
              className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 font-normal"
            >
              {["Navy", "Blue", "Black", "White", "Red", "Green", "Other"].map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-semibold">
            Design notes
            <textarea
              rows={4}
              maxLength={1000}
              value={details}
              onChange={(event) => {
                setDetails(event.target.value);
                setPreparedMessage("");
              }}
              placeholder="Describe the look, placement, or design details you have in mind."
              className="mt-1.5 w-full resize-y rounded-lg border border-input bg-background px-3 py-2 font-normal"
            />
          </label>
          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Prepare design enquiry <ArrowRight className="h-4 w-4" />
          </button>
          {preparedMessage ? (
            <div role="status" className="rounded-lg border border-border bg-muted/50 p-4">
              <p className="text-sm font-semibold">Your design brief is ready.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Review and send it to the team in WhatsApp.
              </p>
              <a
                href={whatsappUrl(preparedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-10 items-center justify-center rounded-lg border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Continue to WhatsApp
              </a>
            </div>
          ) : null}
        </form>

        <aside className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 text-primary">
            <Palette className="h-5 w-5" />
            <h2 className="font-bold">Brief preview</h2>
          </div>
          <div
            className="mt-5 flex min-h-52 flex-col items-center justify-center rounded-lg border border-border bg-muted p-6 text-center"
            aria-live="polite"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {product}
            </span>
            <span className="mt-3 max-w-full break-words text-2xl font-black text-primary">
              {brandName.trim() || "Your brand"}
            </span>
            <span className="mt-2 text-sm text-muted-foreground">
              Preferred colour: {color}
            </span>
          </div>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            This is a text preview of your brief, not a generated logo or final
            artwork. The team can discuss design options after receiving your
            enquiry.
          </p>
          <a href="/products" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Browse the catalogue <ArrowRight className="h-4 w-4" />
          </a>
        </aside>
      </section>
    </div>
  );
}
