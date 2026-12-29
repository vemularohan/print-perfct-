import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type SlideMode = "step" | "marquee";

type SlidingProductShelfProps<T> = {
  items: readonly T[];
  getKey: (item: T, index: number) => string;
  renderItem: (item: T, index: number, isClone: boolean) => ReactNode;
  itemClassName: string;
  label: string;
  slideMode?: SlideMode;
  fadeFromClassName?: string;
};

type DragState = {
  pointerId: number;
  startX: number;
  startScrollLeft: number;
  moved: boolean;
};

export function SlidingProductShelf<T>({
  items,
  getKey,
  renderItem,
  itemClassName,
  label,
  slideMode = "step",
  fadeFromClassName = "from-white",
}: SlidingProductShelfProps<T>) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const suppressClickRef = useRef(false);
  const suppressClickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hasOverflow, setHasOverflow] = useState(false);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const update = () => {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      setHasOverflow(maxScroll > 1);
      setCanScrollBack(viewport.scrollLeft > 1);
      setCanScrollForward(viewport.scrollLeft < maxScroll - 1);
    };
    update();
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(update) : null;
    resizeObserver?.observe(viewport);
    resizeObserver?.observe(track);
    viewport.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      resizeObserver?.disconnect();
      viewport.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items.length, slideMode]);

  useEffect(
    () => () => {
      if (suppressClickTimer.current) clearTimeout(suppressClickTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (
      slideMode !== "step" ||
      !inView ||
      paused ||
      reducedMotion ||
      items.length < 2
    ) {
      return;
    }
    const interval = window.setInterval(() => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const firstGroup = track.children.item(0) as HTMLElement | null;
      const first = firstGroup?.firstElementChild as HTMLElement | null;
      const next = first?.nextElementSibling as HTMLElement | null;
      const itemStep = first && next ? next.offsetLeft - first.offsetLeft : 0;
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      if (!itemStep || maxScroll <= 1) return;
      if (viewport.scrollLeft >= maxScroll - 2) {
        viewport.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        viewport.scrollTo({
          left: Math.min(viewport.scrollLeft + itemStep, maxScroll),
          behavior: "smooth",
        });
      }
    }, 2500);
    return () => window.clearInterval(interval);
  }, [inView, items.length, paused, reducedMotion, slideMode]);

  const moveByCards = (direction: -1 | 1) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const firstGroup = track.children.item(0) as HTMLElement | null;
    const first = firstGroup?.firstElementChild as HTMLElement | null;
    const next = first?.nextElementSibling as HTMLElement | null;
    const itemStep = first && next ? next.offsetLeft - first.offsetLeft : 0;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    if (!itemStep || maxScroll <= 1) return;
    const visibleCards = Math.max(1, Math.floor(viewport.clientWidth / itemStep));
    const stepCards = Math.min(3, Math.max(2, visibleCards - 1));
    const target = Math.max(
      0,
      Math.min(viewport.scrollLeft + direction * itemStep * stepCards, maxScroll),
    );
    viewport.scrollTo({
      left: target,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const finishPointer = (pointerId: number, pointerType: string) => {
    const viewport = viewportRef.current;
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== pointerId) return;
    if (viewport?.hasPointerCapture(pointerId)) viewport.releasePointerCapture(pointerId);
    if (drag.moved) {
      suppressClickRef.current = true;
      if (suppressClickTimer.current) clearTimeout(suppressClickTimer.current);
      suppressClickTimer.current = setTimeout(() => {
        suppressClickRef.current = false;
        suppressClickTimer.current = null;
      }, 250);
    }
    dragRef.current = null;
    setDragging(false);
    setPaused(pointerType === "mouse");
  };

  return (
    <div
      role="region"
      aria-label={label}
      aria-roledescription="carousel"
      className="group/shelf relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        if (!dragRef.current) setPaused(false);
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
      onClickCapture={(event) => {
        if (!suppressClickRef.current) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClickRef.current = false;
        if (suppressClickTimer.current) clearTimeout(suppressClickTimer.current);
        suppressClickTimer.current = null;
      }}
    >
      <div
        ref={viewportRef}
        className={`no-scrollbar overflow-x-auto pb-2 pt-1 ${slideMode === "step" ? "snap-x snap-mandatory" : ""} ${dragging ? "cursor-grabbing" : "cursor-grab"} select-none`}
        onPointerDown={(event) => {
          setPaused(true);
          if (event.pointerType !== "mouse") return;
          dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startScrollLeft: event.currentTarget.scrollLeft,
            moved: false,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current;
          if (!drag || drag.pointerId !== event.pointerId) return;
          const delta = event.clientX - drag.startX;
          if (Math.abs(delta) > 5 && !drag.moved) {
            drag.moved = true;
            setDragging(true);
          }
          if (drag.moved) {
            event.preventDefault();
            event.currentTarget.scrollLeft = drag.startScrollLeft - delta;
          }
        }}
        onPointerUp={(event) => finishPointer(event.pointerId, event.pointerType)}
        onPointerCancel={(event) => finishPointer(event.pointerId, event.pointerType)}
        onScroll={() => {
          const viewport = viewportRef.current;
          if (!viewport) return;
          const maxScroll = viewport.scrollWidth - viewport.clientWidth;
          setHasOverflow(maxScroll > 1);
          setCanScrollBack(viewport.scrollLeft > 1);
          setCanScrollForward(viewport.scrollLeft < maxScroll - 1);
        }}
      >
        <div
          ref={trackRef}
          className={`flex ${slideMode === "marquee" ? "w-max animate-shelf-marquee" : "w-max min-w-full gap-4"}`}
          style={{
            animationDuration: `${Math.max(15, items.length * 2.5)}s`,
            animationPlayState: inView && !paused && !reducedMotion ? "running" : "paused",
          }}
        >
          {(slideMode === "marquee" ? [false, true] : [false]).map((isClone) => (
            <div
              key={isClone ? "cloned-shelf" : "shelf"}
              aria-hidden={isClone || undefined}
              className={`flex shrink-0 items-stretch gap-4 ${slideMode === "marquee" ? "pr-4" : ""}`}
            >
              {items.map((item, itemIndex) => (
                <div
                  key={`${getKey(item, itemIndex)}-${isClone ? "clone" : "item"}`}
                  className={`${itemClassName} flex shrink-0 snap-start flex-col transition-[transform,opacity] duration-200 ease-out ${inView || reducedMotion ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"} motion-reduce:transform-none motion-reduce:opacity-100`}
                  style={{
                    transitionDelay:
                      inView && !reducedMotion
                        ? `${Math.min(itemIndex * 60, 420)}ms`
                        : "0ms",
                  }}
                >
                  {renderItem(item, itemIndex, isClone)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {hasOverflow && slideMode === "step" ? (
        <>
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r ${fadeFromClassName} to-transparent transition-opacity duration-200 ${canScrollBack ? "opacity-100" : "opacity-0"}`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l ${fadeFromClassName} to-transparent transition-opacity duration-200 ${canScrollForward ? "opacity-100" : "opacity-0"}`}
          />
          <button
            type="button"
            aria-label={`Previous ${label}`}
            onClick={() => moveByCards(-1)}
            disabled={!canScrollBack}
            className="absolute left-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[2px] border border-[#E3DFD7] bg-white/95 text-[#111318] transition-colors hover:border-[#111318] hover:bg-[#111318] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary disabled:pointer-events-none disabled:opacity-0 sm:left-2"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label={`Next ${label}`}
            onClick={() => moveByCards(1)}
            disabled={!canScrollForward}
            className="absolute right-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[2px] border border-[#E3DFD7] bg-white/95 text-[#111318] transition-colors hover:border-[#111318] hover:bg-[#111318] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary disabled:pointer-events-none disabled:opacity-0 sm:right-2"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      ) : null}
    </div>
  );
}
