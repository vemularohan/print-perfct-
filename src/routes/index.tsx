import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { HeroCarousel } from "@/components/hero-carousel";
import { LogoPreviewStudio } from "@/components/logo-preview-studio";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { QuoteRequestForm } from "@/components/quote-request-form";
import { SlidingProductShelf } from "@/components/sliding-product-shelf";
import {
  PRICED_PRODUCTS,
  formatINR,
  getCatalogProduct,
  getCategoryStartingPrice,
  type CatalogCategorySlug,
} from "@/data/catalog";
import { whatsappUrl } from "@/data/site";
import {
  CLIENTS,
  CLIENT_SECTORS,
  CUSTOM_BULK_SERVICES,
  GALLERY_ITEMS,
  SITE_CONFIG,
  TESTIMONIALS,
} from "@/data/siteConfig";
import { getResponsiveImageProps } from "@/lib/images";

const FILTER_TABS = [
  { slug: "visiting-cards", label: "Visiting Cards" },
  { slug: "clothing-caps-bags", label: "Apparel & Bags" },
  { slug: "drinkware", label: "Drinkware" },
  { slug: "stationery-diaries", label: "Stationery" },
  { slug: "corporate-gifts-pens", label: "Gifts & Pens" },
  { slug: "signs-banners-marketing", label: "Signs & Banners" },
  { slug: "labels-stickers", label: "Stickers" },
  { slug: "stamps-ink", label: "Stamps" },
] as const satisfies readonly { slug: CatalogCategorySlug; label: string }[];

const MOST_ORDERED_SLUGS = [
  "standard-visiting-cards",
  "custom-tshirts",
  "custom-polo-tshirts",
  "ceramic-coffee-mugs",
  "custom-water-bottles",
  "branded-laptop-backpacks",
  "self-inking-stamps",
  "custom-branded-diaries",
] as const;

const FEATURE_TILES = [
  { slug: "visiting-cards", label: "Visiting Cards", fallbackFrom: "₹160/100" },
  { slug: "clothing-caps-bags", label: "Custom Apparel", fallbackFrom: "₹249" },
] as const;

const COMPACT_TILES = [
  { slug: "drinkware", label: "Drinkware" },
  { slug: "stationery-diaries", label: "Stationery" },
  { slug: "corporate-gifts-pens", label: "Gifts & Pens" },
  { slug: "signs-banners-marketing", label: "Signs & Banners" },
  { slug: "labels-stickers", label: "Stickers & Labels" },
  { slug: "stamps-ink", label: "Stamps & Ink" },
] as const;

const PRINT_HOUSE_PILLARS = [
  { code: "01", title: "Surya Enterprises (Verified GST)" },
  { code: "02", title: "50 to 5,000+ Bulk Capacity" },
  { code: "03", title: "Screen, Digital & Embroidery" },
  { code: "04", title: "In-House Design Support" },
] as const;

const VERIFIED_REVIEWS = TESTIMONIALS.slice(0, 3);
const ARCHIVE_PHOTOS = GALLERY_ITEMS.slice(0, 6);

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.suriyanprints.com/" }],
    meta: [
      { title: "Suriyan Prints — Custom Print House, Hyderabad" },
      {
        name: "description",
        content:
          "52 priced custom printing products by Surya Enterprises, Hyderabad. Visiting cards, apparel, drinkware, stationery, signage, stickers and stamps.",
      },
      { property: "og:title", content: "Suriyan Prints — Custom Print House, Hyderabad" },
      { property: "og:url", content: "https://www.suriyanprints.com/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:image",
        content: `https://www.suriyanprints.com${getResponsiveImageProps("/images/custom-tshirts.png").src}`,
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [activeCategory, setActiveCategory] = useState<"all" | CatalogCategorySlug>("all");
  const [selectedSector, setSelectedSector] =
    useState<(typeof CLIENT_SECTORS)[number]>("Corporate");

  const mostOrdered = MOST_ORDERED_SLUGS.map((slug) => getCatalogProduct(slug)).filter(
    (product) => product !== undefined,
  );

  const visibleProducts =
    activeCategory === "all"
      ? PRICED_PRODUCTS
      : PRICED_PRODUCTS.filter((item) => item.categorySlug === activeCategory);

  const localBusinessStructuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.brandName,
    legalName: SITE_CONFIG.legalName,
    url: "https://www.suriyanprints.com/",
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

      <div className="bg-[#F9F7F3]">
        {/* 1. FULL-BLEED EDITORIAL SIDEWAYS-SLIDING HERO */}
        <HeroCarousel />

        {/* 2. ASYMMETRIC 12-COLUMN SWISS EDITORIAL CATEGORY BENTO */}
        <section className="container-page py-8 sm:py-10" aria-labelledby="categories-heading">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2
              id="categories-heading"
              className="font-heading text-2xl font-bold tracking-[-0.025em] text-[#111318] sm:text-3xl"
            >
              Shop by Category
            </h2>
            <a
              href="#all-products"
              className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wide text-brand-primary hover:underline"
            >
              All 52 <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-[1px] border border-[#E3DFD7] bg-[#E3DFD7] lg:grid-cols-12">
            {/* 2 Large Feature Tiles */}
            {FEATURE_TILES.map((tile) => {
              const lowest = getCategoryStartingPrice(tile.slug);
              const fromLabel =
                lowest && lowest.quantity > 1
                  ? `FROM ${formatINR(lowest.amount)}/${lowest.quantity}`
                  : lowest
                    ? `FROM ${formatINR(lowest.amount)}`
                    : `FROM ${tile.fallbackFrom}`;

              return (
                <a
                  key={tile.slug}
                  href={`/category/${tile.slug}`}
                  className="group relative col-span-1 block overflow-hidden bg-white lg:col-span-6"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[16/8]">
                    <ProductImage
                      slug={tile.slug}
                      name={tile.label}
                      aspectClassName="h-full w-full"
                      imageClassName="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 1024px) 50vw, 50vw"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318]/80 via-[#111318]/15 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white sm:p-5">
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-accent sm:text-[11px]">
                          {fromLabel}
                        </p>
                        <h3 className="mt-0.5 font-heading text-base font-bold leading-tight sm:text-2xl">
                          {tile.label}
                        </h3>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 sm:h-5 sm:w-5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </a>
              );
            })}

            {/* 6 Compact Tiles */}
            {COMPACT_TILES.map((tile) => {
              const lowest = getCategoryStartingPrice(tile.slug);
              return (
                <a
                  key={tile.slug}
                  href={`/category/${tile.slug}`}
                  className="group col-span-1 flex flex-col bg-white lg:col-span-2"
                >
                  <div className="overflow-hidden border-b border-[#E3DFD7] bg-white">
                    <ProductImage
                      slug={tile.slug}
                      name={tile.label}
                      imageClassName="transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 1024px) 50vw, 240px"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 bg-[#F9F7F3] px-3 py-2.5">
                    <div className="min-w-0">
                      <h3 className="truncate text-xs font-semibold text-[#111318] group-hover:text-brand-primary sm:text-[13px]">
                        {tile.label}
                      </h3>
                      {lowest ? (
                        <p className="font-mono text-[10px] font-medium uppercase tracking-wide text-[#5A606B]">
                          FROM {formatINR(lowest.amount)}
                        </p>
                      ) : null}
                    </div>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-[#5A606B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand-primary"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* 3. PRINT PROOF SHEET INTERACTIVE LOGO STUDIO */}
        <LogoPreviewStudio />

        {/* 4. MOST ORDERED IN HYDERABAD (SLIDING SHELF) */}
        <section className="border-b border-[#E3DFD7] bg-white py-9 sm:py-11" aria-labelledby="ordered-heading">
          <div className="container-page">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h2
                id="ordered-heading"
                className="font-heading text-2xl font-bold tracking-[-0.025em] text-[#111318] sm:text-3xl"
              >
                Most Ordered in Hyderabad
              </h2>
              <a
                href="#all-products"
                className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wide text-brand-primary hover:underline"
              >
                All 52 <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <SlidingProductShelf
              items={mostOrdered}
              getKey={(product) => product.slug}
              itemClassName="w-[210px] sm:w-[244px] lg:w-[264px]"
              label="Most Ordered in Hyderabad"
              slideMode="step"
              fadeFromClassName="from-white"
              renderItem={(product, _index, isClone) => (
                <ProductCard product={product} isClone={isClone} />
              )}
            />
          </div>
        </section>

        {/* 5. ALL 52 PRODUCTS RETAIL CATALOG */}
        <section
          id="all-products"
          className="container-page scroll-mt-32 py-10 sm:py-12"
          aria-labelledby="catalog-heading"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2
              id="catalog-heading"
              className="font-heading text-2xl font-bold tracking-[-0.025em] text-[#111318] sm:text-3xl"
            >
              Complete Price List
            </h2>
            <span className="font-mono text-xs font-semibold uppercase tracking-wide text-[#5A606B]">
              {visibleProducts.length} / {PRICED_PRODUCTS.length} ITEMS
            </span>
          </div>

          {/* Sharp Underline Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter catalog by category"
            className="no-scrollbar mt-4 flex gap-5 overflow-x-auto border-b border-[#E3DFD7]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`shrink-0 whitespace-nowrap border-b-2 pb-2.5 text-sm font-medium transition-colors ${
                activeCategory === "all"
                  ? "border-brand-primary text-[#111318]"
                  : "border-transparent text-[#5A606B] hover:text-[#111318]"
              }`}
            >
              All ({PRICED_PRODUCTS.length})
            </button>
            {FILTER_TABS.map((tab) => {
              const count = PRICED_PRODUCTS.filter((p) => p.categorySlug === tab.slug).length;
              const active = activeCategory === tab.slug;
              return (
                <button
                  key={tab.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.slug)}
                  className={`shrink-0 whitespace-nowrap border-b-2 pb-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "border-brand-primary text-[#111318]"
                      : "border-transparent text-[#5A606B] hover:text-[#111318]"
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 sm:gap-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>

          {/* Custom Bulk Services Monospace Index */}
          <div className="mt-8 border border-[#E3DFD7] bg-white p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3DFD7] pb-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#111318]">
                Custom Bulk Production (On Quote)
              </h3>
              <a
                href="/kit-builder"
                className="font-mono text-[11px] font-semibold uppercase tracking-wide text-brand-primary hover:underline"
              >
                Open Kit Builder →
              </a>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {CUSTOM_BULK_SERVICES.map((service) => (
                <a
                  key={service.slug}
                  href={`/products/${service.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#E3DFD7] bg-[#F9F7F3] px-3 py-1.5 text-xs font-medium text-[#111318] transition-colors hover:border-[#111318] hover:bg-white"
                >
                  {service.label}
                  <ArrowRight className="h-3 w-3 text-[#5A606B]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 6. PRODUCTION ARCHIVE (REAL HYDERABAD PRINTS) */}
        <section id="gallery" className="border-t border-[#E3DFD7] bg-white py-10" aria-labelledby="archive-heading">
          <div className="container-page">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2
                id="archive-heading"
                className="font-heading text-2xl font-bold tracking-[-0.025em] text-[#111318]"
              >
                Recent Production
              </h2>
              <a
                href={whatsappUrl("Hi Suriyan Prints, I need a bulk production quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-semibold uppercase tracking-wide text-[#0D7A3E] hover:underline"
              >
                WhatsApp Bulk →
              </a>
            </div>

            <div className="grid grid-cols-2 gap-[1px] border border-[#E3DFD7] bg-[#E3DFD7] sm:grid-cols-3 lg:grid-cols-6">
              {ARCHIVE_PHOTOS.map((item) => (
                <figure key={item.label} className="bg-white">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="aspect-square w-full bg-[#F4F1EA] object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption className="truncate border-t border-[#E3DFD7] px-2.5 py-2 font-mono text-[10px] font-medium uppercase tracking-wide text-[#111318]">
                    {item.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 7. AUTHENTIC HYDERABAD PRINT-HOUSE SPEC BAND */}
        <section className="w-full border-y border-white/10 bg-brand-secondary text-white">
          <div className="container-page py-8 sm:py-10">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
              PRINTED IN GAJULARAMARAM, HYDERABAD • DELIVERED ACROSS INDIA
            </p>
            <div className="mt-5 grid divide-y divide-white/15 border-t border-white/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {PRINT_HOUSE_PILLARS.map((pillar) => (
                <div key={pillar.code} className="py-4 sm:px-5 lg:first:pl-0">
                  <span className="font-mono text-[11px] font-semibold text-white/50">
                    {pillar.code}
                  </span>
                  <p className="mt-1 font-heading text-base font-bold text-white">
                    {pillar.title}
                  </p>
                </div>
              ))}
            </div>

            {/* Client Roster */}
            <div className="mt-6 border-t border-white/15 pt-5">
              <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 font-mono text-[11px] uppercase tracking-wider">
                {CLIENT_SECTORS.map((sector) => (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => setSelectedSector(sector)}
                    className={`shrink-0 whitespace-nowrap border-b pb-1 transition-colors ${
                      selectedSector === sector
                        ? "border-brand-accent text-brand-accent"
                        : "border-transparent text-white/60 hover:text-white"
                    }`}
                  >
                    {sector}
                  </button>
                ))}
              </div>
              <p className="mt-2 font-mono text-xs uppercase tracking-wide text-white/85">
                {CLIENTS[selectedSector].join("  ·  ")}
              </p>
            </div>
          </div>
        </section>

        {/* 8. 3 VERIFIED HYDERABAD REVIEWS (PRINTED CARD LAYOUT) */}
        <section className="container-page py-10 sm:py-12" aria-labelledby="reviews-heading">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2
              id="reviews-heading"
              className="font-heading text-2xl font-bold tracking-[-0.025em] text-[#111318]"
            >
              Client Notes
            </h2>
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5A606B]">
              Google Reviews · Hyderabad
            </span>
          </div>

          <div className="grid gap-[1px] border border-[#E3DFD7] bg-[#E3DFD7] md:grid-cols-3">
            {VERIFIED_REVIEWS.map((review) => (
              <figure key={review.name} className="flex flex-col justify-between bg-white p-5 sm:p-6">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-brand-primary">
                    {review.rating}.0 / 5.0
                  </p>
                  <blockquote className="mt-3 text-sm leading-relaxed text-[#111318]">
                    “{review.text}”
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-[#E3DFD7] pt-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A606B]">
                  {review.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 9. BULK ENQUIRY */}
        <section id="quote" className="scroll-mt-32 border-t border-[#E3DFD7] bg-[#F4F1EA] py-10 sm:py-12">
          <div className="container-page">
            <h2 className="mb-5 font-heading text-2xl font-bold tracking-[-0.025em] text-[#111318] sm:text-3xl">
              Bulk Order Enquiry
            </h2>
            <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:items-start">
              <QuoteRequestForm />
              <aside className="border border-[#111318] bg-white p-5 sm:p-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-primary">
                  Verified Proprietorship
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold text-[#111318]">
                  {SITE_CONFIG.legalName}
                </h3>
                <dl className="mt-4 space-y-3 border-t border-[#E3DFD7] pt-4 font-mono text-xs text-[#111318]">
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-[#5A606B]">Proprietor</dt>
                    <dd className="mt-0.5 font-semibold">{SITE_CONFIG.proprietor}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-[#5A606B]">GSTIN</dt>
                    <dd className="mt-0.5 font-semibold">{SITE_CONFIG.gstin}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-[#5A606B]">Phone / WhatsApp</dt>
                    <dd className="mt-0.5 font-semibold">
                      <a href={`tel:${SITE_CONFIG.phoneTel}`} className="hover:text-brand-primary hover:underline">
                        {SITE_CONFIG.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-[#5A606B]">Email</dt>
                    <dd className="mt-0.5 break-all">
                      <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-brand-primary hover:underline">
                        {SITE_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-[#5A606B]">Address</dt>
                    <dd className="mt-0.5 leading-relaxed text-[#5A606B]">{SITE_CONFIG.address}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-[#5A606B]">Hours</dt>
                    <dd className="mt-0.5 text-[#5A606B]">{SITE_CONFIG.businessHours}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
