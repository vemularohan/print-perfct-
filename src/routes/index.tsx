import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Printer,
  Rocket,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import { HeroCarousel } from "@/components/hero-carousel";
import { LogoPreviewStudio } from "@/components/logo-preview-studio";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { QuoteRequestForm } from "@/components/quote-request-form";
import { SlidingProductShelf } from "@/components/sliding-product-shelf";
import {
  CATALOG_CATEGORIES,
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

const CATEGORY_STRIP = [
  { slug: "visiting-cards", label: "Visiting Cards" },
  { slug: "clothing-caps-bags", label: "Apparel & Bags" },
  { slug: "drinkware", label: "Drinkware" },
  { slug: "stationery-diaries", label: "Stationery" },
  { slug: "corporate-gifts-pens", label: "Gifts & Pens" },
  { slug: "signs-banners-marketing", label: "Signs & Banners" },
  { slug: "labels-stickers", label: "Stickers" },
  { slug: "stamps-ink", label: "Stamps" },
] as const satisfies readonly { slug: CatalogCategorySlug; label: string }[];

const FEATURED_SHELVES = [
  {
    id: "most-popular",
    title: "Most Popular Products",
    subtitle: "Top-ordered custom prints with factory-direct savings.",
    categoryHref: "#all-products",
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
    id: "cards-stationery",
    title: "Visiting Cards & Office Stationery",
    subtitle: "Crisp card finishes, diaries, letterheads & folders.",
    categoryHref: "/category/visiting-cards",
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
    id: "apparel-bags",
    title: "Clothing, Caps & Bags",
    subtitle: "Custom tees, polos, caps, totes & backpacks.",
    categoryHref: "/category/clothing-caps-bags",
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
    id: "labels-signs",
    title: "Labels, Stickers, Signs & Banners",
    subtitle: "Die-cut stickers, roll labels, decals & roll-up stands.",
    categoryHref: "/category/labels-stickers",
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
    id: "gifts-drinkware",
    title: "Corporate Gifts, Pens & Drinkware",
    subtitle: "Executive pens, welcome kits, mugs & tumblers.",
    categoryHref: "/category/corporate-gifts-pens",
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

const TRUST_USPS = [
  { icon: Printer, title: "Modern Print Machines", sub: "DTF, Screen & UV" },
  { icon: Leaf, title: "Eco-Friendly Inks", sub: "Fade-resistant finish" },
  { icon: Palette, title: "In-House Design Team", sub: "Artwork check included" },
  { icon: Award, title: "Every-Order QC", sub: "Inspected before dispatch" },
  { icon: Truck, title: "Pan-India & GST", sub: "Verified tax invoicing" },
] as const;

const VERIFIED_TOP_REVIEWS = TESTIMONIALS.slice(0, 3);
const COMPACT_GALLERY = GALLERY_ITEMS.slice(0, 6);

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.suriyanprints.com/" }],
    meta: [
      { title: "Custom Printing & Corporate Gifts in Hyderabad | Suriyan Prints" },
      {
        name: "description",
        content:
          "Shop 52 priced custom printing products: visiting cards, t-shirts, polos, mugs, stationery, signage, stickers & stamps. Fast Hyderabad delivery & Pan-India shipping.",
      },
      { property: "og:title", content: "Suriyan Prints | Custom Printing & Corporate Gifts" },
      {
        property: "og:description",
        content: "Direct factory rates on visiting cards, apparel, drinkware, gifts & signage.",
      },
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

function ProductShelfSection({
  id,
  title,
  subtitle,
  categoryHref,
  slugs,
}: {
  id: string;
  title: string;
  subtitle: string;
  categoryHref: string;
  slugs: readonly string[];
}) {
  const products = slugs
    .map((slug) => getCatalogProduct(slug))
    .filter((product) => product !== undefined);

  return (
    <section
      id={id}
      className="border-t border-brand-border/70 bg-white py-7 sm:py-9"
      aria-labelledby={`${id}-heading`}
    >
      <div className="container-page">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2
              id={`${id}-heading`}
              className="font-heading text-xl font-black tracking-tight text-brand-text sm:text-2xl"
            >
              {title}
            </h2>
            <p className="text-xs font-medium text-brand-muted sm:text-sm">{subtitle}</p>
          </div>
          <a
            href={categoryHref}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-primary hover:underline sm:text-sm"
          >
            View all <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <SlidingProductShelf
          items={products}
          getKey={(product) => product.slug}
          itemClassName="w-[220px] sm:w-[248px] lg:w-[264px]"
          label={title}
          slideMode="step"
          fadeFromClassName="from-white"
          renderItem={(product, _index, isClone) => (
            <ProductCard product={product} isClone={isClone} />
          )}
        />
      </div>
    </section>
  );
}

function HomePage() {
  const [activeCategory, setActiveCategory] = useState<"all" | CatalogCategorySlug>("all");
  const [selectedSector, setSelectedSector] =
    useState<(typeof CLIENT_SECTORS)[number]>("Corporate");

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

      <div className="overflow-x-clip bg-white">
        {/* 1. 6-CARD SIDEWAYS SLIDING HERO CAROUSEL */}
        <HeroCarousel />

        {/* 2. EXPLORE ALL CATEGORIES — SLIDING STRIP */}
        <section className="container-page py-5 sm:py-8" aria-labelledby="categories-heading">
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <h2 id="categories-heading" className="font-heading text-lg font-black tracking-tight text-brand-text sm:text-2xl">
                Explore All Categories
              </h2>
              <p className="text-xs font-medium text-brand-muted sm:text-sm">
                8 print categories. Direct factory pricing.
              </p>
            </div>
            <a
              href="#all-products"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand-primary hover:underline sm:text-sm"
            >
              All 52 <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile 2-col dense grid for instant thumb browsing */}
          <div className="grid grid-cols-2 gap-2.5 sm:hidden">
            {CATEGORY_STRIP.map((item) => {
              const lowest = getCategoryStartingPrice(item.slug);
              return (
                <a
                  key={item.slug}
                  href={`/category/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-brand-border bg-white p-2 transition-all duration-200 hover:border-brand-primary/50 hover:shadow-md"
                >
                  <div className="relative overflow-hidden rounded-lg bg-[#F7F7F7]">
                    <ProductImage
                      slug={item.slug}
                      name={item.label}
                      aspectClassName="aspect-[4/3]"
                      imageClassName="transition-transform duration-200 group-hover:scale-105"
                      sizes="46vw"
                    />
                    {lowest ? (
                      <span className="absolute bottom-1.5 left-1.5 rounded-md bg-brand-accent px-1.5 py-0.5 text-[10px] font-extrabold text-brand-accent-foreground shadow-sm">
                        From {formatINR(lowest.amount)}
                      </span>
                    ) : null}
                  </div>
                  <span className="mt-1.5 truncate text-center text-xs font-bold text-brand-text">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Desktop/Tablet sliding category strip */}
          <div className="hidden sm:block">
            <SlidingProductShelf
              items={CATEGORY_STRIP}
              getKey={(item) => item.slug}
              itemClassName="w-[162px] lg:w-[172px]"
              label="Explore All Categories"
              slideMode="step"
              fadeFromClassName="from-white"
              renderItem={(item, _index, isClone) => {
                const lowest = getCategoryStartingPrice(item.slug);
                return (
                  <a
                    href={`/category/${item.slug}`}
                    tabIndex={isClone ? -1 : undefined}
                    aria-hidden={isClone || undefined}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-brand-border bg-white p-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
                  >
                    <div className="relative overflow-hidden rounded-lg bg-[#F7F7F7]">
                      <ProductImage
                        slug={item.slug}
                        name={item.label}
                        aspectClassName="aspect-square"
                        imageClassName="transition-transform duration-200 ease-out group-hover:scale-105"
                        sizes="172px"
                      />
                      {lowest ? (
                        <span className="absolute bottom-1.5 left-1.5 rounded-md bg-brand-accent px-2 py-0.5 text-[10px] font-extrabold text-brand-accent-foreground shadow-sm">
                          From {formatINR(lowest.amount)}
                        </span>
                      ) : null}
                    </div>
                    <span className="mt-2 truncate text-center text-[13px] font-bold text-brand-text group-hover:text-brand-primary">
                      {item.label}
                    </span>
                  </a>
                );
              }}
            />
          </div>
        </section>

        {/* 2.5 INTERACTIVE "DROP YOUR LOGO & PLAY" LIVE PREVIEW STUDIO */}
        <LogoPreviewStudio />

        {/* 2.6 GAMIFIED "BUILD YOUR KIT" MISSION BANNER */}
        <section className="border-b border-brand-border bg-brand-secondary py-6 text-white sm:py-8" aria-labelledby="kit-banner-heading">
          <div className="container-page flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-accent px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-accent-foreground">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Kit Builder
              </span>
              <h2 id="kit-banner-heading" className="mt-2 font-heading text-xl font-black tracking-tight text-white sm:text-2xl">
                Build Your Custom Bundle
              </h2>
              <p className="mt-1 text-xs font-medium text-white/75 sm:text-sm">
                Tap items, track live savings &amp; unlock free perks.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:flex-1 lg:max-w-2xl">
              {[
                { id: "welcome", label: "Welcome Kit", icon: Briefcase },
                { id: "college", label: "College Fest", icon: GraduationCap },
                { id: "startup", label: "Startup Launch", icon: Rocket },
                { id: "event", label: "Event & Stall", icon: Store },
              ].map((mission) => {
                const Icon = mission.icon;
                return (
                  <a
                    key={mission.id}
                    href={`/kit-builder?mission=${mission.id}`}
                    className="group flex flex-col items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 p-3 text-center transition-all hover:-translate-y-0.5 hover:border-brand-accent hover:bg-white/15"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary text-white transition-transform group-hover:scale-110">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-extrabold text-white">
                      {mission.label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. ALL 5 SIDEWAYS SLIDING PRODUCT SHELVES */}
        {FEATURED_SHELVES.map((shelf) => (
          <ProductShelfSection
            key={shelf.id}
            id={shelf.id}
            title={shelf.title}
            subtitle={shelf.subtitle}
            categoryHref={shelf.categoryHref}
            slugs={shelf.slugs}
          />
        ))}

        {/* 4. INTERACTIVE CATEGORY SHOWCASE — ALL 52 PRICED PRODUCTS */}
        <section
          id="all-products"
          className="scroll-mt-40 border-t border-brand-border bg-[#F6F7F9]/60 py-9 sm:py-12"
          aria-labelledby="catalog-showcase-heading"
        >
          <div className="container-page">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id="catalog-showcase-heading" className="font-heading text-xl font-black tracking-tight text-brand-text sm:text-2xl">
                  Browse All 52 Products
                </h2>
                <p className="text-xs font-medium text-brand-muted sm:text-sm">
                  Instant category filters. Transparent rates, zero hidden fees.
                </p>
              </div>
              <span className="rounded-full border border-brand-border bg-brand-tint px-3 py-1 text-xs font-extrabold text-brand-primary">
                Showing {visibleProducts.length} of {PRICED_PRODUCTS.length}
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Filter products by category"
              className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "all"}
                onClick={() => setActiveCategory("all")}
                className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${
                  activeCategory === "all"
                    ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                    : "border-brand-border bg-white text-brand-text hover:border-brand-primary hover:bg-brand-tint hover:text-brand-primary"
                }`}
              >
                All 52
              </button>
              {CATEGORY_STRIP.map((cat) => {
                const count = PRICED_PRODUCTS.filter((p) => p.categorySlug === cat.slug).length;
                const isSelected = activeCategory === cat.slug;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(cat.slug)}
                    className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${
                      isSelected
                        ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                        : "border-brand-border bg-white text-brand-text hover:border-brand-primary hover:bg-brand-tint hover:text-brand-primary"
                    }`}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-4">
              {visibleProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>

            {/* Custom Bulk Services Tag Strip */}
            <div className="mt-8 rounded-2xl border border-brand-border bg-brand-tint-navy p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-heading text-sm font-black uppercase tracking-wider text-brand-secondary">
                    Custom Bulk Services
                  </h3>
                  <p className="text-xs font-medium text-brand-muted">
                    50 to 5,000+ units crafted to order.
                  </p>
                </div>
                <a
                  href={whatsappUrl("Hi Suriyan Prints, I need a quote for a custom bulk service.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0D7A3E] px-3 text-xs font-bold text-white hover:bg-[#096030]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Bulk Quote
                </a>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {CUSTOM_BULK_SERVICES.map((service) => (
                  <a
                    key={service.slug}
                    href={`/products/${service.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-brand-border bg-white px-3 py-1.5 text-xs font-bold text-brand-text transition-colors hover:border-brand-primary hover:bg-brand-tint hover:text-brand-primary"
                  >
                    {service.label}
                    <span aria-hidden="true" className="text-brand-primary">→</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. REAL PRINTS VISUAL GALLERY STRIP */}
        <section id="gallery" className="border-t border-brand-border bg-white py-8 sm:py-10" aria-labelledby="gallery-heading">
          <div className="container-page">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id="gallery-heading" className="font-heading text-xl font-black tracking-tight text-brand-text sm:text-2xl">
                  Real Prints. Bulk Scale.
                </h2>
                <p className="text-xs font-medium text-brand-muted sm:text-sm">
                  50 to 5,000+ units delivered across Hyderabad.
                </p>
              </div>
              <a
                href={whatsappUrl("Hi Suriyan Prints, I need a bulk or event printing quote.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-primary px-3.5 text-xs font-extrabold text-white hover:bg-brand-primary-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Bulk Quote
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {COMPACT_GALLERY.map((item) => (
                <figure
                  key={item.label}
                  className="overflow-hidden rounded-xl border border-brand-border bg-white"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="aspect-square w-full bg-[#F7F7F7] object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption className="truncate px-2.5 py-2 text-xs font-bold text-brand-text">
                    {item.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 6. VERIFIED TRUST STRIP */}
        <section className="container-page space-y-8 border-t border-brand-border py-9 sm:py-11" aria-labelledby="trust-heading">
          <div>
            <h2 id="trust-heading" className="mb-4 font-heading text-xl font-black tracking-tight text-brand-text sm:text-2xl">
              Why Businesses Choose Us
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {TRUST_USPS.map((usp) => {
                const Icon = usp.icon;
                return (
                  <div
                    key={usp.title}
                    className="flex items-start gap-2.5 rounded-xl border border-brand-border bg-white p-3.5 shadow-card"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-tint text-brand-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-extrabold text-brand-text">
                        {usp.title}
                      </p>
                      <p className="truncate text-[11px] font-medium text-brand-muted">
                        {usp.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-brand-border bg-[#F6F7F9] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-heading text-base font-black text-brand-text sm:text-lg">
                  Trusted Across Sectors
                </h3>
                <p className="text-xs font-medium text-brand-muted">
                  Serving teams, campuses, hospitals &amp; events.
                </p>
              </div>
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
                {CLIENT_SECTORS.map((sector) => (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => setSelectedSector(sector)}
                    className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-bold transition-colors ${
                      selectedSector === sector
                        ? "border-brand-secondary bg-brand-secondary text-white"
                        : "border-brand-border bg-white text-brand-text hover:border-brand-secondary"
                    }`}
                  >
                    {sector}
                  </button>
                ))}
              </div>
            </div>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${selectedSector} clients`}>
              {CLIENTS[selectedSector].map((client) => (
                <li
                  key={client}
                  className="rounded-lg border border-brand-border bg-white px-3.5 py-2 text-xs font-extrabold text-brand-secondary sm:text-sm"
                >
                  {client}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <h3 className="font-heading text-lg font-black text-brand-text sm:text-xl">
                Verified 5-Star Reviews
              </h3>
              <span className="text-xs font-bold text-brand-muted">Google Customer Feedback</span>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {VERIFIED_TOP_REVIEWS.map((review) => (
                <figure
                  key={review.name}
                  className="flex flex-col justify-between rounded-xl border border-brand-border bg-white p-4 shadow-card"
                >
                  <div>
                    <p
                      className="text-sm font-bold tracking-tight text-brand-accent"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {"★".repeat(review.rating)}
                      <span className="ml-1.5 text-xs font-bold text-brand-text">5.0</span>
                    </p>
                    <blockquote className="mt-2 line-clamp-3 text-sm font-medium leading-relaxed text-brand-muted">
                      “{review.text}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-3 flex items-center gap-2 border-t border-brand-border pt-2.5 text-xs font-extrabold text-brand-text">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-secondary text-[10px] font-extrabold text-white">
                      {review.name.charAt(0)}
                    </span>
                    {review.name}
                    <CheckCircle2 className="ml-auto h-3.5 w-3.5 text-[#0D7A3E]" aria-hidden="true" />
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 7. COMPACT BULK QUOTE CTA */}
        <section id="quote" className="scroll-mt-40 border-t border-brand-border bg-brand-tint py-9 sm:py-11">
          <div className="container-page">
            <div className="mb-5">
              <h2 className="font-heading text-xl font-black tracking-tight text-brand-text sm:text-2xl">
                Need a Bulk Quote?
              </h2>
              <p className="text-xs font-medium text-brand-muted sm:text-sm">
                Share specs for fast WhatsApp factory pricing.
              </p>
            </div>
            <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
              <QuoteRequestForm />
              <aside className="rounded-2xl border border-brand-border bg-white p-5 shadow-card sm:p-6">
                <h3 className="font-heading text-lg font-black text-brand-secondary">
                  {SITE_CONFIG.brandName}
                </h3>
                <p className="mt-0.5 text-xs font-bold text-brand-primary">
                  {SITE_CONFIG.legalName} • Proprietor: {SITE_CONFIG.proprietor}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[#F6F7F9] px-2.5 py-1 text-xs font-bold text-brand-text">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                  GSTIN: {SITE_CONFIG.gstin}
                </p>
                <ul className="mt-4 space-y-3 text-sm text-brand-text">
                  <li>
                    <a href={`tel:${SITE_CONFIG.phoneTel}`} className="flex items-center gap-2 font-bold hover:text-brand-primary hover:underline">
                      <Phone className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                      {SITE_CONFIG.phone}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-2 break-all text-xs font-semibold hover:text-brand-primary hover:underline sm:text-sm">
                      <Mail className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                      {SITE_CONFIG.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-2 text-xs text-brand-muted sm:text-sm">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                    <span>{SITE_CONFIG.address}</span>
                  </li>
                  <li className="flex items-center gap-2 text-xs text-brand-muted">
                    <Clock3 className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                    <span>{SITE_CONFIG.businessHours}</span>
                  </li>
                </ul>
                <a
                  href={whatsappUrl("Hi Suriyan Prints, I have a question about a custom order.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0D7A3E] px-4 text-sm font-bold text-white transition-colors hover:bg-[#096030]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <p className="mt-4 border-t border-brand-border pt-3 text-[11px] font-medium text-brand-muted">
                  {CATALOG_CATEGORIES.length} categories • {PRICED_PRODUCTS.length} priced products • Pan-India shipping
                </p>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
