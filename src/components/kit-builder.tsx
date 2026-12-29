import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { ProductImage } from "@/components/product-image";
import { formatINR, getCatalogProduct, getProductPrice } from "@/data/catalog";
import { whatsappUrl } from "@/data/site";
import { REWARD_TIERS } from "@/data/siteConfig";
import { addCartLines, getCartTotals, loadCart } from "@/lib/cart";
import { fireConfettiBurst, getHighestTierIndex, getRewardProgress } from "@/lib/celebrate";
import { cn } from "@/lib/utils";

type MissionId = "welcome" | "college" | "startup" | "event";

type Mission = {
  id: MissionId;
  code: string;
  title: string;
  defaultSlugs: readonly string[];
  recommendedSlugs: readonly string[];
};

const MISSIONS: readonly Mission[] = [
  {
    id: "welcome",
    code: "KIT-01",
    title: "Employee Welcome Kit",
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
    code: "KIT-02",
    title: "College Fest Pack",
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
    code: "KIT-03",
    title: "Startup Launch Kit",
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
    code: "KIT-04",
    title: "Event & Stall Pack",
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
  return Math.max(pack, Math.ceil(selectedQty / pack) * pack);
}

export function KitBuilder({ initialMission }: { initialMission?: string }) {
  const startMission = MISSIONS.find((m) => m.id === initialMission) ?? MISSIONS[0];
  const [missionId, setMissionId] = useState<MissionId>(startMission.id);
  const [equipped, setEquipped] = useState<string[]>([...startMission.defaultSlugs]);
  const [kitQty, setKitQty] = useState<number>(25);

  const mission = MISSIONS.find((m) => m.id === missionId) ?? MISSIONS[0];

  const handleSelectMission = (next: Mission) => {
    setMissionId(next.id);
    setEquipped([...next.defaultSlugs]);
  };

  const toggleItem = (slug: string) => {
    setEquipped((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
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
      toast.error("Select at least one item for your print box.");
      return;
    }
    const prevTier = getHighestTierIndex(getCartTotals(loadCart()).subtotal);
    const next = addCartLines(
      summary.lines.map(({ product, qty }) => ({
        slug: product.slug,
        qty,
        materialType: product.options.materialTypes[0] ?? "",
        printMethod: product.options.printMethods[0] ?? "",
        customisation: `Box: ${mission.title}`,
      })),
    );
    if (getHighestTierIndex(getCartTotals(next).subtotal) > prevTier) {
      fireConfettiBurst();
    }
    toast.success(`${mission.title} (${summary.lines.length} items) added to cart.`);
  };

  const whatsappMessage = [
    `Hi Suriyan Prints — ${mission.title} (${mission.code}):`,
    "",
    ...summary.lines.map(
      ({ product, qty, pricing }) =>
        `- ${product.name} x ${qty} pcs${pricing ? ` = ${formatINR(pricing.amount)}` : ""}`,
    ),
    "",
    `Total: ${formatINR(summary.total)}`,
    `Saved vs Market: ${formatINR(summary.savings)}`,
    summary.progress.currentTier ? `Tier Unlocked: ${summary.progress.currentTier.label}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="drafting-grid min-h-[70vh] py-8 sm:py-10">
      <div className="container-page">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#111318]/20 pb-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-primary">
              PACKING LIST BUILDER • {mission.code}
            </p>
            <h1 className="mt-1 font-heading text-3xl font-bold tracking-[-0.025em] text-[#111318] sm:text-4xl">
              Build Your Print Box
            </h1>
          </div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#111318]">
            {equipped.length} ITEMS SELECTED
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="space-y-6">
            {/* Step 1: Mission Tabs */}
            <div className="grid grid-cols-2 gap-[1px] border border-[#E3DFD7] bg-[#E3DFD7] sm:grid-cols-4">
              {MISSIONS.map((item) => {
                const active = item.id === missionId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectMission(item)}
                    className={cn(
                      "flex flex-col items-start p-3.5 text-left transition-colors",
                      active
                        ? "bg-[#111318] text-white"
                        : "bg-white text-[#111318] hover:bg-[#F9F7F3]",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-[10px] font-semibold uppercase tracking-widest",
                        active ? "text-brand-accent" : "text-[#5A606B]",
                      )}
                    >
                      {item.code}
                    </span>
                    <span className="mt-1 text-sm font-semibold">{item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Step 2: Quantity Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3 border border-[#E3DFD7] bg-white px-4 py-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A606B]">
                Run Quantity
              </span>
              <div className="flex flex-wrap gap-1.5">
                {QTY_OPTIONS.map((qty) => (
                  <button
                    key={qty}
                    type="button"
                    onClick={() => setKitQty(qty)}
                    className={cn(
                      "h-8 rounded-[3px] border px-3 font-mono text-xs font-semibold transition-colors",
                      kitQty === qty
                        ? "border-brand-primary bg-brand-primary text-white"
                        : "border-[#E3DFD7] bg-[#F9F7F3] text-[#111318] hover:border-[#111318]",
                    )}
                  >
                    {qty}
                  </button>
                ))}
              </div>
            </div>

            {/* Loadout Grid */}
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
                      "group relative flex flex-col overflow-hidden rounded-[4px] border bg-white text-left transition-colors",
                      isEquipped
                        ? "border-[#111318] ring-1 ring-[#111318]"
                        : "border-[#E5E2DC] hover:border-[#111318]/60",
                    )}
                  >
                    <div className="relative w-full border-b border-[#E5E2DC]">
                      <ProductImage slug={product.slug} name={product.name} sizes="220px" />
                      <span
                        className={cn(
                          "absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-[2px] font-mono text-xs font-bold",
                          isEquipped
                            ? "bg-brand-primary text-white"
                            : "border border-[#D4CFC5] bg-white text-[#111318]",
                        )}
                      >
                        {isEquipped ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : "+"}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col gap-1 p-2.5">
                      <span className="line-clamp-2 min-h-[2.25rem] text-xs font-medium leading-tight text-[#111318]">
                        {product.name}
                      </span>
                      <div className="mt-auto flex items-baseline justify-between font-mono text-xs">
                        <span className="font-semibold text-[#111318]">
                          {pricing ? formatINR(pricing.amount) : "QUOTE"}
                        </span>
                        <span className="text-[10px] text-[#5A606B]">{qty} PCS</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Physical Packing Slip Summary */}
          <aside className="border border-[#111318] bg-white p-5 lg:sticky lg:top-32">
            <div className="flex items-baseline justify-between border-b border-[#111318] pb-2.5">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#111318]">
                Packing Slip
              </h2>
              <span className="font-mono text-[10px] font-medium uppercase text-[#5A606B]">
                {mission.code}
              </span>
            </div>

            {/* Sharp 3px Reward Progress Bar */}
            <div className="mt-4 border-b border-[#E3DFD7] pb-4">
              <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wide">
                <span className="text-[#111318]">
                  {summary.progress.nextTier
                    ? `Add ${formatINR(summary.progress.remaining)} for ${summary.progress.nextTier.label}`
                    : "All Bulk Perks Unlocked"}
                </span>
              </div>
              <div className="mt-2 h-[3px] w-full bg-[#E3DFD7]">
                <div
                  className="h-full bg-brand-primary transition-all duration-300"
                  style={{ width: `${summary.progress.percent}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] text-[#5A606B]">
                {REWARD_TIERS.map((tier) => (
                  <span
                    key={tier.id}
                    className={summary.total >= tier.threshold ? "font-semibold text-[#111318]" : ""}
                  >
                    {summary.total >= tier.threshold ? "✓ " : ""}
                    {tier.shortLabel}
                  </span>
                ))}
              </div>
            </div>

            <ul className="mt-3 max-h-60 divide-y divide-dashed divide-[#D4CFC5] overflow-y-auto font-mono text-xs">
              {summary.lines.length ? (
                summary.lines.map(({ product, qty, pricing }) => (
                  <li key={product.slug} className="flex items-center justify-between gap-2 py-2">
                    <span className="min-w-0 flex-1 truncate text-[#111318]">
                      {qty}× {product.name}
                    </span>
                    <span className="shrink-0 font-semibold text-[#111318]">
                      {pricing ? formatINR(pricing.amount) : "QUOTE"}
                    </span>
                  </li>
                ))
              ) : (
                <li className="py-6 text-center text-[#5A606B]">NO ITEMS EQUIPPED</li>
              )}
            </ul>

            <div className="mt-3 border-t border-[#111318] pt-3 font-mono">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold uppercase text-[#5A606B]">Total</span>
                <span className="text-2xl font-bold text-[#111318]">
                  {formatINR(summary.total)}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-brand-primary">
                SAVED VS MARKET: {formatINR(summary.savings)}
              </p>
            </div>

            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={handleAddKitToCart}
                className="inline-flex h-11 w-full items-center justify-center rounded-[4px] bg-brand-primary font-mono text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-primary-dark"
              >
                Add Print Box to Cart
              </button>
              <a
                href={whatsappUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center rounded-[4px] bg-[#0D7A3E] font-mono text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#096030]"
              >
                Send to WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
