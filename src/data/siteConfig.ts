import photo1 from "@/assets/photo-1.jpg";
import photo2 from "@/assets/photo-2.jpg";
import photo3 from "@/assets/photo-3.jpg";
import photo4 from "@/assets/photo-4.jpg";
import photo6 from "@/assets/photo-6.jpg";
import photo7 from "@/assets/photo-7.jpg";
import photo8 from "@/assets/photo-8.jpg";
import photo9 from "@/assets/photo-9.jpg";
import photo10 from "@/assets/photo-10.jpg";
import photo11 from "@/assets/photo-11.jpg";
import photo12 from "@/assets/photo-12.jpg";
import photo13 from "@/assets/photo-13.jpg";
import photo14 from "@/assets/photo-14.jpg";
import photo15 from "@/assets/photo-15.jpg";

export const SITE_CONFIG = {
  brandName: "Suriyan Prints",
  brandSubtitle: "by Surya Enterprises",
  legalName: "Surya Enterprises",
  proprietor: "Vaska Surya Kiran",
  gstin: "36BOZPV6383R1Z7",
  address:
    "5-24-542, Chandragiri Nagar, Gajularamaram, Hyderabad, Telangana – 500037, India",
  phone: "+91 96766 62304",
  phoneTel: "+919676662304",
  whatsapp: "919676662304",
  email: "suryaenterprises244@gmail.com",
  businessHours: "Every day: 8:00 AM – 12:00 PM (IST)",
  serviceArea: "Fast delivery across Hyderabad + Pan-India courier shipping",
  orderScale:
    "Small batches (1 pc / 100 cards) up to 50–5,000+ corporate and event orders",
  description:
    "Custom T-shirt printing, apparel, corporate gifts, and promotional merchandise in Hyderabad.",
  announcement:
    "Save ~20% vs Market Rates • Fast Hyderabad & Pan-India Delivery • GST Billing • +91 96766 62304",
  designToolPath: "/kit-builder",
} as const;

export const REWARD_TIERS = [
  {
    id: "design-check",
    threshold: 1500,
    shortLabel: "₹1.5k",
    label: "Free Design Check",
    perk: "Pro artwork & alignment check included",
  },
  {
    id: "hyderabad-delivery",
    threshold: 3000,
    shortLabel: "₹3k",
    label: "Free Hyderabad Delivery",
    perk: "Zero delivery charges across Hyderabad",
  },
  {
    id: "priority-bulk",
    threshold: 10000,
    shortLabel: "₹10k",
    label: "Priority Bulk Pricing & Express Dispatch",
    perk: "VIP bulk rate review + priority queue",
  },
] as const;

export const LOGO_SWATCHES = [
  { id: "white", label: "White", hex: "#FFFFFF", border: "#D1D5DB", textOnSurface: "#111827" },
  { id: "black", label: "Black", hex: "#18181B", border: "#18181B", textOnSurface: "#FFFFFF" },
  { id: "navy", label: "Navy", hex: "#031A3E", border: "#031A3E", textOnSurface: "#FFFFFF" },
  { id: "red", label: "Red", hex: "#C80102", border: "#C80102", textOnSurface: "#FFFFFF" },
  { id: "brand", label: "Brand Crimson", hex: "#A30307", border: "#A30307", textOnSurface: "#FFFFFF" },
] as const;

export type SwatchId = (typeof LOGO_SWATCHES)[number]["id"];

export type LogoPresetId = "tech-startup" | "college-fest" | "cafe-studio" | "sports-team";

export const LOGO_PRESETS: readonly {
  id: LogoPresetId;
  label: string;
  tagline: string;
}[] = [
  { id: "tech-startup", label: "Tech Startup", tagline: "BYTEFLOW" },
  { id: "college-fest", label: "College Fest", tagline: "TARANG '26" },
  { id: "cafe-studio", label: "Cafe & Studio", tagline: "BEAN & INK" },
  { id: "sports-team", label: "Sports Team", tagline: "DECCAN XI" },
];

export const CUSTOM_BULK_SERVICES = [
  { label: "Sublimation Sports Jerseys", slug: "sublimation-sports-jerseys" },
  { label: "Hoodies", slug: "hoodies-sweatshirts" },
  { label: "Chef Coats & Aprons", slug: "chef-coats-aprons" },
  { label: "PVC ID Cards & Lanyards", slug: "pvc-id-cards-lanyards" },
  { label: "Printed Paper Bags", slug: "eco-friendly-printed-paper-bags" },
  { label: "Onboarding Welcome Kits", slug: "corporate-onboarding-gift-combos" },
  { label: "Wood Carving & Laser Engraving", slug: "wood-carving-laser-engraving" },
] as const;

export const CORE_BENEFITS = [
  "State-of-the-art printing equipment",
  "Eco-friendly inks & materials",
  "In-house design team",
  "Quality assurance on every order",
  "Pan-India delivery & GST billing",
] as const;

export const CLIENT_SECTORS = [
  "Corporate",
  "Education",
  "Healthcare",
  "Government & Sports",
] as const;

export type ClientSector = (typeof CLIENT_SECTORS)[number];

export const CLIENTS: Record<ClientSector, readonly string[]> = {
  Corporate: ["Infosys", "Wipro", "TCS", "Tech Mahindra", "Deloitte", "Amazon"],
  Education: [
    "JNTU Hyderabad",
    "Osmania University",
    "IIIT Hyderabad",
    "VNR VJIET",
    "CBIT",
  ],
  Healthcare: ["Apollo Hospitals", "Care Hospitals"],
  "Government & Sports": [
    "Hyderabad Metro Rail",
    "Telangana Tourism",
    "Decathlon",
  ],
};

export const EVENTS = [
  "College Fests",
  "Corporate Off-sites",
  "Marathons",
  "Product Launches",
  "Weddings",
  "NGO Drives",
  "Cultural Events",
  "School Annual Days",
  "Sports Tournaments",
  "Charity Runs",
] as const;

export type GalleryCategory =
  | "T-Shirts & Polos"
  | "Corporate Gifts"
  | "Printing & Bags";

export const GALLERY_ITEMS: {
  label: string;
  alt: string;
  image: string;
  category: GalleryCategory;
}[] = [
  {
    label: "Branded Bottles",
    alt: "Branded bottles",
    image: photo1,
    category: "Corporate Gifts",
  },
  {
    label: "Notebooks & Pens",
    alt: "Notebooks and pens",
    image: photo2,
    category: "Corporate Gifts",
  },
  {
    label: "Corporate Kits",
    alt: "Corporate gift kits",
    image: photo3,
    category: "Corporate Gifts",
  },
  {
    label: "Branded Backpacks",
    alt: "Branded backpacks",
    image: photo4,
    category: "Corporate Gifts",
  },
  {
    label: "Polo T-Shirts",
    alt: "Polo T-shirts",
    image: photo6,
    category: "T-Shirts & Polos",
  },
  {
    label: "Branded Polos",
    alt: "Branded polo shirts",
    image: photo7,
    category: "T-Shirts & Polos",
  },
  {
    label: "Embroidery Work",
    alt: "Embroidery on a polo shirt",
    image: photo8,
    category: "T-Shirts & Polos",
  },
  {
    label: "ID Cards & Lanyards",
    alt: "ID cards and lanyards",
    image: photo9,
    category: "Corporate Gifts",
  },
  {
    label: "Branded Pens",
    alt: "Branded pens",
    image: photo10,
    category: "Corporate Gifts",
  },
  {
    label: "Printed Paper Bags",
    alt: "Printed paper bags",
    image: photo11,
    category: "Printing & Bags",
  },
  {
    label: "Embroidered Polo",
    alt: "Embroidered polo shirt",
    image: photo12,
    category: "T-Shirts & Polos",
  },
  {
    label: "Custom Chocolate Wrappers",
    alt: "Custom printed chocolate wrappers",
    image: photo13,
    category: "Printing & Bags",
  },
  {
    label: "Event T-Shirts (Rotaract Club)",
    alt: "Event T-shirts printed for a Rotaract Club",
    image: photo14,
    category: "T-Shirts & Polos",
  },
  {
    label: "Business Polo",
    alt: "Branded polo shirt",
    image: photo15,
    category: "T-Shirts & Polos",
  },
];

export const TESTIMONIALS = [
  {
    name: "NB Ravi",
    rating: 5,
    text: "Price is very reachable and printing qualities excellent. I started with the new year with nice printing person.",
  },
  {
    name: "Abhilash Nani",
    rating: 5,
    text: "The sweatshirt print is awesome and quality of the print was top-notch. I suggest everyone to visit once and try your customised print on your things.",
  },
  {
    name: "Karukonda Mahalakshmi",
    rating: 5,
    text: "Quick response and Great Quality at great prices. Amazing staff. Totally loved the jerseys!",
  },
  {
    name: "Venkat Vicky",
    rating: 5,
    text: "Super service. T-shirt, quality, and fabric, fantastic work with excellent fitting. Valuable of money worth.",
  },
  {
    name: "Shyam Pedduri",
    rating: 5,
    text: "Super T shirt quality & print are good and it's so budget friendly.",
  },
  {
    name: "Sattibabu A",
    rating: 4,
    text: "Reasonable price and on time delivery and good printing quality.",
  },
  {
    name: "Chigda Kumar",
    rating: 4,
    text: "Very best to printing on shirts and cups. I really appreciate it. Go for it!",
  },
  {
    name: "Balaji Balaji",
    rating: 4,
    text: "Good service and good quality T-shirts.",
  },
] as const;
