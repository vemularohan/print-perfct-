import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Megaphone,
  Package,
  PenTool,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { ProductImage } from "@/components/product-image";
import { whatsappUrl } from "@/data/site";
import { SITE_CONFIG } from "@/data/siteConfig";
import { cn } from "@/lib/utils";

const AUTO_SLIDE_MS = 2500;
const CLONE_COUNT = 2;

type HeroCardConfig = {
  id: string;
  badge: string;
  badgeIcon: typeof Sparkles;
  title: string;
  isMainHeading?: boolean;
  subtitle: string;
  primaryPill: string;
  secondaryPill: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string; external?: boolean };
  images: readonly [
    { slug: string; name: string; href: string },
    { slug: string; name: string; href: string },
    { slug: string; name: string; href: string },
  ];
  surfaceClass: string;
  badgeClass: string;
  titleClass: string;
  subtitleClass: string;
  primaryPillClass: string;
  secondaryPillClass: string;
  primaryCtaClass: string;
  secondaryCtaClass: string;
  imageBorderClass: string;
};

const HERO_CARDS: readonly HeroCardConfig[] = [
  {
    id: "apparel",
    badge: "SAVE ~20% VS MARKET",
    badgeIcon: Sparkles,
    title: "Custom Apparel. Direct Factory Rates.",
    isMainHeading: true,
    subtitle: "T-shirts, polos & uniforms printed sharp in Hyderabad.",
    primaryPill: "BUY 1 @ ₹335",
    secondaryPill: "Polos • ₹455",
    primaryCta: { label: "Shop Apparel →", href: "/category/clothing-caps-bags" },
    secondaryCta: { label: "Kit Builder", href: SITE_CONFIG.designToolPath },
    images: [
      { slug: "custom-tshirts", name: "Custom T-Shirts", href: "/products/custom-tshirts" },
      { slug: "custom-polo-tshirts", name: "Custom Polo T-Shirts", href: "/products/custom-polo-tshirts" },
      { slug: "custom-caps", name: "Custom Caps", href: "/products/custom-caps" },
    ],
    surfaceClass: "border-[#F2D5D6] bg-brand-tint text-brand-text",
    badgeClass: "bg-brand-accent text-brand-accent-foreground",
    titleClass: "text-brand-text",
    subtitleClass: "text-brand-muted",
    primaryPillClass: "bg-brand-primary text-white",
    secondaryPillClass: "border border-brand-primary/25 bg-white text-brand-primary",
    primaryCtaClass: "bg-brand-primary text-white hover:bg-brand-primary-dark",
    secondaryCtaClass: "border border-brand-secondary bg-white text-brand-secondary hover:bg-brand-tint-navy",
    imageBorderClass: "border-white",
  },
  {
    id: "cards-gifts",
    badge: "GST BILLING INCLUDED",
    badgeIcon: ShieldCheck,
    title: "Visiting Cards & Corporate Kits",
    subtitle: "100 cards, mugs, diaries & custom welcome packs.",
    primaryPill: "BUY 100 @ ₹160",
    secondaryPill: "Mugs • ₹225",
    primaryCta: { label: "Visiting Cards →", href: "/category/visiting-cards" },
    secondaryCta: { label: "Corporate Gifts", href: "/category/corporate-gifts-pens" },
    images: [
      { slug: "standard-visiting-cards", name: "Standard Visiting Cards", href: "/products/standard-visiting-cards" },
      { slug: "ceramic-coffee-mugs", name: "Ceramic Coffee Mugs", href: "/products/ceramic-coffee-mugs" },
      { slug: "custom-branded-diaries", name: "Custom Branded Diaries", href: "/products/custom-branded-diaries" },
    ],
    surfaceClass: "border-[#0B2D63] bg-brand-secondary text-white",
    badgeClass: "bg-brand-accent text-brand-accent-foreground",
    titleClass: "text-white",
    subtitleClass: "text-white/80",
    primaryPillClass: "bg-brand-primary text-white",
    secondaryPillClass: "border border-white/25 bg-white/10 text-white",
    primaryCtaClass: "bg-brand-primary text-white hover:bg-brand-primary-dark",
    secondaryCtaClass: "border border-white/35 bg-white/10 text-white hover:bg-white/20",
    imageBorderClass: "border-white/15",
  },
  {
    id: "drinkware",
    badge: "LASER ENGRAVED & PRINTED",
    badgeIcon: Droplets,
    title: "Custom Mugs, Bottles & Tumblers",
    subtitle: "Branded sippers, steel flasks & photo mugs for teams.",
    primaryPill: "Mugs • ₹225",
    secondaryPill: "Bottles • ₹349",
    primaryCta: { label: "Shop Drinkware →", href: "/category/drinkware" },
    secondaryCta: { label: "Tumblers ₹679", href: "/products/custom-stainless-tumblers" },
    images: [
      { slug: "custom-water-bottles", name: "Custom Water Bottles", href: "/products/custom-water-bottles" },
      { slug: "personalised-photo-mugs", name: "Personalised Photo Mugs", href: "/products/personalised-photo-mugs" },
      { slug: "custom-stainless-tumblers", name: "Custom Stainless Tumblers", href: "/products/custom-stainless-tumblers" },
    ],
    surfaceClass: "border-[#F3D999] bg-brand-tint-gold text-brand-secondary",
    badgeClass: "bg-brand-secondary text-white",
    titleClass: "text-brand-secondary",
    subtitleClass: "text-[#4B5563]",
    primaryPillClass: "bg-brand-primary text-white",
    secondaryPillClass: "border border-brand-secondary/20 bg-white text-brand-secondary",
    primaryCtaClass: "bg-brand-primary text-white hover:bg-brand-primary-dark",
    secondaryCtaClass: "border border-brand-secondary bg-white text-brand-secondary hover:bg-brand-tint-navy",
    imageBorderClass: "border-white",
  },
  {
    id: "signs-stickers",
    badge: "EVENT & STORE READY",
    badgeIcon: Megaphone,
    title: "Banners, Posters & Die-Cut Stickers",
    subtitle: "Roll-up standees, vinyl banners & custom labels.",
    primaryPill: "Posters • ₹119",
    secondaryPill: "Stickers • ₹199",
    primaryCta: { label: "Signs & Banners →", href: "/category/signs-banners-marketing" },
    secondaryCta: { label: "Stickers", href: "/category/labels-stickers" },
    images: [
      { slug: "retractable-roll-up-banners", name: "Retractable Roll-up Banners", href: "/products/retractable-roll-up-banners" },
      { slug: "vinyl-banners", name: "Vinyl Banners", href: "/products/vinyl-banners" },
      { slug: "die-cut-stickers", name: "Die Cut Stickers", href: "/products/die-cut-stickers" },
    ],
    surfaceClass: "border-[#7E0205] bg-brand-primary text-white",
    badgeClass: "bg-brand-accent text-brand-accent-foreground",
    titleClass: "text-white",
    subtitleClass: "text-white/85",
    primaryPillClass: "bg-brand-secondary text-white",
    secondaryPillClass: "border border-white/30 bg-white/15 text-white",
    primaryCtaClass: "bg-brand-secondary text-white hover:bg-[#0B2D63]",
    secondaryCtaClass: "border border-white/40 bg-white/10 text-white hover:bg-white/20",
    imageBorderClass: "border-white/20",
  },
  {
    id: "stationery-stamps",
    badge: "OFFICE ESSENTIALS",
    badgeIcon: PenTool,
    title: "Diaries, Pens & Custom Stamps",
    subtitle: "Executive notebooks, metal pens & self-inking stamps.",
    primaryPill: "Pens • ₹19",
    secondaryPill: "Stamps • ₹135",
    primaryCta: { label: "Stationery →", href: "/category/stationery-diaries" },
    secondaryCta: { label: "Stamps", href: "/category/stamps-ink" },
    images: [
      { slug: "custom-branded-diaries", name: "Custom Branded Diaries", href: "/products/custom-branded-diaries" },
      { slug: "self-inking-stamps", name: "Self Inking Stamps", href: "/products/self-inking-stamps" },
      { slug: "metal-pens", name: "Metal Pens", href: "/products/metal-pens" },
    ],
    surfaceClass: "border-[#CBD5E1] bg-[#F1F5F9] text-brand-secondary",
    badgeClass: "bg-brand-accent text-brand-accent-foreground",
    titleClass: "text-brand-secondary",
    subtitleClass: "text-[#4B5563]",
    primaryPillClass: "bg-brand-primary text-white",
    secondaryPillClass: "border border-brand-secondary/20 bg-white text-brand-secondary",
    primaryCtaClass: "bg-brand-primary text-white hover:bg-brand-primary-dark",
    secondaryCtaClass: "border border-brand-secondary bg-white text-brand-secondary hover:bg-brand-tint-navy",
    imageBorderClass: "border-white",
  },
  {
    id: "bags-bulk",
    badge: "50 TO 5,000+ BULK ORDERS",
    badgeIcon: Package,
    title: "Backpacks, Totes & Event Drops",
    subtitle: "Custom laptop bags, fest packs & Pan-India shipping.",
    primaryPill: "Totes • ₹265",
    secondaryPill: "Backpacks • ₹1,039",
    primaryCta: { label: "Shop Bags →", href: "/category/clothing-caps-bags" },
    secondaryCta: {
      label: "Bulk WhatsApp",
      href: whatsappUrl("Hi Suriyan Prints, I need bulk pricing for bags or event kits."),
      external: true,
    },
    images: [
      { slug: "branded-laptop-backpacks", name: "Branded Laptop Backpacks", href: "/products/branded-laptop-backpacks" },
      { slug: "custom-tote-bags", name: "Custom Tote Bags", href: "/products/custom-tote-bags" },
      { slug: "single-fold-umbrellas", name: "Single Fold Umbrellas", href: "/products/single-fold-umbrellas" },
    ],
    surfaceClass: "border-[#F19E0D]/30 bg-[#081226] text-white",
    badgeClass: "bg-brand-accent text-brand-accent-foreground",
    titleClass: "text-white",
    subtitleClass: "text-white/80",
    primaryPillClass: "bg-brand-primary text-white",
    secondaryPillClass: "border border-brand-accent/40 bg-brand-accent/15 text-brand-accent",
    primaryCtaClass: "bg-brand-primary text-white hover:bg-brand-primary-dark",
    secondaryCtaClass: "bg-[#0D7A3E] text-white hover:bg-[#096030]",
    imageBorderClass: "border-white/15",
  },
];

const SLIDE_ITEMS = [
  ...HERO_CARDS.map((card) => ({ card, isClone: false })),
  ...HERO_CARDS.slice(0, CLONE_COUNT).map((card) => ({ card, isClone: true })),
];

function HeroBentoCard({
  card,
  isClone,
}: {
  card: HeroCardConfig;
  isClone: boolean;
}) {
  const BadgeIcon = card.badgeIcon;
  const HeadingTag = card.isMainHeading && !isClone ? "h1" : "h2";

  return (
    <article
      aria-hidden={isClone || undefined}
      className={cn(
        "flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:grid sm:min-h-[300px] sm:grid-cols-[1.15fr_0.85fr] sm:items-center sm:gap-4 sm:p-5 lg:min-h-[320px] lg:gap-5 lg:p-6",
        card.surfaceClass,
      )}
    >
      {/* Top Copy (Mobile) / Left Copy (sm+) */}
      <div className="flex min-w-0 flex-col justify-center sm:h-full">
        <span
          className={cn(
            "inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide shadow-sm sm:py-1 sm:text-[10.5px]",
            card.badgeClass,
          )}
        >
          <BadgeIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
          {card.badge}
        </span>

        <HeadingTag
          className={cn(
            "mt-2 font-heading text-xl font-black leading-[1.12] tracking-tight sm:mt-2.5 sm:text-2xl xl:text-[30px]",
            card.titleClass,
          )}
        >
          {card.title}
        </HeadingTag>

        <p
          className={cn(
            "mt-1 line-clamp-1 text-xs font-medium sm:mt-1.5 sm:line-clamp-2 sm:text-sm",
            card.subtitleClass,
          )}
        >
          {card.subtitle}
        </p>

        <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3">
          <span
            className={cn(
              "rounded-md px-2 py-0.5 text-[11px] font-extrabold tracking-tight sm:px-2.5 sm:py-1 sm:text-xs",
              card.primaryPillClass,
            )}
          >
            {card.primaryPill}
          </span>
          <span
            className={cn(
              "rounded-md px-2 py-0.5 text-[11px] font-bold tracking-tight sm:px-2.5 sm:py-1 sm:text-xs",
              card.secondaryPillClass,
            )}
          >
            {card.secondaryPill}
          </span>
        </div>

        {/* Desktop CTAs (inline inside left column) */}
        <div className="mt-3.5 hidden flex-nowrap items-center gap-2 sm:flex">
          <a
            href={card.primaryCta.href}
            tabIndex={isClone ? -1 : undefined}
            className={cn(
              "inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-4 text-xs font-extrabold shadow-sm transition-colors duration-200 lg:px-3 xl:px-4 xl:text-sm",
              card.primaryCtaClass,
            )}
          >
            {card.primaryCta.label}
          </a>
          <a
            href={card.secondaryCta.href}
            target={card.secondaryCta.external ? "_blank" : undefined}
            rel={card.secondaryCta.external ? "noopener noreferrer" : undefined}
            tabIndex={isClone ? -1 : undefined}
            className={cn(
              "inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg px-4 text-xs font-bold transition-colors duration-200 lg:px-3 xl:px-4 xl:text-sm",
              card.secondaryCtaClass,
            )}
          >
            {card.secondaryCta.label}
          </a>
        </div>
      </div>

      {/* Middle 3-Photo Strip (Mobile: h-24 compact 1 wide + 2 square; Desktop: 1 top + 2 below) */}
      <div className="mt-3 grid grid-cols-4 gap-2 sm:mt-0 sm:grid-cols-2">
        <a
          href={card.images[0].href}
          tabIndex={isClone ? -1 : undefined}
          className={cn(
            "col-span-2 overflow-hidden rounded-xl border bg-[#F7F7F7] shadow-sm transition-transform duration-200 hover:-translate-y-0.5",
            card.imageBorderClass,
          )}
        >
          <ProductImage
            slug={card.images[0].slug}
            name={card.images[0].name}
            aspectClassName="h-24 sm:h-auto sm:aspect-[16/9]"
            loading={isClone ? "lazy" : "eager"}
            sizes="(max-width: 640px) 44vw, (max-width: 1024px) 38vw, 240px"
          />
        </a>
        <a
          href={card.images[1].href}
          tabIndex={isClone ? -1 : undefined}
          className={cn(
            "col-span-1 overflow-hidden rounded-xl border bg-[#F7F7F7] shadow-sm transition-transform duration-200 hover:-translate-y-0.5",
            card.imageBorderClass,
          )}
        >
          <ProductImage
            slug={card.images[1].slug}
            name={card.images[1].name}
            aspectClassName="h-24 sm:h-auto sm:aspect-[4/3]"
            loading={isClone ? "lazy" : "eager"}
            sizes="(max-width: 640px) 22vw, 130px"
          />
        </a>
        <a
          href={card.images[2].href}
          tabIndex={isClone ? -1 : undefined}
          className={cn(
            "col-span-1 overflow-hidden rounded-xl border bg-[#F7F7F7] shadow-sm transition-transform duration-200 hover:-translate-y-0.5",
            card.imageBorderClass,
          )}
        >
          <ProductImage
            slug={card.images[2].slug}
            name={card.images[2].name}
            aspectClassName="h-24 sm:h-auto sm:aspect-[4/3]"
            loading={isClone ? "lazy" : "eager"}
            sizes="(max-width: 640px) 22vw, 130px"
          />
        </a>
      </div>

      {/* Bottom CTAs (Mobile only: 2 equal thumb-friendly buttons side-by-side) */}
      <div className="mt-3 flex flex-nowrap items-center gap-2 sm:hidden">
        <a
          href={card.primaryCta.href}
          tabIndex={isClone ? -1 : undefined}
          className={cn(
            "inline-flex min-h-[40px] flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2 py-2 text-center text-xs font-extrabold shadow-sm transition-colors duration-200",
            card.primaryCtaClass,
          )}
        >
          {card.primaryCta.label}
        </a>
        <a
          href={card.secondaryCta.href}
          target={card.secondaryCta.external ? "_blank" : undefined}
          rel={card.secondaryCta.external ? "noopener noreferrer" : undefined}
          tabIndex={isClone ? -1 : undefined}
          className={cn(
            "inline-flex min-h-[40px] flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2 py-2 text-center text-xs font-bold transition-colors duration-200",
            card.secondaryCtaClass,
          )}
        >
          {card.secondaryCta.label}
        </a>
      </div>
    </article>
  );
}

export function HeroCarousel() {
  const total = HERO_CARDS.length;
  const [index, setIndex] = useState(0);
  const [animated, setAnimated] = useState(true);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches,
  );
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [cycle, setCycle] = useState(0);

  const dragStartRef = useRef<{ pointerId: number; x: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const desktopMq = window.matchMedia("(min-width: 1024px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onDesktop = () => setIsDesktop(desktopMq.matches);
    const onMotion = () => setReducedMotion(motionMq.matches);
    onDesktop();
    onMotion();
    desktopMq.addEventListener("change", onDesktop);
    motionMq.addEventListener("change", onMotion);
    return () => {
      desktopMq.removeEventListener("change", onDesktop);
      motionMq.removeEventListener("change", onMotion);
      if (suppressTimerRef.current) clearTimeout(suppressTimerRef.current);
    };
  }, []);

  const stepNext = useCallback(() => {
    setAnimated(!reducedMotion);
    setIndex((current) => (current >= total ? total : current + 1));
    setCycle((c) => c + 1);
  }, [reducedMotion, total]);

  const stepPrev = useCallback(() => {
    if (index === 0) {
      setAnimated(false);
      setIndex(total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimated(!reducedMotion);
          setIndex(total - 1);
          setCycle((c) => c + 1);
        });
      });
      return;
    }
    setAnimated(!reducedMotion);
    setIndex((current) => current - 1);
    setCycle((c) => c + 1);
  }, [index, reducedMotion, total]);

  const goTo = (target: number) => {
    setAnimated(!reducedMotion);
    setIndex(target);
    setCycle((c) => c + 1);
  };

  useEffect(() => {
    if (paused || dragging || reducedMotion) return;
    const timer = window.setInterval(stepNext, AUTO_SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [dragging, paused, reducedMotion, stepNext, cycle]);

  const handleTransitionEnd = () => {
    if (index >= total) {
      setAnimated(false);
      setIndex(index - total);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimated(true);
        });
      });
    }
  };

  const activeDot = index % total;
  // Desktop (lg+): 2 full cards with gap-5 (20px) => step = (100% + 20px) / 2
  // Mobile (<lg): 88% width card peeking next card with gap-3 (12px) => step = 88% + 12px
  const baseTransform = isDesktop
    ? `calc(${-index} * ((100% + 20px) / 2) + ${dragOffset}px)`
    : `calc(${-index} * (88% + 12px) + ${dragOffset}px)`;

  const finishDrag = (pointerId: number, target: HTMLDivElement) => {
    const drag = dragStartRef.current;
    if (!drag || drag.pointerId !== pointerId) return;
    if (target.hasPointerCapture(pointerId)) target.releasePointerCapture(pointerId);

    const delta = dragOffset;
    if (drag.moved) {
      suppressClickRef.current = true;
      if (suppressTimerRef.current) clearTimeout(suppressTimerRef.current);
      suppressTimerRef.current = setTimeout(() => {
        suppressClickRef.current = false;
      }, 250);
    }
    dragStartRef.current = null;
    setDragging(false);
    setDragOffset(0);

    if (delta <= -50) stepNext();
    else if (delta >= 50) stepPrev();
  };

  return (
    <section
      className="container-page pt-3 sm:pt-4"
      aria-roledescription="carousel"
      aria-label="Featured Suriyan Prints categories"
    >
      <div
        className="group/hero relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          if (!dragStartRef.current) setPaused(false);
        }}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setPaused(false);
          }
        }}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        onTouchCancel={() => setPaused(false)}
      >
        {/* Sliding Viewport */}
        <div
          className={cn(
            "overflow-x-hidden rounded-2xl select-none",
            dragging ? "cursor-grabbing" : "cursor-grab",
          )}
          onClickCapture={(event) => {
            if (!suppressClickRef.current) return;
            event.preventDefault();
            event.stopPropagation();
            suppressClickRef.current = false;
          }}
          onPointerDown={(event) => {
            if (event.pointerType === "mouse" && event.button !== 0) return;
            dragStartRef.current = {
              pointerId: event.pointerId,
              x: event.clientX,
              moved: false,
            };
          }}
          onPointerMove={(event) => {
            const drag = dragStartRef.current;
            if (!drag || drag.pointerId !== event.pointerId) return;
            const delta = event.clientX - drag.x;
            if (Math.abs(delta) > 6 && !drag.moved) {
              drag.moved = true;
              setDragging(true);
              event.currentTarget.setPointerCapture(event.pointerId);
            }
            if (drag.moved) {
              setDragOffset(delta);
            }
          }}
          onPointerUp={(event) => finishDrag(event.pointerId, event.currentTarget)}
          onPointerCancel={(event) => finishDrag(event.pointerId, event.currentTarget)}
        >
          <div
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translate3d(${baseTransform}, 0, 0)`,
              transition:
                dragging || !animated
                  ? "none"
                  : "transform 380ms cubic-bezier(0.25, 1, 0.5, 1)",
            }}
            className="flex items-stretch gap-3 lg:gap-5"
          >
            {SLIDE_ITEMS.map(({ card, isClone }, slideIdx) => (
              <div
                key={`${card.id}-${isClone ? "clone" : "main"}-${slideIdx}`}
                className="w-[88%] shrink-0 lg:w-[calc((100%-20px)/2)]"
              >
                <HeroBentoCard card={card} isClone={isClone} />
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Glass Arrows Inside Corners (Hidden on Mobile) */}
        <button
          type="button"
          onClick={stepPrev}
          aria-label="Previous hero card"
          className="absolute left-2 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-text shadow-md ring-1 ring-brand-border/80 backdrop-blur transition-all duration-200 hover:scale-105 hover:bg-white hover:ring-2 hover:ring-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary md:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={stepNext}
          aria-label="Next hero card"
          className="absolute right-2 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-text shadow-md ring-1 ring-brand-border/80 backdrop-blur transition-all duration-200 hover:scale-105 hover:bg-white hover:ring-2 hover:ring-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary md:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Centered Animated Pill Indicators (synced 2500ms) */}
      <div
        className="mt-2.5 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Hero slide indicators"
      >
        {HERO_CARDS.map((card, dotIdx) => {
          const active = dotIdx === activeDot;
          return (
            <button
              key={card.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Show ${card.title}`}
              onClick={() => goTo(dotIdx)}
              className={cn(
                "relative h-2 overflow-hidden rounded-full transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
                active ? "w-10 bg-brand-primary/20" : "w-2 bg-brand-border hover:bg-brand-primary/50",
              )}
            >
              {active ? (
                <span
                  key={`${cycle}-${activeDot}`}
                  style={{
                    animationPlayState:
                      paused || dragging || reducedMotion ? "paused" : "running",
                    transform: reducedMotion ? "scaleX(1)" : undefined,
                  }}
                  className={cn(
                    "absolute inset-0 rounded-full bg-brand-primary",
                    !reducedMotion ? "animate-hero-pill-progress" : "",
                  )}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Compact Trust Strip (2x2 on Mobile, 4-col on sm+) */}
      <div className="mt-2.5 grid grid-cols-2 gap-2 rounded-xl border border-brand-border bg-[#F6F7F9] p-2.5 text-[11px] font-bold text-brand-text sm:grid-cols-4 sm:px-4 sm:py-2.5 sm:text-xs">
        <span className="flex items-center justify-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
          <span className="truncate">Save ~20%</span>
        </span>
        <span className="flex items-center justify-center gap-1.5">
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
          <span className="truncate">Fast Hyderabad Delivery</span>
        </span>
        <span className="flex items-center justify-center gap-1.5">
          <Package className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
          <span className="truncate">Pan-India Courier</span>
        </span>
        <span className="flex items-center justify-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-primary" aria-hidden="true" />
          <span className="truncate">GST Tax Invoice</span>
        </span>
      </div>
    </section>
  );
}
