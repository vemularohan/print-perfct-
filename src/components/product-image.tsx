import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Coffee,
  CreditCard,
  Gift,
  Image as ImageIcon,
  Megaphone,
  Package,
  Shirt,
  Stamp,
  Tags,
} from "lucide-react";
import { getCategoryImage, getProductImage } from "@/data/productImages";
import { getResponsiveImageProps } from "@/lib/images";

const CATEGORY_ICONS = {
  "visiting-cards": CreditCard,
  "stationery-diaries": BookOpen,
  "clothing-caps-bags": Shirt,
  drinkware: Coffee,
  "corporate-gifts-pens": Gift,
  "signs-banners-marketing": Megaphone,
  "labels-stickers": Tags,
  "stamps-ink": Stamp,
} as const;

type ProductImageProps = {
  slug: string;
  name: string;
  className?: string;
  imageClassName?: string;
  aspectClassName?: string;
  loading?: "eager" | "lazy";
  sizes?: string;
};

export function ProductImage({
  slug,
  name,
  className = "",
  imageClassName = "",
  aspectClassName = "aspect-[4/3]",
  loading = "lazy",
  sizes = "(max-width: 640px) 76vw, (max-width: 1024px) 248px, 264px",
}: ProductImageProps) {
  const image = getProductImage(slug) ?? getCategoryImage(slug);
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(!image?.url);
  const Icon = image
    ? CATEGORY_ICONS[image.categorySlug as keyof typeof CATEGORY_ICONS] ?? ImageIcon
    : Package;
  const responsiveProps = image ? getResponsiveImageProps(image.url) : { src: "" };

  useEffect(() => {
    if (!image?.url) {
      setLoaded(false);
      setFailed(true);
      return;
    }
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
      setFailed(false);
    } else {
      setLoaded(false);
      setFailed(false);
    }
  }, [image?.url]);

  return (
    <div
      className={`relative ${aspectClassName} w-full overflow-hidden bg-[#F7F7F7] ${className}`}
    >
      {!loaded && !failed ? (
        <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-gray-200" />
      ) : null}
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-brand-tint px-4 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary/10 ring-1 ring-brand-primary/20">
            <Icon className="h-6 w-6 text-brand-primary" aria-hidden="true" />
          </span>
          <span className="line-clamp-2 text-xs font-bold leading-snug text-brand-text sm:text-sm">
            {name}
          </span>
        </div>
      ) : (
        <img
          ref={imgRef}
          {...responsiveProps}
          alt={image?.alt ?? name}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          loading={loading}
          decoding="async"
          sizes={sizes}
          className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"} ${image?.fit === "contain" ? "object-contain p-3" : "object-cover"} ${imageClassName}`}
        />
      )}
    </div>
  );
}
