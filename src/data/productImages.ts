import gallery6 from "@/assets/gallery-6.jpg";
import photo9 from "@/assets/photo-9.jpg";
import photo11 from "@/assets/photo-11.jpg";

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
  "custom-branded-diaries": source(gallery6, "Custom branded navy hardcover diaries and executive gift set", "stationery-diaries"),
  "personalised-notepads": source("https://images.unsplash.com/photo-1647119371389-895d54d8aa5c?auto=format&fit=crop&w=900&q=85", "Personalised desk notepads and stationery pen", "stationery-diaries"),
  "corporate-presentation-folders": source("/images/folders.png", "Corporate presentation folders", "stationery-diaries"),
  "pvc-id-cards-lanyards": source(photo9, "Custom ID cards and lanyards", "stationery-diaries"),
  "custom-tshirts": source("/images/custom-tshirts.png", "Custom printed T-shirts", "clothing-caps-bags"),
  "custom-polo-tshirts": source("/images/polo-tshirts.png", "Custom branded polo T-shirts", "clothing-caps-bags"),
  "custom-embroidered-dress-shirts": source("/images/dress-shirts.png", "Embroidered corporate dress shirts", "clothing-caps-bags"),
  "custom-caps": source("/images/custom-caps.png", "Custom branded caps", "clothing-caps-bags"),
  "custom-tote-bags": source("/images/tote-bags.png", "Custom printed tote bags", "clothing-caps-bags"),
  "branded-laptop-backpacks": source("https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85", "Branded black corporate laptop backpack", "clothing-caps-bags"),
  "sublimation-sports-jerseys": source("/images/sports-jerseys.png", "Custom sublimation sports jerseys", "clothing-caps-bags"),
  "hoodies-sweatshirts": source("/images/classic-custom-hoodie-navy.png", "Custom printed hoodie", "clothing-caps-bags"),
  "chef-coats-aprons": source("https://images.unsplash.com/photo-1611774759371-8e68d29c1344?auto=format&fit=crop&w=900&q=85", "Custom chef coat and kitchen apron uniform", "clothing-caps-bags"),
  "eco-friendly-printed-paper-bags": source(photo11, "Custom printed paper bags", "clothing-caps-bags"),
  "ceramic-coffee-mugs": source("/images/ceramic-mugs.png", "Custom ceramic coffee mug", "drinkware"),
  "personalised-photo-mugs": source("/images/photo-mugs.png", "Personalised photo mug", "drinkware"),
  "custom-water-bottles": source("/images/water-bottles.png", "Custom branded water bottles", "drinkware"),
  "insulated-travel-mugs": source("https://images.unsplash.com/photo-1607637548102-cc02c4835796?auto=format&fit=crop&w=900&q=85", "Insulated reusable travel coffee mug with lid", "drinkware"),
  "custom-stainless-tumblers": source("https://images.unsplash.com/photo-1605539585404-a846f1193d19?auto=format&fit=crop&w=900&q=85", "Custom stainless steel insulated tumbler flask", "drinkware"),
  "custom-ball-pens": source("/images/ball-pens.png", "Custom branded ball pens", "corporate-gifts-pens"),
  "metal-pens": source("/images/metal-pens.png", "Engraved metal pens", "corporate-gifts-pens"),
  "custom-branded-highlighters": source("https://images.unsplash.com/photo-1561117089-3fb7c944887f?auto=format&fit=crop&w=900&q=85", "Custom branded colorful highlighter pens", "corporate-gifts-pens"),
  "premium-pen-gift-sets": source("https://images.unsplash.com/photo-1776651993642-a74800e3ed91?auto=format&fit=crop&w=900&q=85", "Premium executive pen gift set in presentation box", "corporate-gifts-pens"),
  "single-fold-umbrellas": source("/images/umbrellas.png", "Custom branded foldable umbrella", "corporate-gifts-pens"),
  "photo-albums": source("/images/photo-albums.png", "Personalised photo album", "corporate-gifts-pens"),
  "custom-canvas-prints": source("https://images.unsplash.com/photo-1796152478678-3bd62f3843fc?auto=format&fit=crop&w=900&q=85", "Custom framed canvas wall print in modern living room", "corporate-gifts-pens"),
  "personalised-calendars": source("https://images.unsplash.com/photo-1718815628185-2ff0f9332b32?auto=format&fit=crop&w=900&q=85", "Personalised tabletop desk calendar", "corporate-gifts-pens"),
  "custom-photo-cushions": source("https://images.unsplash.com/photo-1547470895-300cde642d8e?auto=format&fit=crop&w=900&q=85", "Custom printed decorative throw cushion on neutral sofa", "corporate-gifts-pens"),
  "corporate-onboarding-gift-combos": source("/images/welcome-kit.png", "Corporate onboarding gift kit", "corporate-gifts-pens"),
  "custom-keychains": source("https://images.unsplash.com/photo-1645163315215-5a0e6725161e?auto=format&fit=crop&w=900&q=85", "Custom branded leather and metal keychain", "corporate-gifts-pens"),
  "printed-embossed-badges": source("https://images.unsplash.com/photo-1574097638739-725b61f511a5?auto=format&fit=crop&w=900&q=85", "Custom printed and embossed lapel badges and pins", "corporate-gifts-pens"),
  "photo-frames": source("https://images.unsplash.com/photo-1654124803051-ff7685863568?auto=format&fit=crop&w=900&q=85", "Custom wooden desktop photo frame", "corporate-gifts-pens"),
  "wood-carving-laser-engraving": source("https://images.unsplash.com/photo-1615551795304-56971412a00b?auto=format&fit=crop&w=900&q=85", "Laser engraving and custom wood carving craft", "corporate-gifts-pens"),
  "custom-posters": source("/images/posters.png", "Custom printed posters", "signs-banners-marketing"),
  flyers: source("/images/flyers.png", "Custom printed promotional flyers", "signs-banners-marketing"),
  "vinyl-banners": source("/images/banners.png", "Printed vinyl banner", "signs-banners-marketing"),
  "custom-window-decals": source("/images/window-decals.png", "Custom window decals", "signs-banners-marketing"),
  "custom-yard-signs": source("/images/yard-signs.png", "Custom printed yard signs", "signs-banners-marketing"),
  "retractable-roll-up-banners": source("/images/roll-up-banners.png", "Retractable roll-up banner", "signs-banners-marketing"),
  "die-cut-stickers": source("/images/bumper-stickers.png", "Custom die-cut stickers", "labels-stickers"),
  "custom-sheet-labels": source("/images/sheet-labels.png", "Custom printed sheet labels", "labels-stickers"),
  "custom-bumper-stickers": source("/images/bumper-stickers-new.png", "Custom bumper stickers", "labels-stickers"),
  "waterproof-bottle-labels": source("/images/bottle-labels.png", "Waterproof bottle labels", "labels-stickers"),
  "product-roll-labels": source("/images/roll-labels.png", "Custom printed product roll labels", "labels-stickers"),
  "basic-rubber-stamps": source("/images/rubber-stamps.png", "Custom rubber stamp", "stamps-ink", "contain"),
  "self-inking-stamps": source("/images/self-inking-stamps.png", "Custom self-inking stamp", "stamps-ink", "contain"),
  "custom-return-address-stamps": source("/images/address-stamps.png", "Custom return address stamp", "stamps-ink", "contain"),
  "adjustable-date-stamps": source("/images/date-stamps.png", "Adjustable date stamp", "stamps-ink", "contain"),
} satisfies Record<string, ProductImageSource>;

export const categoryImages = {
  "visiting-cards": source("/images/standard-visiting-cards.png", "Printed visiting cards", "visiting-cards", "contain"),
  "stationery-diaries": source("/images/notebooks.png", "Branded stationery, notebooks and diaries", "stationery-diaries"),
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
