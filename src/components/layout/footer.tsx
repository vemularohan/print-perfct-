import { CATEGORIES } from "@/data/categories";
import { SITE_CONTACT, whatsappUrl } from "@/data/site";
import { SITE_CONFIG } from "@/data/siteConfig";
import logoUrl from "../../../assets/suriyanprintslogo-optimized.jpg";

export function Footer() {
  return (
    <footer className="border-t border-[#E3DFD7] bg-[#111318] pb-20 text-white md:pb-0">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_0.9fr_1.35fr]">
        <div>
          <a href="/" className="inline-flex rounded-[3px] bg-white px-3 py-2">
            <img
              src={logoUrl}
              alt="Suriyan Prints"
              className="h-8 w-auto max-w-[152px] object-contain"
              width="152"
              height="32"
            />
          </a>
          <p className="mt-4 font-mono text-[11px] font-medium uppercase leading-relaxed tracking-wide text-white/75">
            {SITE_CONFIG.legalName}
            <br />
            Proprietor: {SITE_CONFIG.proprietor}
            <br />
            GSTIN: {SITE_CONFIG.gstin}
          </p>
        </div>

        <div>
          <h2 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-accent">
            Categories
          </h2>
          <ul className="space-y-2 text-sm text-white/75">
            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <a href={`/category/${category.slug}`} className="hover:text-white hover:underline">
                  {category.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-accent">
            Studio
          </h2>
          <ul className="space-y-2 text-sm text-white/75">
            <li><a href="/#proof-sheet" className="hover:text-white hover:underline">Print Lab</a></li>
            <li><a href="/kit-builder" className="hover:text-white hover:underline">Kit Builder</a></li>
            <li><a href="/#all-products" className="hover:text-white hover:underline">All 52 Products</a></li>
            <li><a href="/#gallery" className="hover:text-white hover:underline">Production Archive</a></li>
            <li><a href="/#quote" className="hover:text-white hover:underline">Bulk Enquiry</a></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-accent">
            Hyderabad Press
          </h2>
          <address className="space-y-2 not-italic text-sm text-white/80">
            <p className="font-mono text-xs leading-relaxed text-white/75">
              {SITE_CONFIG.address}
            </p>
            <p className="pt-1 font-mono text-xs">
              <a href={`tel:${SITE_CONTACT.phoneTel}`} className="font-semibold text-white hover:text-brand-accent">
                {SITE_CONTACT.phone}
              </a>
            </p>
            <p className="font-mono text-xs">
              <a href={`mailto:${SITE_CONTACT.email}`} className="break-all hover:text-brand-accent">
                {SITE_CONTACT.email}
              </a>
            </p>
            <p className="font-mono text-[11px] text-white/60">
              {SITE_CONFIG.businessHours}
            </p>
          </address>
          <a
            href={whatsappUrl("Hi Suriyan Prints, I need custom printing pricing.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-10 items-center justify-center rounded-[4px] bg-[#0D7A3E] px-4 text-xs font-semibold text-white hover:bg-[#096030]"
          >
            WhatsApp Order
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-1.5 py-4 font-mono text-[10px] uppercase tracking-wider text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName} · {SITE_CONFIG.legalName}</p>
          <p>Gajularamaram, Hyderabad · Pan-India Dispatch</p>
        </div>
      </div>
    </footer>
  );
}
