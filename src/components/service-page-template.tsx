import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { SITE_CONTACT, buildQuoteMessage, whatsappUrl } from "@/data/site";
import { getResponsiveImageProps } from "@/lib/images";

type FAQ = { q: string; a: string };

type Props = {
  title: string;
  description: string;
  h1: string;
  tagline: string;
  introImage: string;
  contentHtml: string;
  features: string[];
  faqs: FAQ[];
  canonicalUrl: string;
};

type QuoteData = {
  name: string;
  phone: string;
  email: string;
  product: string;
  quantity: string;
  customisation: string;
  message: string;
};

export function ServicePageTemplate({ title, h1, tagline, introImage, canonicalUrl }: Props) {
  const [quoteData, setQuoteData] = useState<QuoteData>({
    name: "",
    phone: "",
    email: "",
    product: h1,
    quantity: "",
    customisation: "",
    message: "",
  });
  const [whatsappMessage, setWhatsappMessage] = useState("");

  const updateQuote = (field: keyof QuoteData, value: string) => {
    setQuoteData((current) => ({ ...current, [field]: value }));
    setWhatsappMessage("");
  };

  const submitQuote = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setWhatsappMessage(buildQuoteMessage(quoteData));
  };

  return (
    <div className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": canonicalUrl,
            url: canonicalUrl,
            name: title,
            description: `${h1} from Suriyan Prints in Hyderabad. Share your quantity and customisation requirements to request a quote.`,
            isPartOf: {
              "@type": "WebSite",
              name: "Suriyan Prints",
              url: "https://www.suriyanprints.com/",
            },
          }),
        }}
      />

      <section className="border-b border-border bg-muted/50 py-12 md:py-20">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              {tagline}
            </p>
            <h1 className="text-3xl font-black leading-tight tracking-tight md:text-5xl">
              {h1}
            </h1>
            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
              Tell us what you need, how many items you are considering, and
              what customisation you have in mind. We will confirm available
              options and pricing in a quote.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#quote"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground hover:bg-primary/90"
              >
                Request a Quote <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={whatsappUrl(`Hi Suriyan Prints, I'm enquiring about ${h1}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3 font-bold hover:bg-muted"
              >
                <MessageCircle className="h-4 w-4 text-primary" />
                WhatsApp
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            <img
              {...getResponsiveImageProps(introImage)}
              alt={h1}
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
              decoding="async"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section id="quote" className="container-page scroll-mt-32 py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <aside className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-xl font-bold">Talk through your requirements</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Your quote depends on the product, quantity, and requested
              customisation. Delivery details can be discussed with the team.
            </p>
            <a
              href={`tel:${SITE_CONTACT.phoneTel}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold hover:text-primary"
            >
              <Phone className="h-4 w-4 text-primary" />
              {SITE_CONTACT.phone}
            </a>
            <p className="mt-3 text-xs text-muted-foreground">
              The form prepares a WhatsApp message; it does not place an order.
            </p>
          </aside>

          <form
            onSubmit={submitQuote}
            className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-card md:p-8"
          >
            <h2 className="text-xl font-bold">Request a Quote</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Name
                <input
                  required
                  autoComplete="name"
                  value={quoteData.name}
                  onChange={(event) => updateQuote("name", event.target.value)}
                  className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal"
                />
              </label>
              <label className="text-sm font-semibold">
                Phone number
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  pattern="\+?[0-9]{10,15}"
                  title="Enter a valid phone number."
                  value={quoteData.phone}
                  onChange={(event) => updateQuote("phone", event.target.value)}
                  className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal"
                />
              </label>
              <label className="text-sm font-semibold">
                Email
                <input
                  required
                  type="email"
                  autoComplete="email"
                  value={quoteData.email}
                  onChange={(event) => updateQuote("email", event.target.value)}
                  className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal"
                />
              </label>
              <label className="text-sm font-semibold">
                Product required
                <input
                  required
                  value={quoteData.product}
                  onChange={(event) => updateQuote("product", event.target.value)}
                  className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal"
                />
              </label>
            </div>
            <label className="block text-sm font-semibold">
              Quantity
              <input
                required
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                value={quoteData.quantity}
                onChange={(event) => updateQuote("quantity", event.target.value)}
                className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal"
              />
            </label>
            <label className="block text-sm font-semibold">
              Customisation details
              <textarea
                required
                rows={3}
                value={quoteData.customisation}
                onChange={(event) => updateQuote("customisation", event.target.value)}
                placeholder="Share design, colours, sizes, or placement requirements."
                className="mt-2 w-full resize-y rounded-lg border border-input bg-background px-3 py-3 font-normal"
              />
            </label>
            <label className="block text-sm font-semibold">
              Additional message <span className="font-normal text-muted-foreground">(optional)</span>
              <textarea
                rows={2}
                value={quoteData.message}
                onChange={(event) => updateQuote("message", event.target.value)}
                className="mt-2 w-full resize-y rounded-lg border border-input bg-background px-3 py-3 font-normal"
              />
            </label>
            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground hover:bg-primary/90"
            >
              Prepare WhatsApp enquiry <ArrowRight className="h-4 w-4" />
            </button>
            {whatsappMessage ? (
              <div role="status" className="rounded-xl bg-primary/5 p-4 text-sm">
                <p className="font-semibold">Your enquiry is ready to send.</p>
                <a
                  href={whatsappUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 font-semibold text-primary underline"
                >
                  Open WhatsApp <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ) : null}
          </form>
        </div>
        <div className="mt-8 text-center">
          <a href="/products" className="text-sm font-semibold text-primary hover:underline">
            Browse all products
          </a>
        </div>
      </section>
    </div>
  );
}
