import photo1 from "@/assets/photo-1.jpg";
import photo3 from "@/assets/photo-3.jpg";
import photo8 from "@/assets/photo-8.jpg";
import photo9 from "@/assets/photo-9.jpg";
import photo11 from "@/assets/photo-11.jpg";
import photo13 from "@/assets/photo-13.jpg";
import photo15 from "@/assets/photo-15.jpg";

export type ProductImageFit = "cover" | "contain";

export type ProductImageSource = {
  url: string;
  alt: string;
  fit: ProductImageFit;
  categorySlug: string;
};

const source = (
  url: string,
  alt: string,
  categorySlug: string,
  fit: ProductImageFit = "cover",
): ProductImageSource => ({ url, alt, fit, categorySlug });

export const productImages = {
  "standard-visiting-cards": source("/images/standard-visiting-cards.png", "Standard printed business cards", "visiting-cards", "contain"),
  "rounded-corner-visiting-cards": source("/images/rounded-corner-visiting-cards.png", "Business cards with rounded corners", "visiting-cards", "contain"),
  "spot-uv-visiting-cards": source("/images/spot-uv-visiting-cards.png", "Spot UV business cards", "visiting-cards", "contain"),
  "classic-visiting-cards": source("/images/classic-visiting-cards.png", "Classic printed business cards", "visiting-cards", "contain"),
  "square-visiting-cards": source("/images/square-visiting-cards.png", "Square business cards", "visiting-cards", "contain"),
  "premium-matte-visiting-cards": source("/images/matte-visiting-cards.png", "Premium matte business cards", "visiting-cards", "contain"),
  "premium-glossy-visiting-cards": source("/images/glossy-visiting-cards.png", "Premium glossy business cards", "visiting-cards", "contain"),
  "nfc-smart-visiting-cards": source("/images/nfc-visiting-cards.png", "NFC smart business card", "visiting-cards", "contain"),
  "qr-code-visiting-cards": source("/images/qr-code-visiting-cards.png", "QR code business cards", "visiting-cards", "contain"),
  "bulk-visiting-cards": source("/images/bulk-visiting-cards.png", "Bulk printed business cards", "visiting-cards", "contain"),
  "premium-plus-visiting-cards": source("/images/premium-plus-visiting-cards.png", "Premium plus business cards", "visiting-cards", "contain"),
  letterheads: source("/images/letterheads.png", "Custom printed company letterheads", "stationery-diaries", "contain"),
  envelopes: source("/images/envelopes.png", "Branded business envelopes", "stationery-diaries", "contain"),
  "personalised-notebooks": source("/images/notebooks.png", "Personalised notebooks", "stationery-diaries"),
  "custom-branded-diaries": source("/images/diaries.png", "Custom branded diaries", "stationery-diaries"),
  "personalised-notepads": source("/images/notepads.png", "Personalised notepads", "stationery-diaries"),
  "corporate-presentation-folders": source("/images/folders.png", "Corporate presentation folders", "stationery-diaries"),
  "pvc-id-cards-lanyards": source(photo9, "Custom ID cards and lanyards", "stationery-diaries"),
  "custom-tshirts": source("/images/custom-tshirts.png", "Custom printed T-shirts", "clothing-caps-bags"),
  "custom-polo-tshirts": source("/images/polo-tshirts.png", "Custom branded polo T-shirts", "clothing-caps-bags"),
  "custom-embroidered-dress-shirts": source("/images/dress-shirts.png", "Embroidered corporate dress shirts", "clothing-caps-bags"),
  "custom-caps": source("/images/custom-caps.png", "Custom branded caps", "clothing-caps-bags"),
  "custom-tote-bags": source("/images/tote-bags.png", "Custom printed tote bags", "clothing-caps-bags"),
  "branded-laptop-backpacks": source("/images/backpacks.png", "Branded laptop backpacks", "clothing-caps-bags"),
  "sublimation-sports-jerseys": source("/images/sports-jerseys.png", "Custom sublimation sports jerseys", "clothing-caps-bags"),
  "hoodies-sweatshirts": source("/images/classic-custom-hoodie-navy.png", "Custom printed hoodie", "clothing-caps-bags"),
  "chef-coats-aprons": source(photo8, "Embroidery work on apparel for custom uniforms", "clothing-caps-bags"),
  "eco-friendly-printed-paper-bags": source(photo11, "Custom printed paper bags", "clothing-caps-bags"),
  "ceramic-coffee-mugs": source("/images/ceramic-mugs.png", "Custom ceramic coffee mug", "drinkware"),
  "personalised-photo-mugs": source("/images/photo-mugs.png", "Personalised photo mug", "drinkware"),
  "custom-water-bottles": source("/images/water-bottles.png", "Custom branded water bottles", "drinkware"),
  "insulated-travel-mugs": source("/images/travel-mugs.png", "Insulated travel mug", "drinkware"),
  "custom-stainless-tumblers": source("/images/tumblers.png", "Custom stainless steel tumblers", "drinkware"),
  "custom-ball-pens": source("/images/ball-pens.png", "Custom branded ball pens", "corporate-gifts-pens"),
  "metal-pens": source("/images/metal-pens.png", "Engraved metal pens", "corporate-gifts-pens"),
  "custom-branded-highlighters": source("/images/highlighters.png", "Custom branded highlighters", "corporate-gifts-pens"),
  "premium-pen-gift-sets": source("/images/pen-sets.png", "Premium pen gift set", "corporate-gifts-pens"),
  "single-fold-umbrellas": source("/images/umbrellas.png", "Custom branded foldable umbrella", "corporate-gifts-pens"),
  "photo-albums": source("/images/photo-albums.png", "Personalised photo album", "corporate-gifts-pens"),
  "custom-canvas-prints": source("/images/canvas-prints.png", "Custom printed canvas artwork", "corporate-gifts-pens"),
  "personalised-calendars": source("/images/calendars.png", "Personalised printed calendar", "corporate-gifts-pens"),
  "custom-photo-cushions": source("/images/cushions.png", "Custom photo cushion", "corporate-gifts-pens"),
  "corporate-onboarding-gift-combos": source("/images/welcome-kit.png", "Corporate onboarding gift kit", "corporate-gifts-pens"),
  "custom-keychains": source(photo3, "Branded keychains and notebooks from a corporate merchandise order", "corporate-gifts-pens"),
  "printed-embossed-badges": source(photo15, "Embroidered brand logo on a custom uniform", "corporate-gifts-pens"),
  "photo-frames": source(photo13, "Custom photo-printed gift packaging", "corporate-gifts-pens"),
  "wood-carving-laser-engraving": source(photo1, "Branded drinkware produced for corporate merchandise", "corporate-gifts-pens"),
  "custom-posters": source("/images/posters.png", "Custom printed posters", "signs-banners-marketing"),
  flyers: source("/images/flyers.png", "Custom printed promotional flyers", "signs-banners-marketing"),
  "vinyl-banners": source("/images/banners.png", "Printed vinyl banner", "signs-banners-marketing"),
  "custom-window-decals": source("/images/window-decals.png", "Custom window decals", "signs-banners-marketing"),
  "custom-yard-signs": source("/images/yard-signs.png", "Custom printed yard signs", "signs-banners-marketing"),
  "retractable-roll-up-banners": source("/images/roll-up-banners.png", "Retractable roll-up banner", "signs-banners-marketing"),
  "die-cut-stickers": source("/images/bumper-stickers-new.png", "Custom die-cut stickers", "labels-stickers"),
  "custom-sheet-labels": source("/images/sheet-labels.png", "Custom printed sheet labels", "labels-stickers"),
  "custom-bumper-stickers": source("/images/bumper-stickers.png", "Custom bumper stickers", "labels-stickers"),
  "waterproof-bottle-labels": source("/images/bottle-labels.png", "Waterproof bottle labels", "labels-stickers"),
  "product-roll-labels": source("/images/roll-labels.png", "Custom printed product roll labels", "labels-stickers"),
  "basic-rubber-stamps": source("/images/rubber-stamps.png", "Custom rubber stamp", "stamps-ink", "contain"),
  "self-inking-stamps": source("/images/self-inking-stamps.png", "Custom self-inking stamp", "stamps-ink", "contain"),
  "custom-return-address-stamps": source("/images/address-stamps.png", "Custom return address stamp", "stamps-ink", "contain"),
  "adjustable-date-stamps": source("/images/date-stamps.png", "Adjustable date stamp", "stamps-ink", "contain"),
} satisfies Record<string, ProductImageSource>;

export const categoryImages = {
  "visiting-cards": source("/images/standard-visiting-cards.png", "Printed visiting cards", "visiting-cards", "contain"),
  "stationery-diaries": source("/images/diaries.png", "Branded stationery and diaries", "stationery-diaries"),
  "clothing-caps-bags": source("/images/custom-tshirts.png", "Custom clothing and bags", "clothing-caps-bags"),
  drinkware: source("/images/ceramic-mugs.png", "Custom drinkware", "drinkware"),
  "corporate-gifts-pens": source("/images/welcome-kit.png", "Corporate gifts and branded merchandise", "corporate-gifts-pens"),
  "signs-banners-marketing": source("/images/banners.png", "Printed banners and signs", "signs-banners-marketing"),
  "labels-stickers": source("/images/sheet-labels.png", "Custom printed labels and stickers", "labels-stickers"),
  "stamps-ink": source("/images/self-inking-stamps.png", "Custom stamps", "stamps-ink", "contain"),
} satisfies Record<string, ProductImageSource>;

export function getProductImage(slug: string) {
  return productImages[slug as keyof typeof productImages];
}

export function getCategoryImage(slug: string) {
  return categoryImages[slug as keyof typeof categoryImages];
}
