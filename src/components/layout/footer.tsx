import { Clock3, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { SITE_CONTACT, whatsappUrl } from "@/data/site";
import { SITE_CONFIG } from "@/data/siteConfig";
import logoUrl from "../../../assets/suriyanprintslogo-optimized.jpg";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 bg-brand-secondary pb-20 text-white md:pb-0">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_0.9fr_1.35fr]">
        <div>
          <a href="/" className="inline-flex rounded-lg bg-white px-3 py-2 shadow-sm">
            <img
              src={logoUrl}
              alt="Suriyan Prints"
              className="h-9 w-auto max-w-[160px] object-contain"
              width="160"
              height="36"
            />
          </a>
          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-brand-accent">
            {SITE_CONFIG.brandSubtitle}
          </p>
          <p className="mt-2 text-sm font-semibold text-white/90">
            {SITE_CONFIG.legalName} <span className="font-normal text-white/65">(Verified Proprietorship)</span>
          </p>
          <p className="mt-1 text-xs text-white/75">
            Proprietor: {SITE_CONFIG.proprietor}
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-semibold text-white">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
            GSTIN: {SITE_CONFIG.gstin}
          </p>
        </div>

        <div>
          <h2 className="mb-3.5 text-xs font-extrabold uppercase tracking-wider text-brand-accent">
            Shop Categories
          </h2>
          <ul className="space-y-2 text-sm text-white/80">
            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <a
                  href={`/category/${category.slug}`}
                  className="transition-colors hover:text-white hover:underline"
                >
                  {category.name}
                </a>
              </li>
            ))}
            <li>
              <a href="/#all-products" className="font-bold text-white hover:underline">
                Browse All 52 →
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3.5 text-xs font-extrabold uppercase tracking-wider text-brand-accent">
            Tools &amp; Info
          </h2>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href={SITE_CONFIG.designToolPath} className="hover:text-white hover:underline">Kit Builder</a></li>
            <li><a href="/design-services" className="hover:text-white hover:underline">Design Services</a></li>
            <li><a href="/#gallery" className="hover:text-white hover:underline">Project Gallery</a></li>
            <li><a href="/#quote" className="hover:text-white hover:underline">Bulk Quote</a></li>
            <li><a href="/products" className="hover:text-white hover:underline">Full Catalog</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3.5 text-xs font-extrabold uppercase tracking-wider text-brand-accent">
            Visit &amp; Contact
          </h2>
          <ul className="space-y-2.5 text-sm text-white/85">
            <li>
              <a href={`tel:${SITE_CONTACT.phoneTel}`} className="inline-flex items-center gap-2 font-semibold hover:text-brand-accent hover:underline">
                <Phone className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                {SITE_CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE_CONTACT.email}`} className="inline-flex items-center gap-2 break-all hover:text-brand-accent hover:underline">
                <Mail className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                {SITE_CONTACT.email}
              </a>
            </li>
            <li className="flex items-start gap-2 text-white/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
              <span>{SITE_CONFIG.address}</span>
            </li>
            <li className="flex items-center gap-2 text-xs text-white/75">
              <Clock3 className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
              <span>{SITE_CONFIG.businessHours}</span>
            </li>
            <li className="pt-1">
              <a
                href={whatsappUrl("Hi Suriyan Prints, I'm interested in custom printing.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0D7A3E] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#096030]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Order &amp; Quote
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-4 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.legalName}). All rights reserved.</p>
          <p>Fast Hyderabad delivery • Pan-India courier shipping • GST billing</p>
        </div>
      </div>
    </footer>
  );
}
