import { SITE_CONFIG } from "@/data/siteConfig";

export const SITE_CONTACT = {
  phone: SITE_CONFIG.phone,
  phoneTel: SITE_CONFIG.phoneTel,
  whatsapp: SITE_CONFIG.whatsapp,
  email: SITE_CONFIG.email,
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${SITE_CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function buildQuoteMessage(data: {
  name: string;
  product: string;
  email: string;
  phone: string;
  company?: string;
  quantity?: string;
  customisation?: string;
  message?: string;
  details?: string;
}) {
  return [
    "Hi Suriyan Prints, I'd like a quote:",
    "",
    `Name: ${data.name}`,
    ...(data.company ? [`Company: ${data.company}`] : []),
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Product: ${data.product}`,
    ...(data.quantity ? [`Quantity: ${data.quantity}`] : []),
    ...(data.customisation ? [`Customisation: ${data.customisation}`] : []),
    ...(data.details ? [`Details: ${data.details}`] : []),
    ...(data.message?.trim() ? [`Additional message: ${data.message.trim()}`] : []),
  ].join("\n");
}
