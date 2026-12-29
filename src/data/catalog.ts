import paperBagPhoto from "@/assets/photo-11.jpg";
import idCardPhoto from "@/assets/photo-9.jpg";
import { getCategoryImage, getProductImage } from "@/data/productImages";

const placeholderImage = "/placeholder.svg";

export type ProductPrice = {
  quantity: number;
  amount: number;
  marketPrice: number;
};

export type CatalogCategory = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  subCategories: readonly string[];
  image: string;
};

export type CatalogProduct = {
  id: string;
  slug: string;
  name: string;
  categorySlug: CatalogCategory["slug"];
  subCategory: string;
  shortDescription: string;
  printMethods: readonly string[];
  price: ProductPrice | null;
  minQty: number;
  quantityStep: number;
  image: string;
  isPlaceholderImage?: boolean;
  keywords?: readonly string[];
  options: {
    materialTypes: readonly string[];
    printMethods: readonly string[];
  };
};

export const CATALOG_CATEGORIES = [
  {
    slug: "visiting-cards",
    name: "Visiting Cards",
    shortName: "Visiting Cards",
    description: "Custom business cards in a range of stocks, finishes, and formats.",
    subCategories: ["Standard", "Premium", "Special Finishes", "Smart Cards"],
    image: getCategoryImage("visiting-cards").url,
  },
  {
    slug: "stationery-diaries",
    name: "Stationery, Notebooks & Diaries",
    shortName: "Stationery",
    description: "Branded stationery and office essentials for teams and businesses.",
    subCategories: ["Office Stationery", "Notebooks", "Diaries", "Folders", "ID Cards"],
    image: getCategoryImage("stationery-diaries").url,
  },
  {
    slug: "clothing-caps-bags",
    name: "Clothing, Caps & Bags",
    shortName: "Clothing & Bags",
    description: "Custom apparel, workwear, caps, and bags for teams and events.",
    subCategories: ["T-Shirts", "Polos", "Workwear", "Caps", "Bags"],
    image: getCategoryImage("clothing-caps-bags").url,
  },
  {
    slug: "drinkware",
    name: "Drinkware",
    shortName: "Drinkware",
    description: "Personalised mugs, bottles, and travel drinkware.",
    subCategories: ["Coffee Mugs", "Photo Mugs", "Bottles", "Travel Drinkware"],
    image: getCategoryImage("drinkware").url,
  },
  {
    slug: "corporate-gifts-pens",
    name: "Pens & Corporate Gifts",
    shortName: "Gifts & Pens",
    description: "Branded pens, gifting products, and personalised keepsakes.",
    subCategories: ["Pens", "Gift Sets", "Corporate Gifts", "Photo Gifts", "Engraving"],
    image: getCategoryImage("corporate-gifts-pens").url,
  },
  {
    slug: "signs-banners-marketing",
    name: "Signs, Banners & Marketing",
    shortName: "Signs & Banners",
    description: "Printed posters, banners, decals, and promotional signage.",
    subCategories: ["Posters", "Flyers", "Banners", "Decals", "Yard Signs"],
    image: getCategoryImage("signs-banners-marketing").url,
  },
  {
    slug: "labels-stickers",
    name: "Labels & Stickers",
    shortName: "Labels & Stickers",
    description: "Custom labels and stickers for products, packaging, and promotion.",
    subCategories: ["Die Cut", "Sheets", "Bumper Stickers", "Bottle Labels", "Roll Labels"],
    image: getCategoryImage("labels-stickers").url,
  },
  {
    slug: "stamps-ink",
    name: "Stamps & Ink",
    shortName: "Stamps",
    description: "Custom rubber, self-inking, address, and date stamps.",
    subCategories: ["Rubber Stamps", "Self Inking", "Address Stamps", "Date Stamps"],
    image: getCategoryImage("stamps-ink").url,
  },
] as const satisfies readonly CatalogCategory[];

export type CatalogCategorySlug = (typeof CATALOG_CATEGORIES)[number]["slug"];

type CatalogProductSeed = {
  slug: string;
  name: string;
  subCategory: string;
  image: string;
  shortDescription?: string;
  price?: ProductPrice;
  printMethods?: readonly string[];
  materialTypes?: readonly string[];
  isPlaceholderImage?: boolean;
  keywords?: readonly string[];
};

const defaultPrintMethods = ["Digital Printing"] as const;

function categoryProducts(
  categorySlug: CatalogCategorySlug,
  seeds: readonly CatalogProductSeed[],
): CatalogProduct[] {
  return seeds.map((seed) => {
    const {
      materialTypes = [],
      printMethods = defaultPrintMethods,
      shortDescription = seed.price
        ? `Personalise ${seed.name.toLowerCase()} with your design. Price shown is for ${seed.price.quantity} ${seed.price.quantity === 1 ? "piece" : "pieces"}.`
        : `Customise ${seed.name.toLowerCase()} for your brand, team, or event. Request a quote to confirm options and availability.`,
      ...details
    } = seed;
    const price = seed.price ?? null;

    return {
      ...details,
      id: seed.slug,
      categorySlug,
      shortDescription,
      printMethods,
      price,
      minQty: price?.quantity ?? 1,
      quantityStep: price?.quantity ?? 1,
      image: getProductImage(seed.slug).url,
      options: { materialTypes, printMethods },
    };
  });
}

export const CATALOG: readonly CatalogProduct[] = [
  ...categoryProducts("visiting-cards", [
    { slug: "standard-visiting-cards", name: "Standard Visiting Cards", subCategory: "Standard", image: "/images/standard-visiting-cards.png", price: { quantity: 100, amount: 160, marketPrice: 200 }, keywords: ["business cards"] },
    { slug: "rounded-corner-visiting-cards", name: "Rounded Corner Visiting Cards", subCategory: "Special Finishes", image: "/images/rounded-corner-visiting-cards.png", price: { quantity: 100, amount: 200, marketPrice: 250 }, keywords: ["business cards"] },
    { slug: "spot-uv-visiting-cards", name: "Spot UV Visiting Cards", subCategory: "Special Finishes", image: "/images/spot-uv-visiting-cards.png", price: { quantity: 100, amount: 465, marketPrice: 580 }, printMethods: ["Digital Printing", "Spot UV"], keywords: ["business cards"] },
    { slug: "classic-visiting-cards", name: "Classic Visiting Cards", subCategory: "Standard", image: "/images/classic-visiting-cards.png", price: { quantity: 100, amount: 185, marketPrice: 230 }, keywords: ["business cards"] },
    { slug: "square-visiting-cards", name: "Square Visiting Cards", subCategory: "Special Finishes", image: "/images/square-visiting-cards.png", price: { quantity: 100, amount: 279, marketPrice: 349 }, keywords: ["business cards"] },
    { slug: "premium-matte-visiting-cards", name: "Premium Matte Visiting Cards", subCategory: "Premium", image: "/images/matte-visiting-cards.png", price: { quantity: 100, amount: 225, marketPrice: 279 }, keywords: ["business cards"] },
    { slug: "premium-glossy-visiting-cards", name: "Premium Glossy Visiting Cards", subCategory: "Premium", image: "/images/glossy-visiting-cards.png", price: { quantity: 100, amount: 225, marketPrice: 279 }, keywords: ["business cards"] },
    { slug: "nfc-smart-visiting-cards", name: "NFC Smart Visiting Cards", subCategory: "Smart Cards", image: "/images/nfc-visiting-cards.png", price: { quantity: 1, amount: 799, marketPrice: 999 }, keywords: ["business cards", "nfc"] },
    { slug: "qr-code-visiting-cards", name: "QR Code Visiting Cards", subCategory: "Smart Cards", image: "/images/qr-code-visiting-cards.png", price: { quantity: 100, amount: 239, marketPrice: 299 }, keywords: ["business cards", "qr"] },
    { slug: "bulk-visiting-cards", name: "Bulk Visiting Cards", subCategory: "Bulk Orders", image: "/images/bulk-visiting-cards.png", price: { quantity: 1000, amount: 149, marketPrice: 180 }, keywords: ["business cards"] },
    { slug: "premium-plus-visiting-cards", name: "Premium Plus Visiting Cards", subCategory: "Premium", image: "/images/premium-plus-visiting-cards.png", price: { quantity: 100, amount: 639, marketPrice: 799 }, keywords: ["business cards"] },
  ]),
  ...categoryProducts("stationery-diaries", [
    { slug: "letterheads", name: "Letterheads", subCategory: "Office Stationery", image: "/images/letterheads.png", price: { quantity: 1, amount: 185, marketPrice: 230 } },
    { slug: "envelopes", name: "Envelopes", subCategory: "Office Stationery", image: "/images/envelopes.png", price: { quantity: 1, amount: 120, marketPrice: 150 } },
    { slug: "personalised-notebooks", name: "Personalised Notebooks", subCategory: "Notebooks", image: "/images/notebooks.png", price: { quantity: 1, amount: 249, marketPrice: 310 } },
    { slug: "custom-branded-diaries", name: "Custom Branded Diaries", subCategory: "Diaries", image: "/images/diaries.png", price: { quantity: 1, amount: 330, marketPrice: 415 } },
    { slug: "personalised-notepads", name: "Personalised Notepads", subCategory: "Office Stationery", image: "/images/notepads.png", price: { quantity: 1, amount: 149, marketPrice: 189 } },
    { slug: "corporate-presentation-folders", name: "Corporate Presentation Folders", subCategory: "Folders", image: "/images/folders.png", price: { quantity: 1, amount: 479, marketPrice: 599 } },
    { slug: "pvc-id-cards-lanyards", name: "PVC ID Cards & Lanyards", subCategory: "ID Cards", image: idCardPhoto, price: undefined, printMethods: ["Digital Printing", "Embroidery"], keywords: ["id badges", "lanyards"] },
  ]),
  ...categoryProducts("clothing-caps-bags", [
    { slug: "custom-tshirts", name: "Custom T-Shirts", subCategory: "T-Shirts", image: "/images/custom-tshirts.png", price: { quantity: 1, amount: 335, marketPrice: 420 }, printMethods: ["Screen Printing", "Digital Printing", "Embroidery", "Sublimation"], keywords: ["tees", "shirts"] },
    { slug: "custom-polo-tshirts", name: "Custom Polo T-Shirts", subCategory: "Polos", image: "/images/polo-tshirts.png", price: { quantity: 1, amount: 455, marketPrice: 570 }, printMethods: ["Screen Printing", "Digital Printing", "Embroidery"], keywords: ["polo shirts"] },
    { slug: "custom-embroidered-dress-shirts", name: "Custom Embroidered Dress Shirts", subCategory: "Workwear", image: "/images/dress-shirts.png", price: { quantity: 1, amount: 1039, marketPrice: 1299 }, printMethods: ["Embroidery"] },
    { slug: "custom-caps", name: "Custom Caps", subCategory: "Caps", image: "/images/custom-caps.png", price: { quantity: 1, amount: 249, marketPrice: 310 }, printMethods: ["Screen Printing", "Embroidery"] },
    { slug: "custom-tote-bags", name: "Custom Tote Bags", subCategory: "Bags", image: "/images/tote-bags.png", price: { quantity: 1, amount: 265, marketPrice: 330 }, printMethods: ["Screen Printing", "Digital Printing"] },
    { slug: "branded-laptop-backpacks", name: "Branded Laptop Backpacks", subCategory: "Bags", image: "/images/backpacks.png", price: { quantity: 1, amount: 1039, marketPrice: 1299 }, printMethods: ["Digital Printing", "Embroidery"] },
    { slug: "sublimation-sports-jerseys", name: "Sublimation Sports Jerseys", subCategory: "Sportswear", image: "/images/sports-jerseys.png", printMethods: ["Sublimation"], materialTypes: ["Cricket Jerseys", "Football Jerseys", "Cycling Jerseys"], keywords: ["team jerseys"] },
    { slug: "hoodies-sweatshirts", name: "Hoodies & Sweatshirts", subCategory: "Workwear", image: "/images/classic-custom-hoodie-navy.png", printMethods: ["Screen Printing", "Digital Printing", "Embroidery"], materialTypes: ["Hoodies", "Sweatshirts"] },
    { slug: "chef-coats-aprons", name: "Chef Coats & Aprons", subCategory: "Workwear", image: placeholderImage, isPlaceholderImage: true, printMethods: ["Digital Printing", "Embroidery"], materialTypes: ["Chef Coats", "Aprons"] },
    { slug: "eco-friendly-printed-paper-bags", name: "Eco-Friendly Printed Paper Bags", subCategory: "Bags", image: paperBagPhoto, printMethods: ["Digital Printing", "Screen Printing"] },
  ]),
  ...categoryProducts("drinkware", [
    { slug: "ceramic-coffee-mugs", name: "Ceramic Coffee Mugs", subCategory: "Coffee Mugs", image: "/images/ceramic-mugs.png", price: { quantity: 1, amount: 225, marketPrice: 280 } },
    { slug: "personalised-photo-mugs", name: "Personalised Photo Mugs", subCategory: "Photo Mugs", image: "/images/photo-mugs.png", price: { quantity: 1, amount: 225, marketPrice: 280 } },
    { slug: "custom-water-bottles", name: "Custom Water Bottles", subCategory: "Bottles", image: "/images/water-bottles.png", price: { quantity: 1, amount: 349, marketPrice: 435 }, printMethods: ["Digital Printing", "Laser Engraving"] },
    { slug: "insulated-travel-mugs", name: "Insulated Travel Mugs", subCategory: "Travel Drinkware", image: "/images/travel-mugs.png", price: { quantity: 1, amount: 559, marketPrice: 699 }, printMethods: ["Digital Printing", "Laser Engraving"] },
    { slug: "custom-stainless-tumblers", name: "Custom Stainless Tumblers", subCategory: "Travel Drinkware", image: "/images/tumblers.png", price: { quantity: 1, amount: 679, marketPrice: 849 }, printMethods: ["Digital Printing", "Laser Engraving"] },
  ]),
  ...categoryProducts("corporate-gifts-pens", [
    { slug: "custom-ball-pens", name: "Custom Ball Pens", subCategory: "Pens", image: "/images/ball-pens.png", price: { quantity: 1, amount: 19, marketPrice: 25 } },
    { slug: "metal-pens", name: "Metal Pens", subCategory: "Pens", image: "/images/metal-pens.png", price: { quantity: 1, amount: 149, marketPrice: 185 }, printMethods: ["Digital Printing", "Laser Engraving"] },
    { slug: "custom-branded-highlighters", name: "Custom Branded Highlighters", subCategory: "Pens", image: "/images/highlighters.png", price: { quantity: 1, amount: 49, marketPrice: 60 } },
    { slug: "premium-pen-gift-sets", name: "Premium Pen Gift Sets", subCategory: "Gift Sets", image: "/images/pen-sets.png", price: { quantity: 1, amount: 559, marketPrice: 699 }, printMethods: ["Digital Printing", "Laser Engraving"] },
    { slug: "single-fold-umbrellas", name: "Single Fold Umbrellas", subCategory: "Corporate Gifts", image: "/images/umbrellas.png", price: { quantity: 1, amount: 680, marketPrice: 850 }, printMethods: ["Screen Printing", "Digital Printing"] },
    { slug: "photo-albums", name: "Photo Albums", subCategory: "Photo Gifts", image: "/images/photo-albums.png", price: { quantity: 1, amount: 570, marketPrice: 715 } },
    { slug: "custom-canvas-prints", name: "Custom Canvas Prints", subCategory: "Photo Gifts", image: "/images/canvas-prints.png", price: { quantity: 1, amount: 559, marketPrice: 699 } },
    { slug: "personalised-calendars", name: "Personalised Calendars", subCategory: "Corporate Gifts", image: "/images/calendars.png", price: { quantity: 1, amount: 279, marketPrice: 349 } },
    { slug: "custom-photo-cushions", name: "Custom Photo Cushions", subCategory: "Photo Gifts", image: "/images/cushions.png", price: { quantity: 1, amount: 399, marketPrice: 499 } },
    { slug: "corporate-onboarding-gift-combos", name: "Corporate Onboarding Gift Combos & Hampers", subCategory: "Corporate Gifts", image: "/images/welcome-kit.png", printMethods: ["Digital Printing", "Laser Engraving"], keywords: ["gift boxes", "hampers"] },
    { slug: "custom-keychains", name: "Custom Keychains", subCategory: "Corporate Gifts", image: placeholderImage, isPlaceholderImage: true, printMethods: ["Digital Printing", "Laser Engraving"], materialTypes: ["Acrylic", "Metal", "Wood"] },
    { slug: "printed-embossed-badges", name: "Printed & Embossed Badges", subCategory: "Corporate Gifts", image: placeholderImage, isPlaceholderImage: true, printMethods: ["Digital Printing", "Embossing"] },
    { slug: "photo-frames", name: "Photo Frames", subCategory: "Photo Gifts", image: placeholderImage, isPlaceholderImage: true, printMethods: ["Digital Printing"] },
    { slug: "wood-carving-laser-engraving", name: "Wood Carving & Laser Engraving", subCategory: "Engraving", image: placeholderImage, isPlaceholderImage: true, printMethods: ["Wood Carving", "Laser Engraving"] },
  ]),
  ...categoryProducts("signs-banners-marketing", [
    { slug: "custom-posters", name: "Custom Posters", subCategory: "Posters", image: "/images/posters.png", price: { quantity: 1, amount: 119, marketPrice: 149 } },
    { slug: "flyers", name: "Flyers", subCategory: "Flyers", image: "/images/flyers.png", price: { quantity: 1, amount: 120, marketPrice: 150 } },
    { slug: "vinyl-banners", name: "Vinyl Banners", subCategory: "Banners", image: "/images/banners.png", price: { quantity: 1, amount: 499, marketPrice: 625 } },
    { slug: "custom-window-decals", name: "Custom Window Decals", subCategory: "Decals", image: "/images/window-decals.png", price: { quantity: 1, amount: 319, marketPrice: 399 } },
    { slug: "custom-yard-signs", name: "Custom Yard Signs", subCategory: "Yard Signs", image: "/images/yard-signs.png", price: { quantity: 1, amount: 479, marketPrice: 599 } },
    { slug: "retractable-roll-up-banners", name: "Retractable Roll-up Banners", subCategory: "Banners", image: "/images/roll-up-banners.png", price: { quantity: 1, amount: 1519, marketPrice: 1899 } },
  ]),
  ...categoryProducts("labels-stickers", [
    { slug: "die-cut-stickers", name: "Die Cut Stickers", subCategory: "Die Cut", image: "/images/bumper-stickers.png", price: { quantity: 1, amount: 199, marketPrice: 249 } },
    { slug: "custom-sheet-labels", name: "Custom Sheet Labels", subCategory: "Sheets", image: "/images/sheet-labels.png", price: { quantity: 1, amount: 199, marketPrice: 249 } },
    { slug: "custom-bumper-stickers", name: "Custom Bumper Stickers", subCategory: "Bumper Stickers", image: "/images/bumper-stickers-new.png", price: { quantity: 1, amount: 239, marketPrice: 299 } },
    { slug: "waterproof-bottle-labels", name: "Waterproof Bottle Labels", subCategory: "Bottle Labels", image: "/images/bottle-labels.png", price: { quantity: 1, amount: 359, marketPrice: 449 } },
    { slug: "product-roll-labels", name: "Product Roll Labels", subCategory: "Roll Labels", image: "/images/roll-labels.png", price: { quantity: 1, amount: 599, marketPrice: 749 } },
  ]),
  ...categoryProducts("stamps-ink", [
    { slug: "basic-rubber-stamps", name: "Basic Rubber Stamps", subCategory: "Rubber Stamps", image: "/images/rubber-stamps.png", price: { quantity: 1, amount: 135, marketPrice: 170 } },
    { slug: "self-inking-stamps", name: "Self Inking Stamps", subCategory: "Self Inking", image: "/images/self-inking-stamps.png", price: { quantity: 1, amount: 249, marketPrice: 310 } },
    { slug: "custom-return-address-stamps", name: "Custom Return Address Stamps", subCategory: "Address Stamps", image: "/images/address-stamps.png", price: { quantity: 1, amount: 319, marketPrice: 399 } },
    { slug: "adjustable-date-stamps", name: "Adjustable Date Stamps", subCategory: "Date Stamps", image: "/images/date-stamps.png", price: { quantity: 1, amount: 479, marketPrice: 599 } },
  ]),
];

export const PRICED_PRODUCTS = CATALOG.filter(
  (item): item is CatalogProduct & { price: ProductPrice } => item.price !== null,
);

export const QUOTE_ONLY_PRODUCTS = CATALOG.filter((item) => item.price === null);

export function getCatalogProduct(slug: string) {
  return CATALOG.find((item) => item.slug === slug);
}

export function getCatalogCategory(slug: string) {
  return CATALOG_CATEGORIES.find((item) => item.slug === slug);
}

export function getCatalogProductsByCategory(categorySlug: string) {
  return CATALOG.filter((item) => item.categorySlug === categorySlug);
}

export function getRelatedCatalogProducts(slug: string, limit = 4) {
  const item = getCatalogProduct(slug);
  if (!item) return [];
  return CATALOG.filter(
    (candidate) =>
      candidate.categorySlug === item.categorySlug && candidate.slug !== slug,
  ).slice(0, limit);
}

export function searchCatalog(query: string) {
  const term = query.trim().toLocaleLowerCase();
  if (!term) return [];
  return CATALOG.filter((item) =>
    `${item.name} ${item.subCategory} ${item.shortDescription} ${item.categorySlug} ${item.keywords?.join(" ") ?? ""}`
      .toLocaleLowerCase()
      .includes(term),
  );
}

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getCategoryStartingPrice(categorySlug: string): ProductPrice | null {
  const prices = CATALOG.filter(
    (item): item is CatalogProduct & { price: ProductPrice } =>
      item.categorySlug === categorySlug && item.price !== null,
  );
  if (!prices.length) return null;
  return prices.reduce((lowest, item) =>
    item.price.amount < lowest.price.amount ? item : lowest,
  ).price;
}

export function getProductPrice(product: CatalogProduct, quantity: number) {
  if (
    !product.price ||
    !Number.isSafeInteger(quantity) ||
    quantity < product.price.quantity ||
    quantity % product.price.quantity !== 0
  ) {
    return null;
  }
  const packages = quantity / product.price.quantity;
  const amount = product.price.amount * packages;
  const marketPrice = product.price.marketPrice * packages;
  const savings = marketPrice - amount;
  return {
    packages,
    amount,
    marketPrice,
    savings,
    discountPercent: Math.round((savings / marketPrice) * 100),
  };
}
