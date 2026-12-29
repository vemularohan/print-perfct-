import { useRef, useState } from "react";
import { Check, RotateCcw, Upload } from "lucide-react";
import { toast } from "sonner";
import { formatINR, getCatalogProduct, getProductPrice } from "@/data/catalog";
import {
  LOGO_PRESETS,
  LOGO_SWATCHES,
  type LogoPresetId,
  type SwatchId,
} from "@/data/siteConfig";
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

const FINISHES = [
  { id: "standard", label: "Standard", spec: "DIGITAL CMYK" },
  { id: "matte", label: "Matte", spec: "SOFT-TOUCH MATTE" },
  { id: "foil", label: "Foil", spec: "METALLIC FOIL" },
  { id: "embroidery", label: "Embroidery", spec: "STITCHED THREAD" },
] as const;

type FinishId = (typeof FINISHES)[number]["id"];
export type MockupKind = (typeof STUDIO_PRODUCTS)[number]["kind"] | "card";

function CropMarks() {
  return (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-[#111318]/45" />
      <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r border-t border-[#111318]/45" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-[#111318]/45" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-[#111318]/45" />
    </>
  );
}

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
          <rect x="6" y="6" width="108" height="60" rx="4" fill="#031A3E" />
          <path d="M26 24 L40 36 L26 48" fill="none" stroke="#F19E0D" strokeWidth="5" strokeLinecap="square" />
          <path d="M44 48 H58" stroke="#FFFFFF" strokeWidth="4.5" />
          <text x="64" y="34" fill="#FFFFFF" fontSize="11.5" fontWeight="800" fontFamily="Bricolage Grotesque, sans-serif">
            BYTE
          </text>
          <text x="64" y="48" fill="#F19E0D" fontSize="11.5" fontWeight="800" fontFamily="Bricolage Grotesque, sans-serif">
            FLOW
          </text>
        </svg>
      );
    case "college-fest":
      return (
        <svg viewBox="0 0 120 72" className={className} aria-label="College Fest logo preset">
          <rect x="6" y="6" width="108" height="60" rx="2" fill="#A30307" stroke="#F19E0D" strokeWidth="3" />
          <text x="60" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800" fontFamily="Bricolage Grotesque, sans-serif">
            TARANG
          </text>
          <rect x="34" y="41" width="52" height="14" rx="1" fill="#F19E0D" />
          <text x="60" y="51.5" textAnchor="middle" fill="#111318" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            FEST 26
          </text>
        </svg>
      );
    case "cafe-studio":
      return (
        <svg viewBox="0 0 120 72" className={className} aria-label="Cafe and Studio logo preset">
          <circle cx="60" cy="36" r="30" fill="#F9F7F3" stroke="#031A3E" strokeWidth="3" />
          <text x="60" y="35" textAnchor="middle" fill="#031A3E" fontSize="10" fontWeight="800" fontFamily="Bricolage Grotesque, sans-serif">
            BEAN &amp; INK
          </text>
          <text x="60" y="48" textAnchor="middle" fill="#A30307" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            EST. HYD
          </text>
        </svg>
      );
    case "sports-team":
      return (
        <svg viewBox="0 0 120 72" className={className} aria-label="Sports Team logo preset">
          <path d="M60 6 L98 18 V38 C98 54 80 62 60 67 C40 62 22 54 22 38 V18 Z" fill="#031A3E" stroke="#F19E0D" strokeWidth="3" />
          <polygon points="60,15 64,25 75,25 66,31 69,41 60,35 51,41 54,31 45,25 56,25" fill="#F19E0D" />
          <text x="60" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace">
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
  finish = "standard",
  className = "",
}: {
  kind: MockupKind;
  colorHex: string;
  uploadedUrl: string | null;
  presetId: LogoPresetId;
  finish?: FinishId;
  className?: string;
}) {
  const isLight = colorHex.toUpperCase() === "#FFFFFF";
  const strokeColor = isLight ? "#CFC9BC" : "rgba(255,255,255,0.22)";
  const accentDetail = isLight ? "#031A3E" : "rgba(255,255,255,0.3)";

  const stampFilter =
    finish === "foil"
      ? "drop-shadow(0 0 6px rgba(241,158,13,0.65)) saturate(1.15)"
      : finish === "matte"
        ? "contrast(0.92) saturate(0.88)"
        : finish === "embroidery"
          ? "drop-shadow(0 1px 1px rgba(0,0,0,0.45))"
          : undefined;

  const stamp = uploadedUrl ? (
    <img
      src={uploadedUrl}
      alt="Your uploaded logo preview"
      style={{ filter: stampFilter }}
      className="h-full w-full object-contain"
    />
  ) : (
    <div style={{ filter: stampFilter }} className="h-full w-full">
      <PresetLogoSvg presetId={presetId} />
    </div>
  );

  return (
    <div
      className={cn(
        "relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-white",
        className,
      )}
    >
      {kind === "tshirt" && (
        <div className="relative h-[86%] w-[86%]">
          <svg viewBox="0 0 200 180" className="h-full w-full">
            <path
              d="M62 18 L24 38 L10 82 L44 96 L52 68 L52 162 H148 V68 L156 96 L190 82 L176 38 L138 18 C128 34 114 40 100 40 C86 40 72 34 62 18 Z"
              style={{ fill: colorHex, transition: "fill 220ms ease" }}
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M72 19 C81 30 90 34 100 34 C110 34 119 30 128 19" fill="none" stroke={accentDetail} strokeWidth="1.75" />
          </svg>
          <div className="pointer-events-none absolute left-1/2 top-[44%] h-[28%] w-[30%] -translate-x-1/2 -translate-y-1/2">
            {stamp}
          </div>
        </div>
      )}

      {kind === "polo" && (
        <div className="relative h-[86%] w-[86%]">
          <svg viewBox="0 0 200 180" className="h-full w-full">
            <path
              d="M62 20 L26 40 L14 82 L46 95 L54 68 L54 162 H146 V68 L154 95 L186 82 L174 40 L138 20 C128 30 114 34 100 34 C86 34 72 30 62 20 Z"
              style={{ fill: colorHex, transition: "fill 220ms ease" }}
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M68 20 L100 46 L132 20" fill="none" stroke={accentDetail} strokeWidth="2" strokeLinejoin="round" />
            <rect x="95" y="42" width="10" height="32" rx="1" fill="none" stroke={accentDetail} strokeWidth="1.5" />
          </svg>
          <div className="pointer-events-none absolute left-[62%] top-[44%] h-[16%] w-[19%] -translate-x-1/2 -translate-y-1/2">
            {stamp}
          </div>
        </div>
      )}

      {kind === "mug" && (
        <div className="relative h-[82%] w-[82%]">
          <svg viewBox="0 0 200 170" className="h-full w-full">
            <path
              d="M136 56 H156 C171 56 178 68 178 86 C178 104 171 116 156 116 H136"
              fill="none"
              style={{ stroke: colorHex, transition: "stroke 220ms ease" }}
              strokeWidth="16"
              strokeLinecap="square"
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
              rx="6"
              style={{ fill: colorHex, transition: "fill 220ms ease" }}
              stroke={strokeColor}
              strokeWidth="2"
            />
            <ellipse cx="91" cy="37" rx="46" ry="6" fill="#3F271A" stroke={strokeColor} strokeWidth="1.25" />
          </svg>
          <div className="pointer-events-none absolute left-[45.5%] top-[53%] h-[28%] w-[31%] -translate-x-1/2 -translate-y-1/2">
            {stamp}
          </div>
        </div>
      )}

      {kind === "bottle" && (
        <div className="relative h-[88%] w-[72%]">
          <svg viewBox="0 0 160 190" className="h-full w-full">
            <rect x="61" y="12" width="38" height="22" rx="3" fill="#1F2937" />
            <rect x="57" y="32" width="46" height="8" rx="2" fill="#9CA3AF" />
            <path
              d="M52 60 C52 46 62 40 80 40 C98 40 108 46 108 60 V168 C108 175 102 180 94 180 H66 C58 180 52 175 52 168 Z"
              style={{ fill: colorHex, transition: "fill 220ms ease" }}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </svg>
          <div className="pointer-events-none absolute left-1/2 top-[59%] h-[20%] w-[32%] -translate-x-1/2 -translate-y-1/2">
            {stamp}
          </div>
        </div>
      )}

      {kind === "diary" && (
        <div className="relative h-[84%] w-[80%]">
          <svg viewBox="0 0 180 170" className="h-full w-full">
            <rect x="44" y="16" width="98" height="138" rx="3" fill="#E5E2DC" />
            <rect
              x="38"
              y="14"
              width="98"
              height="138"
              rx="3"
              style={{ fill: colorHex, transition: "fill 220ms ease" }}
              stroke={strokeColor}
              strokeWidth="2"
            />
            <rect x="48" y="14" width="7" height="138" fill="rgba(0,0,0,0.12)" />
            <rect x="118" y="14" width="5" height="138" fill="#F19E0D" />
          </svg>
          <div className="pointer-events-none absolute left-[48%] top-[49%] h-[28%] w-[38%] -translate-x-1/2 -translate-y-1/2">
            {stamp}
          </div>
        </div>
      )}

      {kind === "card" && (
        <div className="relative h-[82%] w-[88%]">
          <svg viewBox="0 0 220 150" className="h-full w-full">
            <rect x="26" y="28" width="168" height="98" rx="2" fill="#031A3E" opacity="0.1" transform="rotate(-4 110 77)" />
            <rect
              x="24"
              y="26"
              width="172"
              height="98"
              rx="2"
              style={{ fill: colorHex, transition: "fill 220ms ease" }}
              stroke={strokeColor}
              strokeWidth="2"
            />
            <rect x="40" y="96" width="76" height="5" fill={isLight ? "#031A3E" : "#FFFFFF"} opacity="0.7" />
            <rect x="40" y="106" width="52" height="3.5" fill={isLight ? "#5A606B" : "#FFFFFF"} opacity="0.5" />
            <rect x="150" y="26" width="46" height="5" fill="#F19E0D" />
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
  const [finishId, setFinishId] = useState<FinishId>("standard");
  const [addedLook, setAddedLook] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const swatch = LOGO_SWATCHES.find((item) => item.id === swatchId) ?? LOGO_SWATCHES[2];
  const finish = FINISHES.find((item) => item.id === finishId) ?? FINISHES[0];
  const presetLabel = LOGO_PRESETS.find((p) => p.id === presetId)?.label ?? "Tech Startup";

  const studioItems = STUDIO_PRODUCTS.map((entry) => ({
    ...entry,
    product: getCatalogProduct(entry.slug)!,
  }));

  const lookTotal = studioItems.reduce(
    (sum, item) => sum + (item.product.price?.amount ?? 0),
    0,
  );
  const lookMrp = studioItems.reduce(
    (sum, item) => sum + (item.product.price?.marketPrice ?? 0),
    0,
  );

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
        toast.success(`Proof updated with ${file.name}`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddSingle = (slug: string, name: string) => {
    const product = getCatalogProduct(slug);
    if (!product) return;
    const prevTier = getHighestTierIndex(getCartTotals(loadCart()).subtotal);
    const next = addCartLines([
      {
        slug: product.slug,
        qty: product.minQty,
        materialType: product.options.materialTypes[0] ?? "",
        printMethod: product.options.printMethods[0] ?? "",
        artworkName: uploadedName || undefined,
        customisation: `Color: ${swatch.label} | Finish: ${finish.label} | Logo: ${uploadedName || presetLabel}`,
      },
    ]);
    if (getHighestTierIndex(getCartTotals(next).subtotal) > prevTier) {
      fireConfettiBurst();
      toast.success(`Reward tier unlocked. Added ${name}.`);
    } else {
      toast.success(`Added ${name} (${swatch.label}, ${finish.label})`);
    }
  };

  const handleAddFullLook = () => {
    const prevTier = getHighestTierIndex(getCartTotals(loadCart()).subtotal);
    const next = addCartLines(
      studioItems.map(({ product }) => ({
        slug: product.slug,
        qty: product.minQty,
        materialType: product.options.materialTypes[0] ?? "",
        printMethod: product.options.printMethods[0] ?? "",
        artworkName: uploadedName || undefined,
        customisation: `Color: ${swatch.label} | Finish: ${finish.label} | Logo: ${uploadedName || presetLabel}`,
      })),
    );
    if (getHighestTierIndex(getCartTotals(next).subtotal) > prevTier) {
      fireConfettiBurst();
    }
    setAddedLook(true);
    window.setTimeout(() => setAddedLook(false), 1600);
    toast.success(`5-piece proof set (${formatINR(lookTotal)}) added to cart.`);
  };

  return (
    <section
      id="proof-sheet"
      className="drafting-grid scroll-mt-32 border-b border-[#E3DFD7] py-10 sm:py-12"
      aria-labelledby="proof-sheet-heading"
    >
      <div className="container-page">
        <div className="flex flex-col gap-3 border-b border-[#111318]/20 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-primary">
              LIVE PROOF SHEET • UPLOAD LOGO OR TAP A PRESET
            </p>
            <h2
              id="proof-sheet-heading"
              className="mt-1 font-heading text-2xl font-bold tracking-[-0.025em] text-[#111318] sm:text-3xl"
            >
              Print Proof Lab
            </h2>
          </div>

          <button
            type="button"
            onClick={handleAddFullLook}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-[4px] bg-brand-primary px-5 font-mono text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-brand-primary-dark"
          >
            {addedLook ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Added 5-Piece Set
              </>
            ) : (
              <>Add Proof Set · {formatINR(lookTotal)}</>
            )}
          </button>
        </div>

        {/* Drafting Table Toolbar */}
        <div className="mt-4 flex flex-col gap-3 border border-[#E3DFD7] bg-white p-3 lg:flex-row lg:items-center lg:justify-between">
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
              className="inline-flex h-9 items-center gap-1.5 rounded-[3px] bg-[#111318] px-3.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-white hover:bg-brand-secondary"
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
                className="inline-flex h-9 items-center gap-1 rounded-[3px] border border-[#D4CFC5] px-2.5 font-mono text-[11px] font-medium uppercase text-[#5A606B] hover:border-[#111318] hover:text-[#111318]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            ) : null}
            <span className="hidden h-5 w-px bg-[#E3DFD7] sm:inline-block" aria-hidden="true" />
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
                    "h-9 rounded-[3px] border px-3 text-xs font-medium transition-colors",
                    active
                      ? "border-brand-primary bg-brand-primary text-white"
                      : "border-[#E3DFD7] bg-[#F9F7F3] text-[#111318] hover:border-[#111318]",
                  )}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#5A606B]">
                Stock
              </span>
              {LOGO_SWATCHES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Set color to ${item.label}`}
                  aria-pressed={swatchId === item.id}
                  title={item.label}
                  onClick={() => setSwatchId(item.id)}
                  style={{ backgroundColor: item.hex, borderColor: item.border }}
                  className={cn(
                    "h-6 w-6 rounded-[2px] border transition-transform hover:scale-105",
                    swatchId === item.id ? "ring-2 ring-[#111318] ring-offset-1" : "",
                  )}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1">
              <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#5A606B]">
                Finish
              </span>
              {FINISHES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFinishId(item.id)}
                  className={cn(
                    "h-7 rounded-[2px] border px-2 font-mono text-[10px] font-semibold uppercase tracking-wide transition-colors",
                    finishId === item.id
                      ? "border-[#111318] bg-[#111318] text-white"
                      : "border-[#E3DFD7] bg-white text-[#5A606B] hover:border-[#111318] hover:text-[#111318]",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Crop-Marked Proof Preview Frame */}
        <div className="relative mt-4 p-2.5 sm:p-4">
          <CropMarks />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {studioItems.map(({ slug, shortName, kind, product }) => {
              const pricing = product.price
                ? getProductPrice(product, product.price.quantity)
                : null;
              return (
                <div
                  key={slug}
                  className="flex flex-col border border-[#E5E2DC] bg-white rounded-[4px] overflow-hidden"
                >
                  <div className="relative border-b border-[#E5E2DC]">
                    <MockupGraphic
                      kind={kind}
                      colorHex={swatch.hex}
                      uploadedUrl={uploadedUrl}
                      presetId={presetId}
                      finish={finishId}
                    />
                    <span className="absolute left-2 top-2 rounded-[2px] bg-[#111318]/90 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-white">
                      {finish.spec}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-1.5 p-3">
                    <a
                      href={`/products/${slug}`}
                      className="truncate text-xs font-medium text-[#111318] hover:text-brand-primary sm:text-sm"
                    >
                      {shortName}
                    </a>
                    <div className="flex items-baseline gap-1.5 font-mono text-xs">
                      <span className="font-semibold text-[#111318]">
                        {product.price ? formatINR(product.price.amount) : "QUOTE"}
                      </span>
                      {product.price ? (
                        <del className="text-[10px] text-[#5A606B]">
                          {formatINR(product.price.marketPrice)}
                        </del>
                      ) : null}
                      {pricing ? (
                        <span className="ml-auto text-[10px] font-semibold text-brand-primary">
                          -{pricing.discountPercent}%
                        </span>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddSingle(slug, shortName)}
                      className="mt-auto inline-flex h-8 w-full items-center justify-center rounded-[3px] border border-[#111318] bg-white font-mono text-[11px] font-semibold uppercase tracking-wide text-[#111318] transition-colors hover:bg-[#111318] hover:text-white"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wide text-[#5A606B]">
          <span>
            5-PIECE SET: <strong className="text-[#111318]">{formatINR(lookTotal)}</strong>{" "}
            <del>{formatINR(lookMrp)}</del> · SAVE {formatINR(lookMrp - lookTotal)}
          </span>
          <span>SPEC: {swatch.label} / {finish.label}</span>
        </div>
      </div>
    </section>
  );
}
