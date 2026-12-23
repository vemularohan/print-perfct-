import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Palette,
  Phone,
  Printer,
  Sparkles,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { QuoteRequestForm } from "@/components/quote-request-form";
import { SlidingProductShelf } from "@/components/sliding-product-shelf";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CATALOG_CATEGORIES,
  getCatalogProduct,
} from "@/data/catalog";
import { whatsappUrl } from "@/data/site";
import {
  CLIENTS,
  CLIENT_SECTORS,
  CORE_BENEFITS,
  EVENTS,
  GALLERY_ITEMS,
  SITE_CONFIG,
  TESTIMONIALS,
  type GalleryCategory,
} from "@/data/siteConfig";
import { getResponsiveImageProps } from "@/lib/images";

const featuredCollections = [
  {
    title: "Most Popular Products",
    slugs: [
      "standard-visiting-cards",
      "custom-tshirts",
      "custom-polo-tshirts",
      "ceramic-coffee-mugs",
      "custom-water-bottles",
      "branded-laptop-backpacks",
      "self-inking-stamps",
      "custom-branded-diaries",
    ],
  },
  {
    title: "Visiting Cards & Office Stationery",
    slugs: [
      "standard-visiting-cards",
      "rounded-corner-visiting-cards",
      "spot-uv-visiting-cards",
      "premium-matte-visiting-cards",
      "nfc-smart-visiting-cards",
      "letterheads",
      "envelopes",
      "personalised-notebooks",
      "custom-branded-diaries",
    ],
  },
  {
    title: "Clothing, Caps & Bags",
    slugs: [
      "custom-tshirts",
      "custom-polo-tshirts",
      "custom-embroidered-dress-shirts",
      "custom-caps",
      "custom-tote-bags",
      "branded-laptop-backpacks",
      "sublimation-sports-jerseys",
      "hoodies-sweatshirts",
    ],
  },
  {
    title: "Labels, Stickers, Signs & Banners",
    slugs: [
      "die-cut-stickers",
      "custom-sheet-labels",
      "custom-bumper-stickers",
      "waterproof-bottle-labels",
      "product-roll-labels",
      "custom-posters",
      "flyers",
      "vinyl-banners",
      "custom-window-decals",
      "retractable-roll-up-banners",
    ],
  },
  {
    title: "Corporate Gifts, Pens & Drinkware",
    slugs: [
      "corporate-onboarding-gift-combos",
      "custom-ball-pens",
      "metal-pens",
      "premium-pen-gift-sets",
      "single-fold-umbrellas",
      "ceramic-coffee-mugs",
      "personalised-photo-mugs",
      "custom-water-bottles",
      "custom-stainless-tumblers",
    ],
  },
] as const;

type GalleryFilter = "All" | GalleryCategory;

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.suriyanprints.com/" }],
    meta: [
      { title: "Custom Printing & Corporate Gifts in Hyderabad | Suriyan Prints" },
      {
        name: "description",
        content:
          "Shop custom visiting cards, apparel, stationery, drinkware, corporate gifts, signage, labels, and stamps from Suriyan Prints. Hyderabad delivery and Pan-India shipping.",
      },
      { property: "og:title", content: "Custom Printing & Corporate Gifts | Suriyan Prints" },
      {
        property: "og:description",
        content: "Shop branded products and custom printing for businesses, teams, and events.",
      },
      { property: "og:url", content: "https://www.suriyanprints.com/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:image",
        content: `https://www.suriyanprints.com${getResponsiveImageProps("/images/event-tshirt-project.jpg").src}`,
      },
      {
        name: "twitter:image",
        content: `https://www.suriyanprints.com${getResponsiveImageProps("/images/event-tshirt-project.jpg").src}`,
      },
    ],
  }),
  component: HomePage,
});

function ProductRail({
  title,
  slugs,
}: {
  title: string;
  slugs: readonly string[];
}) {
  const products = slugs
    .map((slug) => getCatalogProduct(slug))
    .filter((product) => product !== undefined);

  return (
    <section className="py-9 md:py-12" aria-label={title}>
      <div className="container-page">
        <div className="mb-5 flex items-end justify-between gap-4">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">{title}</h2>
          <a
            href="/products"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-primary hover:underline"
          >
            View all <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <SlidingProductShelf
          items={products}
          getKey={(product) => product.slug}
          itemClassName="w-[220px] sm:w-[248px] lg:w-[264px]"
          label={title}
          renderItem={(product, _index, isClone) => (
            <ProductCard product={product} isClone={isClone} />
          )}
        />
      </div>
    </section>
  );
}

function HomePage() {
  const [selectedSector, setSelectedSector] =
    useState<(typeof CLIENT_SECTORS)[number]>("Corporate");
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>("All");
  const visitingCards = getCatalogProduct("standard-visiting-cards");
  const tShirt = getCatalogProduct("custom-tshirts");
  const polo = getCatalogProduct("custom-polo-tshirts");
  const mug = getCatalogProduct("ceramic-coffee-mugs");
  const gallery =
    galleryFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);
  const localBusinessStructuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    url: "https://www.suriyanprints.com/",
    description: SITE_CONFIG.description,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    taxID: SITE_CONFIG.gstin,
    address: {
      "@type": "PostalAddress",
      streetAddress: "5-24-542, Chandragiri Nagar, Gajularamaram",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500037",
      addressCountry: "IN",
    },
    areaServed: ["Hyderabad, Telangana", "India"],
    openingHours: "Mo-Su 08:00-12:00",
  };

  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(localBusinessStructuredData)}
      </script>
      <div>
        <section className="container-page grid gap-4 py-6 md:grid-cols-2 md:py-8">
          <article className="flex flex-col justify-center rounded-2xl bg-brand-tint p-6 ring-1 ring-brand-primary/30 sm:p-8 lg:p-10">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-primary px-3 py-1.5 text-xs font-bold text-brand-primary-foreground">
              <Sparkles className="h-4 w-4" />
              Custom apparel & workwear
            </p>
            <h1 className="mt-5 max-w-xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Apparel made for your team, brand, or event.
            </h1>
            <p className="mt-3 max-w-xl leading-6 text-muted-foreground">
              Shop T-shirts and polos, or enquire about uniforms, jerseys, and
              other custom apparel.
            </p>
            <p className="mt-5 text-lg font-extrabold">
              Starting at {tShirt?.price ? `₹${tShirt.price.amount}` : "custom quote"}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-4 py-2.5 font-bold text-brand-primary-foreground hover:bg-brand-primary-hover" href="/products/custom-tshirts">
                Shop T-Shirts
              </a>
              <a className="inline-flex min-h-11 items-center rounded-lg border border-brand-primary px-4 py-2.5 font-bold text-foreground hover:bg-brand-primary/20" href="/products/custom-polo-tshirts">
                Shop Polos{polo?.price ? ` · ₹${polo.price.amount}` : ""}
              </a>
              <a className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2.5 font-bold text-primary hover:underline" href={SITE_CONFIG.designToolPath}>
                <Palette className="h-4 w-4" /> Open design tool
              </a>
            </div>
          </article>

          <article className="flex flex-col justify-center rounded-2xl bg-[#F7F7F7] p-6 ring-1 ring-brand-border sm:p-8 lg:p-10">
            <p className="inline-flex w-fit rounded-full bg-brand-accent px-3 py-1.5 text-xs font-bold text-brand-accent-foreground">
              Cards, gifts & drinkware
            </p>
            <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Make every detail feel like your brand.
            </h2>
            <p className="mt-3 max-w-xl leading-6 text-muted-foreground">
              Order visiting cards, corporate gifts, drinkware, and more with
              custom printing.
            </p>
            <p className="mt-5 text-lg font-extrabold">
              100 cards from ₹{visitingCards?.price?.amount ?? "—"} · Mugs from
              {" "}₹{mug?.price?.amount ?? "—"}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a className="inline-flex min-h-11 items-center rounded-lg bg-brand-primary px-4 py-2.5 font-bold text-brand-primary-foreground hover:bg-brand-primary-hover" href="/category/visiting-cards">
                Shop Visiting Cards
              </a>
              <a className="inline-flex min-h-11 items-center rounded-lg border border-brand-primary px-4 py-2.5 font-bold text-foreground hover:bg-brand-primary/20" href="/category/corporate-gifts-pens">
                Shop Corporate Gifts
              </a>
            </div>
          </article>
        </section>

        <section className="border-y border-brand-border bg-white py-7" aria-labelledby="categories-title">
          <div className="container-page">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 id="categories-title" className="text-xl font-black sm:text-2xl">
                Explore all categories
              </h2>
              <a href="/products" className="text-sm font-bold text-primary hover:underline">
                Browse all
              </a>
            </div>
            <SlidingProductShelf
              items={CATALOG_CATEGORIES}
              getKey={(category) => category.slug}
              itemClassName="w-36 sm:w-40"
              label="Explore all categories"
              renderItem={(category, _index, isClone) => (
                <a
                  href={`/category/${category.slug}`}
                  tabIndex={isClone ? -1 : undefined}
                  aria-hidden={isClone || undefined}
                  className="group block rounded-xl border border-brand-border bg-white p-3 transition-shadow hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <ProductImage
                    slug={category.slug}
                    name={category.shortName}
                    className="rounded-lg"
                    sizes="(max-width: 640px) 144px, 160px"
                  />
                  <span className="mt-2 block text-sm font-bold group-hover:text-primary">
                    {category.shortName}
                  </span>
                </a>
              )}
            />
          </div>
        </section>

        {featuredCollections.map((collection) => (
          <ProductRail
            key={collection.title}
            title={collection.title}
            slugs={collection.slugs}
          />
        ))}

        <section className="border-y border-brand-border bg-brand-tint py-10 md:py-12" aria-labelledby="printing-capabilities">
          <div className="container-page grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                In-house printing capabilities
              </p>
              <h2 id="printing-capabilities" className="mt-2 text-2xl font-black sm:text-3xl">
                The right process for your product and order.
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {["Screen Printing", "Digital Printing", "Embroidery", "Sublimation & Laser Engraving"].map((method) => (
                  <li key={method} className="flex items-center gap-2 rounded-lg border border-brand-border bg-white p-3 text-sm font-semibold">
                    <Printer className="h-4 w-4 shrink-0 text-primary" />
                    {method}
                  </li>
                ))}
              </ul>
            </div>
            <a href={SITE_CONFIG.designToolPath} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-brand-primary px-5 py-3 font-bold text-brand-primary-foreground hover:bg-brand-primary-hover">
              <Palette className="h-4 w-4" />
              Start a design brief
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        <section className="container-page py-10 md:py-12" aria-labelledby="bulk-orders-title">
          <div className="rounded-2xl bg-brand-secondary p-6 text-brand-secondary-foreground sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em]">
                Bulk & event orders
              </p>
              <h2 id="bulk-orders-title" className="mt-2 text-2xl font-black sm:text-3xl">
                One brief for your next big moment.
              </h2>
              <p className="mt-2 leading-6">
                Orders from 50 to 5,000+ units. Tell us the event, products, and
                quantities to get a tailored quote.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {EVENTS.map((event) => (
                  <li key={event} className="rounded-full border border-brand-secondary-foreground/30 px-3 py-1.5 text-xs font-semibold">
                    {event}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 flex shrink-0 flex-wrap gap-2 lg:mt-0">
              <a href="/#quote" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 font-bold text-brand-primary-foreground hover:bg-brand-primary-hover">
                Request a quote <ArrowRight className="h-4 w-4" />
              </a>
              <a href={whatsappUrl("Hi Suriyan Prints, I need a quote for a bulk or event order.")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-brand-secondary-foreground/40 px-4 py-2.5 font-bold hover:bg-white/15">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="border-y border-brand-border bg-[#F7F7F7] py-10 md:py-12" aria-labelledby="clients-title">
          <div className="container-page">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  Trusted organisations
                </p>
                <h2 id="clients-title" className="mt-2 text-2xl font-black sm:text-3xl">
                  Made for teams across industries.
                </h2>
              </div>
            </div>
            <Tabs value={selectedSector} onValueChange={(value) => {
              const sector = CLIENT_SECTORS.find((item) => item === value);
              if (sector) setSelectedSector(sector);
            }}>
              <div className="no-scrollbar overflow-x-auto">
                <TabsList aria-label="Filter clients by sector">
                  {CLIENT_SECTORS.map((sector) => (
                    <TabsTrigger key={sector} value={sector}>
                      {sector} ({CLIENTS[sector].length})
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              <TabsContent value={selectedSector}>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${selectedSector} organisations`}>
                  {CLIENTS[selectedSector].map((client) => (
                    <li key={client} className="rounded-lg border border-brand-border bg-white px-4 py-2.5 text-sm font-bold">
                      {client}
                    </li>
                  ))}
                </ul>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section id="gallery" className="container-page scroll-mt-32 py-10 md:py-12" aria-labelledby="gallery-title">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                Portfolio
              </p>
              <h2 id="gallery-title" className="mt-2 text-2xl font-black sm:text-3xl">
                Work made for real projects.
              </h2>
            </div>
          </div>
          <Tabs value={galleryFilter} onValueChange={(value) => {
            if (value === "All" || value === "T-Shirts & Polos" || value === "Corporate Gifts" || value === "Printing & Bags") {
              setGalleryFilter(value);
            }
          }}>
            <div className="no-scrollbar mb-5 overflow-x-auto">
              <TabsList aria-label="Filter portfolio images">
                {(["All", "T-Shirts & Polos", "Corporate Gifts", "Printing & Bags"] as const).map((filter) => {
                  const count = filter === "All"
                    ? GALLERY_ITEMS.length
                    : GALLERY_ITEMS.filter((item) => item.category === filter).length;
                  return <TabsTrigger key={filter} value={filter}>{filter} ({count})</TabsTrigger>;
                })}
              </TabsList>
            </div>
            <TabsContent value={galleryFilter}>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {gallery.map((item) => (
                  <figure key={item.label} className="overflow-hidden rounded-xl border border-brand-border bg-white">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="aspect-square w-full bg-[#F7F7F7] object-cover"
                      loading="lazy"
                      decoding="async"
                      width="480"
                      height="480"
                    />
                    <figcaption className="p-3 text-sm font-semibold">{item.label}</figcaption>
                  </figure>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <section className="border-y border-brand-border bg-brand-tint py-10 md:py-12" aria-labelledby="why-choose-us">
          <div className="container-page">
            <h2 id="why-choose-us" className="mb-5 text-2xl font-black sm:text-3xl">
              Why choose Suriyan Prints?
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {CORE_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 rounded-xl border border-brand-border bg-white p-4 text-sm font-semibold leading-5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="container-page py-10 md:py-12" aria-labelledby="reviews-title">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Customer reviews
            </p>
            <h2 id="reviews-title" className="mt-2 text-2xl font-black sm:text-3xl">
              Feedback from our customers.
            </h2>
          </div>
          <div className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-3">
            {TESTIMONIALS.map((review) => (
              <figure key={review.name} className="w-[82vw] max-w-sm shrink-0 snap-start rounded-xl border border-brand-border bg-white p-5 sm:w-[42vw] lg:w-[31%]">
                <p className="font-bold text-brand-text" aria-label={`${review.rating} out of 5 stars`}>
                  {"★".repeat(review.rating)}
                  <span className="ml-2 text-xs font-medium text-brand-muted">{review.rating}.0 / 5</span>
                </p>
                <blockquote className="mt-3 text-sm leading-6 text-brand-muted">
                  “{review.text}”
                </blockquote>
                <figcaption className="mt-4 text-sm font-bold">{review.name}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="quote" className="scroll-mt-32 border-t border-brand-border bg-[#F7F7F7] py-10 md:py-12">
          <div className="container-page">
            <div className="mb-6 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                Quick quote
              </p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                Tell us what you need.
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Prepare an enquiry with your product, quantity, and contact
                details. Review it before continuing to WhatsApp.
              </p>
            </div>
            <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
              <QuoteRequestForm />
              <aside className="rounded-2xl border border-brand-border bg-white p-5 sm:p-7">
                <h3 className="text-xl font-black">{SITE_CONFIG.brandName}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-muted">
                  {SITE_CONFIG.legalName} · Proprietor: {SITE_CONFIG.proprietor}
                </p>
                <p className="mt-1 text-xs text-brand-muted">GSTIN: {SITE_CONFIG.gstin}</p>
                <ul className="mt-5 space-y-4 text-sm">
                  <li>
                    <a href={`tel:${SITE_CONFIG.phoneTel}`} className="flex items-center gap-2 hover:text-primary hover:underline">
                      <Phone className="h-4 w-4 shrink-0 text-primary" />
                      {SITE_CONFIG.phone}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-2 break-all hover:text-primary hover:underline">
                      <Mail className="h-4 w-4 shrink-0 text-primary" />
                      {SITE_CONFIG.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{SITE_CONFIG.address}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 shrink-0 text-primary" />
                    <span>{SITE_CONFIG.businessHours}</span>
                  </li>
                  <li>
                    <a href={whatsappUrl("Hi Suriyan Prints, I have a question about a custom order.")} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-primary px-4 py-2.5 font-bold text-brand-primary-foreground hover:bg-brand-primary-hover">
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp us
                    </a>
                  </li>
                </ul>
              </aside>
            </div>
            <p className="mt-5 inline-flex items-start gap-2 text-xs leading-5 text-muted-foreground">
              <PackageCheck className="mt-0.5 h-4 w-4 shrink-0" />
              Pricing, customisation, GST, production availability, and delivery
              details are confirmed in your quote. A website enquiry does not
              place an order.
            </p>
          </div>
        </section>

        <section className="container-page py-8 text-sm text-muted-foreground" aria-label="Brand details">
          <p>
            {SITE_CONFIG.brandName} <span aria-hidden="true">·</span>{" "}
            {SITE_CONFIG.brandSubtitle} <span aria-hidden="true">·</span>{" "}
            {SITE_CONFIG.serviceArea}
          </p>
        </section>
      </div>
    </>
  );
}
