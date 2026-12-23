import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { SITE_CONTACT, whatsappUrl } from "@/data/site";
import { CORE_BENEFITS, SITE_CONFIG } from "@/data/siteConfig";
import logoUrl from "../../../assets/suriyanprintslogo-optimized.jpg";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-border bg-secondary text-secondary-foreground">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.3fr]">
        <div>
          <a href="/" className="inline-flex rounded-lg bg-white p-2">
            <img
              src={logoUrl}
              alt="Suriyan Prints"
              className="h-9 w-auto max-w-[160px] object-contain"
              width="160"
              height="36"
            />
          </a>
          <p className="mt-2 text-xs font-semibold text-white/75">
            {SITE_CONFIG.brandSubtitle}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/75">
            {SITE_CONFIG.description} {SITE_CONFIG.serviceArea}.
          </p>
          <ul className="mt-5 space-y-2 text-xs text-white/75">
            {CORE_BENEFITS.slice(1).map((benefit) => (
              <li key={benefit}>✓ {benefit}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold text-white">Shop by category</h2>
          <ul className="space-y-3 text-sm text-white/75">
            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <a
                  href={`/category/${category.slug}`}
                  className="hover:text-white hover:underline"
                >
                  {category.name}
                </a>
              </li>
            ))}
            <li>
              <a href="/products" className="font-semibold text-white hover:underline">
                Browse all products
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold text-white">Explore</h2>
          <ul className="space-y-3 text-sm text-white/75">
            <li><a href="/design-services" className="hover:text-white hover:underline">Design services</a></li>
            <li><a href="/logomaker" className="hover:text-white hover:underline">Design tool</a></li>
            <li><a href="/#gallery" className="hover:text-white hover:underline">Project gallery</a></li>
            <li><a href="/#about" className="hover:text-white hover:underline">About Suriyan Prints</a></li>
            <li><a href="/#quote" className="hover:text-white hover:underline">Request a quote</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold text-white">Contact</h2>
          <ul className="space-y-3 text-sm text-white/75">
            <li>
              <a href={`tel:${SITE_CONTACT.phoneTel}`} className="inline-flex items-center gap-2 hover:text-white hover:underline">
                <Phone className="h-4 w-4 shrink-0" />
                {SITE_CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE_CONTACT.email}`} className="inline-flex items-center gap-2 hover:text-white hover:underline">
                <Mail className="h-4 w-4 shrink-0" />
                <span className="break-all">{SITE_CONTACT.email}</span>
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl("Hi Suriyan Prints, I'm interested in custom printing.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white hover:underline"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                WhatsApp
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{SITE_CONFIG.address}</span>
            </li>
            <li className="pt-1 text-xs">
              <span className="font-semibold text-white">Business hours:</span>{" "}
              {SITE_CONFIG.businessHours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>
            {SITE_CONFIG.legalName} · Proprietor: {SITE_CONFIG.proprietor} · GSTIN: {SITE_CONFIG.gstin}
          </p>
        </div>
      </div>
    </footer>
  );
}
