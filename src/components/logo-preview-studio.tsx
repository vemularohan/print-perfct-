import { useRef, useState } from "react";
import { Check, RotateCcw, ShoppingBag, Sparkles, Upload } from "lucide-react";
import { toast } from "sonner";
import { formatINR, getCatalogProduct, getProductPrice } from "@/data/catalog";
import { LOGO_PRESETS, LOGO_SWATCHES, type LogoPresetId, type SwatchId } from "@/data/siteConfig";
import { addCartLines, getCartTotals, loadCart } from "@/lib/cart";
import { fireConfettiBurst, getHighestTierIndex } from "@/lib/celebrate";
import { cn } from "@/lib/utils";

const STUDIO_PRODUCTS = [
  { slug: "custom-tshirts", shortName: "Custom T-Shirt", kind: "tshirt" },
  { slug: "custom-polo-tshirts", shortName: "Polo T-Shirt", kind: "polo" },
  { slug: "ceramic-coffee-mugs", shortName: "Ceramic Mug", kind: "mug" },
  { slug: "custom-water-bottles", shortName: "Water Bottle", kind: "bottle" },
  { slug: "custom-branded-diaries", shortName: "Branded Diary", kind: "diary" },
] as const;

export type MockupKind = (typeof STUDIO_PRODUCTS)[number]["kind"] | "card";

export function PresetLogoSvg({
  presetId,
  className = "h-full w-full",
}: {
  presetId: LogoPresetId;
  className?: string;
}) {
  switch (presetId) {
    case "tech-startup":
      return (
        <svg viewBox="0 0 120 72" className={className} aria-label="Tech Startup logo preset">
          <rect x="6" y="6" width="108" height="60" rx="12" fill="#031A3E" />
          <path d="M26 24 L40 36 L26 48" fill="none" stroke="#F19E0D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 48 H58" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
          <text x="64" y="34" fill="#FFFFFF" fontSize="11.5" fontWeight="900" fontFamily="Outfit, sans-serif">
            BYTE
          </text>
          <text x="64" y="48" fill="#F19E0D" fontSize="11.5" fontWeight="900" fontFamily="Outfit, sans-serif">
            FLOW
          </text>
        </svg>
      );
    case "college-fest":
      return (
        <svg viewBox="0 0 120 72" className={className} aria-label="College Fest logo preset">
          <rect x="6" y="6" width="108" height="60" rx="30" fill="#A30307" stroke="#F19E0D" strokeWidth="3" />
          <text x="60" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="900" fontFamily="Outfit, sans-serif">
            TARANG
          </text>
          <rect x="34" y="41" width="52" height="14" rx="7" fill="#F19E0D" />
          <text x="60" y="51.5" textAnchor="middle" fill="#111827" fontSize="9.5" fontWeight="900" fontFamily="Outfit, sans-serif">
            FEST ’26
          </text>
        </svg>
      );
    case "cafe-studio":
      return (
        <svg viewBox="0 0 120 72" className={className} aria-label="Cafe and Studio logo preset">
          <circle cx="60" cy="36" r="31" fill="#FEF8EB" stroke="#031A3E" strokeWidth="3" />
          <path d="M46 27 C52 21 68 21 74 27" fill="none" stroke="#A30307" strokeWidth="2.5" strokeLinecap="round" />
          <text x="60" y="39" textAnchor="middle" fill="#031A3E" fontSize="10" fontWeight="900" fontFamily="Outfit, sans-serif">
            BEAN &amp; INK
          </text>
          <text x="60" y="50" textAnchor="middle" fill="#A30307" fontSize="7" fontWeight="700" fontFamily="DM Sans, sans-serif">
            EST. HYD
          </text>
        </svg>
      );
    case "sports-team":
      return (
        <svg viewBox="0 0 120 72" className={className} aria-label="Sports Team logo preset">
          <path d="M60 5 L100 18 V38 C100 54 81 63 60 68 C39 63 20 54 20 38 V18 Z" fill="#031A3E" stroke="#F19E0D" strokeWidth="3.5" />
          <polygon points="60,15 64,25 75,25 66,31 69,41 60,35 51,41 54,31 45,25 56,25" fill="#F19E0D" />
          <text x="60" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="900" fontFamily="Outfit, sans-serif">
            DECCAN XI
          </text>
        </svg>
      );
  }
}

export function MockupGraphic({
  kind,
  colorHex,
  uploadedUrl,
  presetId,
  className = "",
}: {
  kind: MockupKind;
  colorHex: string;
  uploadedUrl: string | null;
  presetId: LogoPresetId;
  className?: string;
}) {
  const isLight = colorHex.toUpperCase() === "#FFFFFF";
  const strokeColor = isLight ? "#CBD5E1" : "rgba(255,255,255,0.22)";
  const accentDetail = isLight ? "#031A3E" : "rgba(255,255,255,0.3)";

  const stamp = uploadedUrl ? (
    <img
      src={uploadedUrl}
      alt="Your uploaded logo preview"
      className="h-full w-full object-contain drop-shadow-sm"
    />
  ) : (
    <PresetLogoSvg presetId={presetId} />
  );

  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#F6F7F9]",
        className,
      )}
    >
      {/* Subtle studio floor shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[20%] bottom-3 h-3 rounded-full bg-black/10 blur-sm"
      />

      {kind === "tshirt" && (
        <div className="relative h-[86%] w-[86%]">
          <svg viewBox="0 0 200 180" className="h-full w-full drop-shadow-md">
            <path
              d="M62 18 L24 38 L10 82 L44 96 L52 68 L52 162 H148 V68 L156 96 L190 82 L176 38 L138 18 C128 34 114 40 100 40 C86 40 72 34 62 18 Z"
              style={{ fill: colorHex, transition: "fill 300ms ease" }}
              stroke={strokeColor}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M72 19 C81 30 90 34 100 34 C110 34 119 30 128 19"
              fill="none"
              stroke={accentDetail}
              strokeWidth="2"
            />
          </svg>
          <div className="pointer-events-none absolute left-1/2 top-[43%] h-[28%] w-[30%] -translate-x-1/2 -translate-y-1/2">
            {stamp}
          </div>
        </div>
      )}

      {kind === "polo" && (
        <div className="relative h-[86%] w-[86%]">
          <svg viewBox="0 0 200 180" className="h-full w-full drop-shadow-md">
            <path
              d="M62 20 L26 40 L14 82 L46 95 L54 68 L54 162 H146 V68 L154 95 L186 82 L174 40 L138 20 C128 30 114 34 100 34 C86 34 72 30 62 20 Z"
              style={{ fill: colorHex, transition: "fill 300ms ease" }}
              stroke={strokeColor}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Collar & placket */}
            <path d="M68 20 L100 46 L132 20" fill="none" stroke={accentDetail} strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="95" y="42" width="10" height="32" rx="2" fill="none" stroke={accentDetail} strokeWidth="1.75" />
            <circle cx="100" cy="52" r="2" fill={accentDetail} />
            <circle cx="100" cy="64" r="2" fill={accentDetail} />
          </svg>
          {/* Left-chest crest placement */}
          <div className="pointer-events-none absolute left-[62%] top-[44%] h-[16%] w-[19%] -translate-x-1/2 -translate-y-1/2">
            {stamp}
          </div>
        </div>
      )}

      {kind === "mug" && (
        <div className="relative h-[82%] w-[82%]">
          <svg viewBox="0 0 200 170" className="h-full w-full drop-shadow-md">
            <path
              d="M136 56 H156 C171 56 178 68 178 86 C178 104 171 116 156 116 H136"
              fill="none"
              style={{ stroke: colorHex, transition: "stroke 300ms ease" }}
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M136 56 H156 C171 56 178 68 178 86 C178 104 171 116 156 116 H136"
              fill="none"
              stroke={strokeColor}
              strokeWidth="2"
            />
            <rect
              x="44"
              y="34"
              width="94"
              height="108"
              rx="10"
              style={{ fill: colorHex, transition: "fill 300ms ease" }}
              stroke={strokeColor}
              strokeWidth="2.5"
            />
            <ellipse cx="91" cy="37" rx="46" ry="7" fill="#4B2E1E" stroke={strokeColor} strokeWidth="1.5" />
          </svg>
          <div className="pointer-events-none absolute left-[45.5%] top-[53%] h-[28%] w-[31%] -translate-x-1/2 -translate-y-1/2">
            {stamp}
          </div>
        </div>
      )}

      {kind === "bottle" && (
        <div className="relative h-[88%] w-[72%]">
          <svg viewBox="0 0 160 190" className="h-full w-full drop-shadow-md">
            <rect x="61" y="12" width="38" height="22" rx="5" fill="#1F2937" />
            <rect x="57" y="32" width="46" height="8" rx="3" fill="#9CA3AF" />
            <path
              d="M52 60 C52 46 62 40 80 40 C98 40 108 46 108 60 V168 C108 175 102 180 94 180 H66 C58 180 52 175 52 168 Z"
              style={{ fill: colorHex, transition: "fill 300ms ease" }}
              stroke={strokeColor}
              strokeWidth="2.5"
            />
            <rect x="60" y="54" width="6" height="114" rx="3" fill="rgba(255,255,255,0.18)" />
          </svg>
          <div className="pointer-events-none absolute left-1/2 top-[59%] h-[20%] w-[32%] -translate-x-1/2 -translate-y-1/2">
            {stamp}
          </div>
        </div>
      )}

      {kind === "diary" && (
        <div className="relative h-[84%] w-[80%]">
          <svg viewBox="0 0 180 170" className="h-full w-full drop-shadow-md">
            <rect x="44" y="16" width="98" height="138" rx="8" fill="#E5E7EB" />
            <rect
              x="38"
              y="14"
              width="98"
              height="138"
              rx="8"
              style={{ fill: colorHex, transition: "fill 300ms ease" }}
              stroke={strokeColor}
              strokeWidth="2.5"
            />
            <rect x="48" y="14" width="8" height="138" fill="rgba(0,0,0,0.12)" />
            <rect x="118" y="14" width="5" height="138" fill="#F19E0D" opacity="0.9" />
          </svg>
          <div className="pointer-events-none absolute left-[48%] top-[49%] h-[28%] w-[38%] -translate-x-1/2 -translate-y-1/2">
            {stamp}
          </div>
        </div>
      )}

      {kind === "card" && (
        <div className="relative h-[82%] w-[88%]">
          <svg viewBox="0 0 220 150" className="h-full w-full drop-shadow-md">
            <rect x="26" y="28" width="168" height="98" rx="8" fill="#031A3E" opacity="0.12" transform="rotate(-5 110 77)" />
            <rect
              x="24"
              y="26"
              width="172"
              height="98"
              rx="8"
              style={{ fill: colorHex, transition: "fill 300ms ease" }}
              stroke={strokeColor}
              strokeWidth="2.5"
            />
            <rect x="40" y="96" width="76" height="6" rx="3" fill={isLight ? "#031A3E" : "#FFFFFF"} opacity="0.7" />
            <rect x="40" y="107" width="52" height="4" rx="2" fill={isLight ? "#6B7280" : "#FFFFFF"} opacity="0.5" />
            <rect x="150" y="26" width="46" height="6" fill="#F19E0D" />
          </svg>
          <div className="pointer-events-none absolute left-[39%] top-[44%] h-[34%] w-[40%] -translate-x-1/2 -translate-y-1/2">
            {stamp}
          </div>
        </div>
      )}
    </div>
  );
}

export function LogoPreviewStudio() {
  const [presetId, setPresetId] = useState<LogoPresetId>("tech-startup");
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState<string>("");
  const [swatchId, setSwatchId] = useState<SwatchId>("navy");
  const [addedLook, setAddedLook] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const swatch = LOGO_SWATCHES.find((item) => item.id === swatchId) ?? LOGO_SWATCHES[2];
  const presetLabel = LOGO_PRESETS.find((p) => p.id === presetId)?.label ?? "Tech Startup";

  const studioItems = STUDIO_PRODUCTS.map((entry) => {
    const product = getCatalogProduct(entry.slug)!;
    return { ...entry, product };
  });

  const lookTotal = studioItems.reduce(
    (sum, item) => sum + (item.product.price?.amount ?? 0),
    0,
  );
  const lookMrp = studioItems.reduce(
    (sum, item) => sum + (item.product.price?.marketPrice ?? 0),
    0,
  );
  const lookSavings = lookMrp - lookTotal;

  const handleFile = (file?: File | null) => {
    if (!file) return;
    if (!/^image\/(png|jpeg|jpg|svg\+xml|webp)$/i.test(file.type)) {
      toast.error("Upload a PNG, SVG, JPG, or WebP logo file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedUrl(reader.result);
        setUploadedName(file.name);
        toast.success(`Stamped "${file.name}" across 5 products!`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSingle = (slug: string, name: string) => {
    const product = getCatalogProduct(slug);
    if (!product) return;
    const prevSubtotal = getCartTotals(loadCart()).subtotal;
    const prevTier = getHighestTierIndex(prevSubtotal);

    const next = addCartLines([
      {
        slug: product.slug,
        qty: product.minQty,
        materialType: product.options.materialTypes[0] ?? "",
        printMethod: product.options.printMethods[0] ?? "",
        artworkName: uploadedName || undefined,
        customisation: `Color: ${swatch.label} • Logo: ${uploadedName || presetLabel}`,
      },
    ]);

    const nextSubtotal = getCartTotals(next).subtotal;
    const nextTier = getHighestTierIndex(nextSubtotal);
    if (nextTier > prevTier) {
      fireConfettiBurst();
      toast.success(`Reward unlocked! Added ${name} in ${swatch.label}.`);
    } else {
      toast.success(`Added ${name} (${swatch.label}) to cart`);
    }
  };

  const handleAddFullLook = () => {
    const prevSubtotal = getCartTotals(loadCart()).subtotal;
    const prevTier = getHighestTierIndex(prevSubtotal);

    const lines = studioItems.map(({ product }) => ({
      slug: product.slug,
      qty: product.minQty,
      materialType: product.options.materialTypes[0] ?? "",
      printMethod: product.options.printMethods[0] ?? "",
      artworkName: uploadedName || undefined,
      customisation: `Color: ${swatch.label} • Logo: ${uploadedName || presetLabel}`,
    }));

    const next = addCartLines(lines);
    const nextSubtotal = getCartTotals(next).subtotal;
    const nextTier = getHighestTierIndex(nextSubtotal);

    fireConfettiBurst();
    setAddedLook(true);
    window.setTimeout(() => setAddedLook(false), 1800);

    toast.success(
      nextTier > prevTier
        ? `5-piece brand look added + Free Design Check unlocked!`
        : `5-piece brand look (${formatINR(lookTotal)}) added to cart!`,
    );
  };

  return (
    <section
      id="logo-studio"
      className="scroll-mt-40 border-y border-brand-border bg-brand-tint py-8 sm:py-11"
      aria-labelledby="logo-studio-heading"
    >
      <div className="container-page">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-brand-accent-foreground shadow-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Interactive Studio
            </span>
            <h2
              id="logo-studio-heading"
              className="mt-2 font-heading text-2xl font-black tracking-tight text-brand-text sm:text-3xl"
            >
              See Your Logo Live — In 1 Click
            </h2>
            <p className="mt-1 text-xs font-medium text-brand-muted sm:text-sm">
              Upload your logo or tap a preset. Watch 5 products update instantly.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAddFullLook}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-primary px-5 text-xs font-extrabold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-primary-dark sm:text-sm"
          >
            {addedLook ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Added Full Look!
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Add This Look to Cart • {formatINR(lookTotal)}
              </>
            )}
          </button>
        </div>

        {/* Control Bar: Presets + Upload + Color Swatches */}
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-brand-border bg-white p-3.5 shadow-card lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.svg,.jpg,.jpeg,.webp"
              className="hidden"
              onChange={(event) => handleFile(event.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-secondary px-3.5 text-xs font-extrabold text-white transition-colors hover:bg-brand-secondary/90"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              {uploadedName ? "Replace Logo" : "Upload Logo"}
            </button>

            {uploadedUrl ? (
              <button
                type="button"
                onClick={() => {
                  setUploadedUrl(null);
                  setUploadedName("");
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-brand-border px-2.5 text-xs font-bold text-brand-muted hover:bg-brand-tint hover:text-brand-primary"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            ) : null}

            <span className="hidden h-5 w-px bg-brand-border sm:inline-block" aria-hidden="true" />

            {LOGO_PRESETS.map((preset) => {
              const active = !uploadedUrl && presetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setUploadedUrl(null);
                    setUploadedName("");
                    setPresetId(preset.id);
                  }}
                  className={cn(
                    "inline-flex h-9 items-center rounded-full border px-3 text-xs font-bold transition-all",
                    active
                      ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                      : "border-brand-border bg-white text-brand-text hover:border-brand-primary hover:bg-brand-tint hover:text-brand-primary",
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-muted">
              Color:
            </span>
            {LOGO_SWATCHES.map((item) => {
              const active = swatchId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Set product color to ${item.label}`}
                  aria-pressed={active}
                  title={item.label}
                  onClick={() => setSwatchId(item.id)}
                  style={{ backgroundColor: item.hex, borderColor: item.border }}
                  className={cn(
                    "h-7 w-7 rounded-full border-2 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
                    active ? "scale-110 ring-2 ring-brand-primary ring-offset-2" : "",
                  )}
                />
              );
            })}
            <span className="ml-1 text-xs font-bold text-brand-text">{swatch.label}</span>
          </div>
        </div>

        {/* 5 Live Product Preview Cards */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {studioItems.map(({ slug, shortName, kind, product }) => {
            const pricing = product.price
              ? getProductPrice(product, product.price.quantity)
              : null;
            return (
              <div
                key={slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-brand-border bg-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:shadow-lg"
              >
                <div className="relative">
                  <MockupGraphic
                    kind={kind}
                    colorHex={swatch.hex}
                    uploadedUrl={uploadedUrl}
                    presetId={presetId}
                  />
                  {pricing ? (
                    <span className="absolute left-2 top-2 rounded-full bg-brand-accent px-2 py-0.5 text-[10px] font-extrabold text-brand-accent-foreground shadow-sm">
                      -{pricing.discountPercent}%
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-2.5 sm:p-3">
                  <a
                    href={`/products/${slug}`}
                    className="truncate text-xs font-bold text-brand-text hover:text-brand-primary sm:text-sm"
                  >
                    {shortName}
                  </a>
                  <div className="flex items-baseline gap-1.5 text-xs">
                    <span className="font-extrabold text-brand-primary">
                      {product.price ? formatINR(product.price.amount) : "Quote"}
                    </span>
                    {product.price ? (
                      <del className="text-[11px] text-brand-muted">
                        {formatINR(product.price.marketPrice)}
                      </del>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddSingle(slug, shortName)}
                    className="mt-auto inline-flex h-8 w-full items-center justify-center rounded-lg border border-brand-border bg-white text-[11px] font-bold text-brand-text transition-colors hover:border-brand-primary hover:bg-brand-tint hover:text-brand-primary"
                  >
                    + Add {shortName.split(" ")[0]}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-brand-muted">
          <span>
            Full 5-piece look: <strong className="text-brand-text">{formatINR(lookTotal)}</strong>{" "}
            <del>{formatINR(lookMrp)}</del>{" "}
            <strong className="text-[#0D7A3E]">• Save {formatINR(lookSavings)}</strong>
          </span>
          <span className="font-semibold text-brand-secondary">
            Unlocks Free Design Check (₹1,500+ tier) automatically!
          </span>
        </div>
      </div>
    </section>
  );
}
