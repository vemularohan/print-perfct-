import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Package,
  Phone,
  Shirt,
  Sparkles,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { SITE_CONTACT, buildQuoteMessage, whatsappUrl } from "@/data/site";
import { PRODUCTS } from "@/data/products";

const Gallery = lazy(() => import("@/components/Gallery"));

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "canonical", href: "https://www.suriyanprints.com/" },
      {
        rel: "preload",
        as: "image",
        href: "/images/event-tshirt-project.jpg",
      },
    ],
    meta: [
      { title: "Custom T-Shirt Printing in Hyderabad | Suriyan Prints" },
      {
        name: "description",
        content:
          "Custom T-shirt printing, apparel, corporate gifts, and promotional merchandise in Hyderabad. Share your quantity and design requirements for a quote.",
      },
      {
        property: "og:title",
        content: "Custom T-Shirt Printing in Hyderabad | Suriyan Prints",
      },
      {
        property: "og:description",
        content:
          "Custom apparel, merchandise, and print solutions in Hyderabad. Tell us what you need and request a quote.",
      },
      { property: "og:url", content: "https://www.suriyanprints.com/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const categories = [
  {
    name: "Custom T-Shirts",
    description: "Printed apparel for teams, events, and businesses.",
    image: "/images/custom-tshirts.png",
    to: "/clothing-bags",
  },
  {
    name: "Corporate Gifts",
    description: "Branded gifts and merchandise for teams and clients.",
    image: "/images/photo-gifts.png",
    to: "/photo-gifts",
  },
  {
    name: "Custom Drinkware",
    description: "Bottles, mugs, and other custom drinkware.",
    image: "/images/water-bottles.png",
    to: "/drinkware",
  },
  {
    name: "Business Stationery",
    description: "Printed stationery for everyday business use.",
    image: "/images/diaries.png",
    to: "/stationery",
  },
  {
    name: "Caps & Bags",
    description: "Customisable caps, bags, and apparel accessories.",
    image: "/images/custom-caps.png",
    to: "/clothing-bags",
  },
  {
    name: "Badges & Lanyards",
    description: "Branded items for events and identification.",
    image: "/images/bumper-stickers.png",
    to: "/labels-stickers",
  },
] as const;

const featuredSlugs = [
  "custom-tshirts",
  "polo-tshirts",
  "sports-jerseys",
  "water-bottles",
];
const featuredProducts = featuredSlugs
  .map((slug) => PRODUCTS.find((product) => product.slug === slug))
  .filter((product) => product !== undefined);

const quoteProducts = [
  "Custom T-Shirts",
  "Polo T-Shirts",
  "Sports Jerseys",
  "Corporate Gifts",
  "Custom Drinkware",
  "Business Stationery",
  "Other",
];

type QuoteData = {
  name: string;
  phone: string;
  email: string;
  product: string;
  quantity: string;
  customisation: string;
  message: string;
};

const initialQuote: QuoteData = {
  name: "",
  phone: "",
  email: "",
  product: "Custom T-Shirts",
  quantity: "",
  customisation: "",
  message: "",
};

function HomePage() {
  const [quoteData, setQuoteData] = useState(initialQuote);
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
      <section
        id="home"
        className="relative isolate overflow-hidden bg-secondary text-white"
      >
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.12),transparent_40%)]" />
        <div className="container-page grid min-h-[560px] items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div className="order-2 max-w-2xl lg:order-1">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold">
              <Sparkles className="h-4 w-4 text-amber-300" />
              Custom printing and corporate gifts in Hyderabad
            </p>
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
              Put your brand on the things people use.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80 md:text-lg">
              Explore custom apparel, corporate gifts, and printed merchandise.
              Share your artwork, quantity, and requirements to get a quote.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Products <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#quote"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-bold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Get a Quote
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/80">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-amber-300" />
                Customisation options
              </span>
              <span className="inline-flex items-center gap-2">
                <Package className="h-4 w-4 text-amber-300" />
                Individual and bulk enquiries
              </span>
            </div>
          </div>
          <div className="order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-none">
            <div className="rounded-[2rem] border border-white/25 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
              <img
                src="/images/event-tshirt-project.jpg"
                alt="Custom event T-shirts printed for a Rotaract club"
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="container-page scroll-mt-28 py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Browse the catalogue
            </p>
            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              Products for your next project
            </h2>
            <p className="mt-3 text-muted-foreground">
              Choose a category to explore available products and customisation
              options.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 font-bold text-primary hover:underline"
          >
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.to}
              className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <h3 className="font-bold group-hover:text-primary">{category.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="services" className="border-y border-border bg-muted/50 py-16 md:py-20">
        <div className="container-page">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              What we offer
            </p>
            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              Printing and customisation
            </h2>
            <p className="mt-3 text-muted-foreground">
              Tell us what you are making, where the design should go, and the
              quantity you need.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Shirt,
                title: "Custom apparel",
                text: "T-shirts, polo shirts, jerseys, and other apparel options.",
              },
              {
                icon: Sparkles,
                title: "Print and embroidery",
                text: "Ask about DTF printing, embroidery, and logo customisation.",
              },
              {
                icon: Package,
                title: "Corporate gifts",
                text: "Explore branded merchandise, drinkware, stationery, and gift sets.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {featuredProducts.length > 0 ? (
        <section className="container-page py-16 md:py-24">
          <div className="mb-10 max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Featured products
            </p>
            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              Find a starting point
            </h2>
            <p className="mt-3 text-muted-foreground">
              Product pricing depends on the item, quantity, and customisation.
              Request a quote for your requirements.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      ) : null}

      <Suspense
        fallback={
          <section className="container-page py-16 text-center text-sm text-muted-foreground" aria-busy="true">
            Loading project gallery...
          </section>
        }
      >
        <Gallery />
      </Suspense>

      <section className="bg-secondary py-16 text-white md:py-20">
        <div className="container-page">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              How it works
            </p>
            <h2 className="text-3xl font-black tracking-tight text-white md:text-4xl">
              From idea to enquiry
            </h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              "Choose your product",
              "Share your artwork and requirements",
              "Receive a quotation",
              "Approve the design",
              "Confirm delivery details",
            ].map((step, index) => (
              <li
                key={step}
                className="rounded-2xl border border-white/15 bg-white/5 p-5"
              >
                <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary font-bold text-white">
                  {index + 1}
                </span>
                <p className="font-semibold leading-6">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" className="container-page scroll-mt-28 py-16 md:py-24">
        <div className="grid gap-10 rounded-3xl border border-border bg-card p-7 shadow-card md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Why Suriyan Prints
            </p>
            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              A clear process for custom orders
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Choose from the catalogue, share your design and quantity, and
              contact our team for a quote before confirming an order. We serve
              customers looking for custom printing and branded merchandise in
              Hyderabad.
            </p>
          </div>
          <a
            href={whatsappUrl("Hi Suriyan Prints, I have a question about a custom order.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <MessageCircle className="h-4 w-4" />
            Ask us on WhatsApp
          </a>
        </div>
      </section>

      <section id="quote" className="scroll-mt-28 bg-muted/50 py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Contact Suriyan Prints
            </p>
            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              Tell us what you need
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Include your product, quantity, and customisation requirements.
              The form prepares a message for WhatsApp; it does not place an
              order or charge you.
            </p>
            <div className="mt-8 space-y-4">
              <a
                href={`tel:${SITE_CONTACT.phoneTel}`}
                className="flex items-center gap-3 font-semibold hover:text-primary"
              >
                <Phone className="h-5 w-5 text-primary" />
                {SITE_CONTACT.phone}
              </a>
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="flex items-center gap-3 font-semibold hover:text-primary"
              >
                <Mail className="h-5 w-5 text-primary" />
                {SITE_CONTACT.email}
              </a>
              <p className="flex items-center gap-3 text-sm text-muted-foreground">
                <MessageCircle className="h-5 w-5 text-primary" />
                Hyderabad, Telangana, India
              </p>
            </div>
          </div>

          <form
            onSubmit={submitQuote}
            className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-card md:p-8"
          >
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
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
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
                <select
                  required
                  value={quoteData.product}
                  onChange={(event) => updateQuote("product", event.target.value)}
                  className="mt-2 w-full rounded-lg border border-input bg-background px-3 py-3 font-normal"
                >
                  {quoteProducts.map((product) => (
                    <option key={product}>{product}</option>
                  ))}
                </select>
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
                placeholder="Share colours, sizes, print placement, or artwork details."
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
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Prepare WhatsApp enquiry <ArrowRight className="h-4 w-4" />
            </button>
            {whatsappMessage ? (
              <div
                role="status"
                className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm"
              >
                <p className="font-semibold">Your enquiry is ready to send.</p>
                <p className="mt-1 text-muted-foreground">
                  WhatsApp will open with your details. Review the message and
                  send it to contact Suriyan Prints.
                </p>
                <a
                  href={whatsappUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 font-bold text-primary underline underline-offset-4"
                >
                  Open WhatsApp <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ) : null}
          </form>
        </div>
      </section>

      <section className="container-page py-10 text-center text-sm text-muted-foreground">
        <p>
          Suriyan Prints offers custom T-shirt printing, corporate gifts, and
          promotional merchandise for customers in Hyderabad, Telangana.
        </p>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": "https://www.suriyanprints.com/#business",
            name: "Suriyan Prints",
            url: "https://www.suriyanprints.com/",
            telephone: SITE_CONTACT.phoneTel,
            email: SITE_CONTACT.email,
            areaServed: {
              "@type": "City",
              name: "Hyderabad",
              containedInPlace: {
                "@type": "State",
                name: "Telangana",
              },
            },
          }),
        }}
      />
    </div>
  );
}
