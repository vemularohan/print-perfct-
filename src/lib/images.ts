const PUBLIC_IMAGE_PATTERN = /^\/images\/(.+)\.(?:png|jpe?g|webp)$/i;
const SOURCE_WIDTHS: Record<string, number> = {
  "bottle-labels": 1024,
  "bulk-t-shirt-printing": 1024,
  "classic-custom-hoodie-beige": 1024,
  "classic-custom-hoodie-navy": 1024,
  "cricket-jersey": 1024,
  "cycling-jersey": 1024,
  "event-tshirt-project": 506,
  "football-jersey": 1024,
  letterheads: 1055,
  "olive-tshirt": 1024,
  posters: 1086,
  "printed-round-neck-tshirts": 1024,
  "roll-up-banners": 1024,
  "sheet-labels": 1127,
  "sports-jerseys": 1024,
  "tote-bags": 1122,
  "water-bottles": 1145,
  "welcome-kit": 1024,
};

export function getResponsiveImageProps(source: string) {
  const match = PUBLIC_IMAGE_PATTERN.exec(source);

  if (!match) {
    return { src: source };
  }

  const base = match[1];
  const largeWidth = Math.min(SOURCE_WIDTHS[base] ?? 1200, 1200);
  const largeSource = `/images/optimized/${base}-${largeWidth}.jpg`;

  return {
    src: largeSource,
    srcSet: `/images/optimized/${base}-480.jpg 480w, ${largeSource} ${largeWidth}w`,
  };
}
