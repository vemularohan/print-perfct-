import { useMemo, useState } from "react";
import {
  Briefcase,
  Check,
  GraduationCap,
  MessageCircle,
  PackageCheck,
  Rocket,
  ShoppingBag,
  Sparkles,
  Store,
  Trophy,
} from "lucide-react";
import { toast } from "sonner";
import { ProductImage } from "@/components/product-image";
import {
  formatINR,
  getCatalogProduct,
  getProductPrice,
} from "@/data/catalog";
import { whatsappUrl } from "@/data/site";
import { REWARD_TIERS } from "@/data/siteConfig";
import { addCartLines, getCartTotals, loadCart } from "@/lib/cart";
import { fireConfettiBurst, getHighestTierIndex, getRewardProgress } from "@/lib/celebrate";
import { cn } from "@/lib/utils";

type MissionId = "welcome" | "college" | "startup" | "event";

type Mission = {
  id: MissionId;
  title: string;
  subtitle: string;
  icon: typeof Briefcase;
  badge: string;
  defaultSlugs: readonly string[];
  recommendedSlugs: readonly string[];
};

const MISSIONS: readonly Mission[] = [
  {
    id: "welcome",
    title: "Employee Welcome Kit",
    subtitle: "Onboard new hires in style.",
    icon: Briefcase,
    badge: "HR Favorite",
    defaultSlugs: [
      "custom-branded-diaries",
      "ceramic-coffee-mugs",
      "custom-water-bottles",
      "metal-pens",
    ],
    recommendedSlugs: [
      "branded-laptop-backpacks",
      "custom-polo-tshirts",
      "custom-branded-diaries",
      "ceramic-coffee-mugs",
      "custom-water-bottles",
      "metal-pens",
      "personalised-notebooks",
      "corporate-presentation-folders",
    ],
  },
  {
    id: "college",
    title: "College Fest Pack",
    subtitle: "Squad tees, caps, totes & stickers.",
    icon: GraduationCap,
    badge: "Campus Hit",
    defaultSlugs: ["custom-tshirts", "custom-caps", "die-cut-stickers", "custom-ball-pens"],
    recommendedSlugs: [
      "custom-tshirts",
      "custom-caps",
      "custom-tote-bags",
      "die-cut-stickers",
      "custom-posters",
      "flyers",
      "custom-ball-pens",
      "custom-water-bottles",
    ],
  },
  {
    id: "startup",
    title: "Startup Launch Kit",
    subtitle: "Cards, signage, apparel & swag.",
    icon: Rocket,
    badge: "Founder Pick",
    defaultSlugs: [
      "standard-visiting-cards",
      "custom-tshirts",
      "custom-branded-diaries",
      "die-cut-stickers",
    ],
    recommendedSlugs: [
      "standard-visiting-cards",
      "spot-uv-visiting-cards",
      "custom-tshirts",
      "custom-branded-diaries",
      "die-cut-stickers",
      "letterheads",
      "envelopes",
      "retractable-roll-up-banners",
    ],
  },
  {
    id: "event",
    title: "Event & Stall Pack",
    subtitle: "Banners, flyers, pens & crew wear.",
    icon: Store,
    badge: "Expo Ready",
    defaultSlugs: ["retractable-roll-up-banners", "vinyl-banners", "flyers", "custom-ball-pens"],
    recommendedSlugs: [
      "retractable-roll-up-banners",
      "vinyl-banners",
      "flyers",
      "custom-posters",
      "custom-polo-tshirts",
      "custom-caps",
      "custom-ball-pens",
      "custom-tote-bags",
    ],
  },
];

const QTY_OPTIONS = [10, 25, 50, 100, 250] as const;

function resolveValidQty(slug: string, selectedQty: number) {
  const product = getCatalogProduct(slug);
  if (!product?.price) return selectedQty;
  const pack = product.price.quantity;
  if (pack <= 1) return selectedQty;
  // Ensure exact multiple of the pack size (e.g. 100-card packs)
  return Math.max(pack, Math.ceil(selectedQty / pack) * pack);
}

export function KitBuilder({ initialMission }: { initialMission?: string }) {
  const startMission =
    MISSIONS.find((m) => m.id === initialMission) ?? MISSIONS[0];

  const [missionId, setMissionId] = useState<MissionId>(startMission.id);
  const [equipped, setEquipped] = useState<string[]>([...startMission.defaultSlugs]);
  const [kitQty, setKitQty] = useState<number>(25);
  const [lastPopped, setLastPopped] = useState<string | null>(null);

  const mission = MISSIONS.find((m) => m.id === missionId) ?? MISSIONS[0];

  const handleSelectMission = (next: Mission) => {
    setMissionId(next.id);
    setEquipped([...next.defaultSlugs]);
    toast.success(`${next.title} loadout equipped!`);
  };

  const toggleItem = (slug: string) => {
    setEquipped((prev) => {
      const exists = prev.includes(slug);
      if (!exists) {
        setLastPopped(slug);
        window.setTimeout(() => setLastPopped((cur) => (cur === slug ? null : cur)), 320);
      }
      return exists ? prev.filter((item) => item !== slug) : [...prev, slug];
    });
  };

  const loadoutProducts = useMemo(
    () =>
      mission.recommendedSlugs
        .map((slug) => getCatalogProduct(slug))
        .filter((item) => item !== undefined),
    [mission],
  );

  const summary = useMemo(() => {
    let total = 0;
    let marketTotal = 0;
    const lines = equipped.flatMap((slug) => {
      const product = getCatalogProduct(slug);
      if (!product) return [];
      const qty = resolveValidQty(slug, kitQty);
      const pricing = getProductPrice(product, qty);
      if (pricing) {
        total += pricing.amount;
        marketTotal += pricing.marketPrice;
      }
      return [{ product, qty, pricing }];
    });
    return {
      lines,
      total,
      marketTotal,
      savings: Math.max(0, marketTotal - total),
      progress: getRewardProgress(total),
    };
  }, [equipped, kitQty]);

  const handleAddKitToCart = () => {
    if (!summary.lines.length) {
      toast.error("Tap at least one item to add to your kit.");
      return;
    }
    const prevSubtotal = getCartTotals(loadCart()).subtotal;
    const prevTier = getHighestTierIndex(prevSubtotal);

    const next = addCartLines(
      summary.lines.map(({ product, qty }) => ({
        slug: product.slug,
        qty,
        materialType: product.options.materialTypes[0] ?? "",
        printMethod: product.options.printMethods[0] ?? "",
        customisation: `Kit: ${mission.title}`,
      })),
    );
    const nextSubtotal = getCartTotals(next).subtotal;
    const nextTier = getHighestTierIndex(nextSubtotal);

    fireConfettiBurst();
    toast.success(
      nextTier > prevTier
        ? `${mission.title} added! Reward tier unlocked.`
        : `${mission.title} (${summary.lines.length} items) added to cart!`,
    );
  };

  const whatsappMessage = [
    `Hi Suriyan Prints, I built a ${mission.title} loadout:`,
    "",
    ...summary.lines.map(
      ({ product, qty, pricing }) =>
        `- ${product.name} × ${qty} pcs${pricing ? ` = ${formatINR(pricing.amount)}` : ""}`,
    ),
    "",
    `Total Kit Estimate: ${formatINR(summary.total)}`,
    `Total Saved vs Market Rates: ${formatINR(summary.savings)}`,
    summary.progress.currentTier
      ? `Unlocked Perk: ${summary.progress.currentTier.label}`
      : "",
    "Please share GST invoice & final turnaround timeline.",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="bg-white py-8 sm:py-10">
      <div className="container-page">
        {/* Header */}
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-brand-accent-foreground shadow-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              3-Step Loadout Builder
            </span>
            <h1 className="mt-2 font-heading text-3xl font-black tracking-tight text-brand-text sm:text-4xl">
              Build Your Custom Kit
            </h1>
            <p className="mt-1 text-sm font-medium text-brand-muted">
              Pick a mission, tap to equip items, and unlock bulk rewards live.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-tint px-3.5 py-1.5 text-xs font-extrabold text-brand-primary">
            <PackageCheck className="h-4 w-4" aria-hidden="true" />
            {equipped.length} Equipped
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
          <div className="space-y-8">
            {/* STEP 1 — Pick Your Mission */}
            <section aria-labelledby="step-1-heading">
              <h2
                id="step-1-heading"
                className="mb-3 flex items-center gap-2 font-heading text-lg font-black text-brand-text"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-xs font-extrabold text-white">
                  1
                </span>
                Pick Your Mission
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {MISSIONS.map((item) => {
                  const Icon = item.icon;
                  const active = item.id === missionId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectMission(item)}
                      className={cn(
                        "group flex flex-col items-start rounded-xl border-2 p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5",
                        active
                          ? "border-brand-primary bg-brand-tint shadow-md"
                          : "border-brand-border bg-white hover:border-brand-primary/50 hover:shadow-card",
                      )}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={cn(
                            "flex h-9 w-9 items-center justify-center rounded-lg transition-colors",
                            active
                              ? "bg-brand-primary text-white"
                              : "bg-brand-tint-navy text-brand-secondary group-hover:bg-brand-primary group-hover:text-white",
                          )}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="rounded-full bg-brand-accent/90 px-2 py-0.5 text-[10px] font-extrabold text-brand-accent-foreground">
                          {item.badge}
                        </span>
                      </div>
                      <span className="mt-2.5 text-sm font-extrabold text-brand-text">
                        {item.title}
                      </span>
                      <span className="mt-0.5 text-xs text-brand-muted">
                        {item.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* STEP 2 — Tap to Equip Your Items */}
            <section aria-labelledby="step-2-heading">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h2
                  id="step-2-heading"
                  className="flex items-center gap-2 font-heading text-lg font-black text-brand-text"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-xs font-extrabold text-white">
                    2
                  </span>
                  Tap to Equip Items
                </h2>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-[11px] font-bold uppercase tracking-wider text-brand-muted">
                    Kit Qty:
                  </span>
                  {QTY_OPTIONS.map((qty) => (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setKitQty(qty)}
                      className={cn(
                        "h-8 rounded-full border px-3 text-xs font-extrabold transition-colors",
                        kitQty === qty
                          ? "border-brand-secondary bg-brand-secondary text-white"
                          : "border-brand-border bg-white text-brand-text hover:border-brand-secondary",
                      )}
                    >
                      {qty}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {loadoutProducts.map((product) => {
                  const isEquipped = equipped.includes(product.slug);
                  const qty = resolveValidQty(product.slug, kitQty);
                  const pricing = getProductPrice(product, qty);

                  return (
                    <button
                      key={product.slug}
                      type="button"
                      onClick={() => toggleItem(product.slug)}
                      aria-pressed={isEquipped}
                      className={cn(
                        "group relative flex flex-col overflow-hidden rounded-xl border-2 bg-white text-left transition-all duration-200 hover:-translate-y-0.5",
                        isEquipped
                          ? "border-brand-primary shadow-md ring-2 ring-brand-primary/15"
                          : "border-brand-border hover:border-brand-primary/40",
                        lastPopped === product.slug ? "animate-kit-pop" : "",
                      )}
                    >
                      <div className="relative w-full">
                        <ProductImage
                          slug={product.slug}
                          name={product.name}
                          sizes="220px"
                        />
                        <span
                          className={cn(
                            "absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full shadow-sm transition-colors",
                            isEquipped
                              ? "bg-brand-primary text-white"
                              : "bg-white/95 text-brand-muted ring-1 ring-brand-border",
                          )}
                        >
                          {isEquipped ? (
                            <Check className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <span className="text-base font-bold leading-none">+</span>
                          )}
                        </span>
                        {product.price ? (
                          <span className="absolute bottom-2 left-2 rounded-md bg-brand-secondary px-2 py-0.5 text-[10px] font-bold text-white">
                            {qty} pcs
                          </span>
                        ) : null}
                      </div>
                      <div className="flex flex-1 flex-col gap-1 p-2.5">
                        <span className="line-clamp-2 min-h-[2.25rem] text-xs font-bold leading-tight text-brand-text">
                          {product.name}
                        </span>
                        <div className="mt-auto flex items-baseline justify-between gap-1 text-xs">
                          <span className="font-extrabold text-brand-primary">
                            {pricing ? formatINR(pricing.amount) : "Quote"}
                          </span>
                          {product.price ? (
                            <span className="text-[10px] text-brand-muted">
                              {formatINR(product.price.amount)}/{product.price.quantity === 1 ? "pc" : product.price.quantity}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* STEP 3 — Instant Kit Summary & Unlock Badge */}
          <aside className="rounded-2xl border-2 border-brand-secondary bg-white p-5 shadow-elevated lg:sticky lg:top-40">
            <h2 className="flex items-center gap-2 font-heading text-lg font-black text-brand-secondary">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-primary text-xs font-extrabold text-white">
                3
              </span>
              Your Kit Summary
            </h2>
            <p className="mt-1 text-xs font-semibold text-brand-muted">{mission.title}</p>

            {/* Reward Tier Progress */}
            <div className="mt-4 rounded-xl border border-brand-border bg-brand-tint p-3">
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="inline-flex items-center gap-1 text-brand-primary">
                  <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                  {summary.progress.currentTier
                    ? `Unlocked: ${summary.progress.currentTier.label}`
                    : "Unlock Free Perks"}
                </span>
                <span className="text-brand-secondary">{summary.progress.percent}%</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white ring-1 ring-brand-border">
                <div
                  className="h-full rounded-full bg-brand-primary transition-all duration-500 ease-out"
                  style={{ width: `${summary.progress.percent}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] font-semibold text-brand-muted">
                {summary.progress.nextTier
                  ? `Add ${formatINR(summary.progress.remaining)} more to unlock ${summary.progress.nextTier.label}!`
                  : "All bulk reward perks unlocked!"}
              </p>
              <div className="mt-2 flex flex-wrap gap-1">
                {REWARD_TIERS.map((tier) => {
                  const unlocked = summary.total >= tier.threshold;
                  return (
                    <span
                      key={tier.id}
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-bold",
                        unlocked
                          ? "bg-brand-accent text-brand-accent-foreground"
                          : "bg-white text-brand-muted ring-1 ring-brand-border",
                      )}
                    >
                      {unlocked ? "✓ " : ""}
                      {tier.shortLabel}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Itemized List */}
            <ul className="mt-4 max-h-56 space-y-2 overflow-y-auto pr-1 text-xs">
              {summary.lines.length ? (
                summary.lines.map(({ product, qty, pricing }) => (
                  <li
                    key={product.slug}
                    className="flex items-center justify-between gap-2 border-b border-brand-border/70 pb-1.5"
                  >
                    <span className="min-w-0 flex-1 truncate font-semibold text-brand-text">
                      {product.name}{" "}
                      <span className="text-brand-muted">× {qty}</span>
                    </span>
                    <span className="shrink-0 font-bold text-brand-text">
                      {pricing ? formatINR(pricing.amount) : "Quote"}
                    </span>
                  </li>
                ))
              ) : (
                <li className="py-4 text-center text-brand-muted">
                  Tap product cards on the left to load your kit.
                </li>
              )}
            </ul>

            {/* Totals & Savings */}
            <div className="mt-4 space-y-2 border-t border-brand-border pt-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-bold text-brand-text">Bundle Total</span>
                <span className="font-heading text-2xl font-black text-brand-secondary">
                  {formatINR(summary.total)}
                </span>
              </div>
              <div className="rounded-lg bg-brand-accent/20 px-3 py-2 text-center text-xs font-extrabold text-brand-text">
                Total You Save: {formatINR(summary.savings)} vs Market Rates
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={handleAddKitToCart}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-brand-primary-dark"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Add Full Kit to Cart
              </button>
              <a
                href={whatsappUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0D7A3E] px-4 text-xs font-extrabold text-white transition-colors hover:bg-[#096030] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send Kit to WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
