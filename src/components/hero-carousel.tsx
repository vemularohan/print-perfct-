import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductImage } from "@/components/product-image";
import { whatsappUrl } from "@/data/site";
import { cn } from "@/lib/utils";

const AUTO_SLIDE_MS = 2500;
const CLONE_COUNT = 2;

type HeroSlide = {
  id: string;
  indexLabel: string;
  title: string;
  isMainHeading?: boolean;
  specs: readonly string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string; external?: boolean };
  mosaic: readonly [
    { slug: string; name: string },
    { slug: string; name: string },
    { slug: string; name: string },
    { slug: string; name: string },
  ];
  panelClass: string;
  eyebrowClass: string;
  specBorderClass: string;
  specTextClass: string;
  primaryBtnClass: string;
  secondaryBtnClass: string;
};

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "apparel",
    indexLabel: "01 / APPAREL & UNIFORMS",
    title: "Custom T-Shirts & Embroidered Polos",
    isMainHeading: true,
    specs: ["T-SHIRTS ₹335", "POLOS ₹455", "CAPS ₹249"],
    primaryCta: { label: "Shop Apparel →", href: "/category/clothing-caps-bags" },
    secondaryCta: { label: "Build a Kit", href: "/kit-builder?mission=welcome" },
    mosaic: [
      { slug: "custom-tshirts", name: "Custom T-Shirts" },
      { slug: "custom-polo-tshirts", name: "Custom Polo T-Shirts" },
      { slug: "custom-embroidered-dress-shirts", name: "Embroidered Dress Shirts" },
      { slug: "custom-caps", name: "Custom Caps" },
    ],
    panelClass: "bg-[#F9F7F3] text-[#111318]",
    eyebrowClass: "text-brand-primary",
    specBorderClass: "border-[#D4CFC5]",
    specTextClass: "text-[#111318]",
    primaryBtnClass: "bg-brand-primary text-white hover:bg-brand-primary-dark",
    secondaryBtnClass: "border border-[#111318] text-[#111318] hover:bg-[#111318] hover:text-white",
  },
  {
    id: "visiting-cards",
    indexLabel: "02 / VISITING CARDS",
    title: "Crisp Card Stocks & NFC Smart Cards",
    specs: ["100 STD ₹160", "SPOT UV ₹465", "NFC ₹799"],
    primaryCta: { label: "Shop Cards →", href: "/category/visiting-cards" },
    secondaryCta: { label: "Print Lab", href: "/#proof-sheet" },
    mosaic: [
      { slug: "standard-visiting-cards", name: "Standard Visiting Cards" },
      { slug: "spot-uv-visiting-cards", name: "Spot UV Visiting Cards" },
      { slug: "nfc-smart-visiting-cards", name: "NFC Smart Visiting Cards" },
      { slug: "premium-plus-visiting-cards", name: "Premium Plus Visiting Cards" },
    ],
    panelClass: "bg-[#031A3E] text-white",
    eyebrowClass: "text-brand-accent",
    specBorderClass: "border-white/20",
    specTextClass: "text-white/90",
    primaryBtnClass: "bg-brand-primary text-white hover:bg-brand-primary-dark",
    secondaryBtnClass: "border border-white/40 text-white hover:bg-white hover:text-[#031A3E]",
  },
  {
    id: "drinkware",
    indexLabel: "03 / DRINKWARE",
    title: "Branded Mugs, Bottles & Tumblers",
    specs: ["MUGS ₹225", "BOTTLES ₹349", "TUMBLERS ₹679"],
    primaryCta: { label: "Shop Drinkware →", href: "/category/drinkware" },
    secondaryCta: { label: "Corporate Gifts", href: "/category/corporate-gifts-pens" },
    mosaic: [
      { slug: "custom-water-bottles", name: "Custom Water Bottles" },
      { slug: "ceramic-coffee-mugs", name: "Ceramic Coffee Mugs" },
      { slug: "personalised-photo-mugs", name: "Personalised Photo Mugs" },
      { slug: "custom-stainless-tumblers", name: "Custom Stainless Tumblers" },
    ],
    panelClass: "bg-[#F4F1EA] text-[#031A3E]",
    eyebrowClass: "text-brand-primary",
    specBorderClass: "border-[#CFC9BC]",
    specTextClass: "text-[#031A3E]",
    primaryBtnClass: "bg-[#031A3E] text-white hover:bg-[#111318]",
    secondaryBtnClass: "border border-[#031A3E] text-[#031A3E] hover:bg-[#031A3E] hover:text-white",
  },
  {
    id: "signs-stickers",
    indexLabel: "04 / SIGNS & STICKERS",
    title: "Banners, Posters & Die-Cut Stickers",
    specs: ["POSTERS ₹119", "STICKERS ₹199", "ROLL-UP ₹1,519"],
    primaryCta: { label: "Signs & Banners →", href: "/category/signs-banners-marketing" },
    secondaryCta: { label: "Stickers", href: "/category/labels-stickers" },
    mosaic: [
      { slug: "retractable-roll-up-banners", name: "Roll-up Banners" },
      { slug: "vinyl-banners", name: "Vinyl Banners" },
      { slug: "die-cut-stickers", name: "Die Cut Stickers" },
      { slug: "product-roll-labels", name: "Product Roll Labels" },
    ],
    panelClass: "bg-[#A30307] text-white",
    eyebrowClass: "text-brand-accent",
    specBorderClass: "border-white/25",
    specTextClass: "text-white",
    primaryBtnClass: "bg-[#031A3E] text-white hover:bg-[#111318]",
    secondaryBtnClass: "border border-white/50 text-white hover:bg-white hover:text-[#A30307]",
  },
  {
    id: "stationery-stamps",
    indexLabel: "05 / STATIONERY & STAMPS",
    title: "Branded Diaries, Pens & Office Stamps",
    specs: ["DIARIES ₹330", "PENS ₹149", "STAMPS ₹135"],
    primaryCta: { label: "Stationery →", href: "/category/stationery-diaries" },
    secondaryCta: { label: "Stamps", href: "/category/stamps-ink" },
    mosaic: [
      { slug: "custom-branded-diaries", name: "Custom Branded Diaries" },
      { slug: "self-inking-stamps", name: "Self Inking Stamps" },
      { slug: "metal-pens", name: "Metal Pens" },
      { slug: "letterheads", name: "Letterheads" },
    ],
    panelClass: "bg-[#FFFFFF] text-[#111318]",
    eyebrowClass: "text-[#031A3E]",
    specBorderClass: "border-[#E3DFD7]",
    specTextClass: "text-[#111318]",
    primaryBtnClass: "bg-brand-primary text-white hover:bg-brand-primary-dark",
    secondaryBtnClass: "border border-[#111318] text-[#111318] hover:bg-[#111318] hover:text-white",
  },
  {
    id: "bags-bulk",
    indexLabel: "06 / BAGS & BULK DROPS",
    title: "Tote Bags, Backpacks & Event Runs",
    specs: ["TOTES ₹265", "BACKPACKS ₹1,039", "50–5,000+ BULK"],
    primaryCta: { label: "Shop Bags →", href: "/category/clothing-caps-bags" },
    secondaryCta: {
      label: "WhatsApp Bulk",
      href: whatsappUrl("Hi Suriyan Prints, I need bulk pricing for bags and event runs."),
      external: true,
    },
    mosaic: [
      { slug: "branded-laptop-backpacks", name: "Branded Laptop Backpacks" },
      { slug: "custom-tote-bags", name: "Custom Tote Bags" },
      { slug: "single-fold-umbrellas", name: "Single Fold Umbrellas" },
      { slug: "corporate-onboarding-gift-combos", name: "Onboarding Gift Kits" },
    ],
    panelClass: "bg-[#111318] text-white",
    eyebrowClass: "text-brand-accent",
    specBorderClass: "border-white/20",
    specTextClass: "text-white/90",
    primaryBtnClass: "bg-brand-primary text-white hover:bg-brand-primary-dark",
    secondaryBtnClass: "bg-[#0D7A3E] text-white hover:bg-[#096030]",
  },
];

const SLIDE_ITEMS = [
  ...HERO_SLIDES.map((slide) => ({ slide, isClone: false })),
  ...HERO_SLIDES.slice(0, CLONE_COUNT).map((slide) => ({ slide, isClone: true })),
];

function EditorialPanel({
  slide,
  isClone,
}: {
  slide: HeroSlide;
  isClone: boolean;
}) {
  const HeadingTag = slide.isMainHeading && !isClone ? "h1" : "h2";

  return (
    <article
      aria-hidden={isClone || undefined}
      className={cn(
        "flex h-full flex-col-reverse overflow-hidden border-r border-[#E3DFD7] lg:grid lg:min-h-[380px] lg:grid-cols-[1.08fr_0.92fr]",
        slide.panelClass,
      )}
    >
      {/* Text Block */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-6 lg:p-8 xl:p-10">
        <div>
          <p
            className={cn(
              "font-mono text-[10px] font-semibold uppercase tracking-[0.14em] sm:text-[11px]",
              slide.eyebrowClass,
            )}
          >
            {slide.indexLabel}
          </p>
          <HeadingTag className="mt-2 font-heading text-2xl font-bold leading-[1.05] tracking-[-0.025em] sm:text-3xl xl:text-[38px]">
            {slide.title}
          </HeadingTag>
        </div>

        <div className="mt-4">
          <div
            className={cn(
              "flex flex-wrap items-center gap-x-4 gap-y-1 border-y py-2 font-mono text-[10.5px] font-semibold uppercase tracking-wide sm:py-2.5 sm:text-[11px]",
              slide.specBorderClass,
              slide.specTextClass,
            )}
          >
            {slide.specs.map((spec, idx) => (
              <span key={spec} className="inline-flex items-center gap-4 whitespace-nowrap">
                {spec}
                {idx < slide.specs.length - 1 ? (
                  <span className="opacity-35" aria-hidden="true">|</span>
                ) : null}
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-nowrap items-center gap-2">
            <a
              href={slide.primaryCta.href}
              tabIndex={isClone ? -1 : undefined}
              className={cn(
                "inline-flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-[4px] px-3 text-xs font-semibold transition-colors duration-200 sm:flex-none sm:px-5 sm:text-sm lg:px-3.5 lg:text-xs xl:px-5 xl:text-sm",
                slide.primaryBtnClass,
              )}
            >
              {slide.primaryCta.label}
            </a>
            <a
              href={slide.secondaryCta.href}
              target={slide.secondaryCta.external ? "_blank" : undefined}
              rel={slide.secondaryCta.external ? "noopener noreferrer" : undefined}
              tabIndex={isClone ? -1 : undefined}
              className={cn(
                "inline-flex h-10 flex-1 items-center justify-center whitespace-nowrap rounded-[4px] px-3 text-xs font-semibold transition-colors duration-200 sm:flex-none sm:px-5 sm:text-sm lg:px-3.5 lg:text-xs xl:px-5 xl:text-sm",
                slide.secondaryBtnClass,
              )}
            >
              {slide.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge Product Mosaic */}
      <div className="grid h-44 w-full grid-cols-2 grid-rows-1 gap-[2px] bg-[#E3DFD7] sm:h-52 lg:h-full lg:grid-rows-2">
        {slide.mosaic.map((photo, idx) => (
          <div
            key={photo.slug}
            className={cn(
              "relative h-full w-full overflow-hidden bg-white",
              idx >= 2 ? "hidden lg:block" : "block",
            )}
          >
            <ProductImage
              slug={photo.slug}
              name={photo.name}
              aspectClassName="h-full w-full"
              loading={isClone ? "lazy" : "eager"}
              sizes="(max-width: 1024px) 44vw, 240px"
            />
          </div>
        ))}
      </div>
    </article>
  );
}

export function HeroCarousel() {
  const total = HERO_SLIDES.length;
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
        requestAnimationFrame(() => setAnimated(true));
      });
    }
  };

  const activeDot = index % total;
  const baseTransform = isDesktop
    ? `calc(${-index} * 50% + ${dragOffset}px)`
    : `calc(${-index} * 88vw + ${dragOffset}px)`;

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
      className="relative w-full overflow-x-hidden border-b border-[#E3DFD7] bg-[#F9F7F3]"
      aria-roledescription="carousel"
      aria-label="Featured printing sections"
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
      <div
        className={cn("select-none overflow-x-hidden", dragging ? "cursor-grabbing" : "cursor-grab")}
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
          if (drag.moved) setDragOffset(delta);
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
          className="flex items-stretch"
        >
          {SLIDE_ITEMS.map(({ slide, isClone }, slideIdx) => (
            <div
              key={`${slide.id}-${isClone ? "clone" : "main"}-${slideIdx}`}
              className="w-[88vw] shrink-0 lg:w-1/2"
            >
              <EditorialPanel slide={slide} isClone={isClone} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Hairline Controls Bar: Progress + Square Desktop Arrows */}
      <div className="flex h-9 items-center justify-between border-t border-[#E3DFD7] bg-white px-3 sm:px-5 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] font-semibold tabular-nums text-[#111318]">
            0{activeDot + 1} / 0{total}
          </span>
          <div className="relative h-[2px] w-28 overflow-hidden bg-[#E3DFD7] sm:w-44">
            <span
              key={`${cycle}-${activeDot}`}
              style={{
                animationPlayState:
                  paused || dragging || reducedMotion ? "paused" : "running",
                transform: reducedMotion ? "scaleX(1)" : undefined,
              }}
              className={cn(
                "absolute inset-0 bg-brand-primary",
                !reducedMotion ? "animate-hero-pill-progress" : "",
              )}
            />
          </div>
        </div>

        <div className="hidden items-center gap-1 md:flex">
          <button
            type="button"
            onClick={stepPrev}
            aria-label="Previous slide"
            className="flex h-7 w-7 items-center justify-center rounded-[2px] border border-[#E3DFD7] bg-white text-[#111318] transition-colors hover:border-[#111318] hover:bg-[#111318] hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={stepNext}
            aria-label="Next slide"
            className="flex h-7 w-7 items-center justify-center rounded-[2px] border border-[#E3DFD7] bg-white text-[#111318] transition-colors hover:border-[#111318] hover:bg-[#111318] hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
