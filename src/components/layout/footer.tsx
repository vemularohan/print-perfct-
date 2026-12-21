import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { SITE_CONTACT, whatsappUrl } from "@/data/site";
import logoUrl from "../../../assets/suriyanprintslogo-optimized.jpg";

const columns = [
  {
    title: "Products",
    links: [
      { label: "T-Shirts & Apparel", to: "/clothing-bags" },
      { label: "Corporate Gifts", to: "/photo-gifts" },
      { label: "Drinkware", to: "/drinkware" },
      { label: "Stationery", to: "/stationery" },
      { label: "Badges & Lanyards", to: "/labels-stickers" },
      { label: "Browse All", to: "/explore" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Our Services", to: "/", hash: "services" },
      { label: "Gallery", to: "/", hash: "gallery" },
      { label: "About Us", to: "/", hash: "about" },
      { label: "Get a Quote", to: "/", hash: "quote" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="mt-12 bg-secondary text-secondary-foreground">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" className="inline-block rounded-lg bg-white p-2">
            <img
              src={logoUrl}
              alt="Suriyan Prints"
              className="h-9 w-auto max-w-[160px] object-contain"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/75">
            Custom printing, apparel, and corporate gifts for customers in
            Hyderabad.
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="mb-4 text-sm font-bold">{column.title}</h2>
            <ul className="space-y-3 text-sm text-white/75">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    hash={"hash" in link ? link.hash : undefined}
                    className="hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="mb-4 text-sm font-bold">Contact</h2>
          <ul className="space-y-3 text-sm text-white/75">
            <li>
              <a
                href={`tel:${SITE_CONTACT.phoneTel}`}
                className="inline-flex items-center gap-2 hover:text-white hover:underline"
              >
                <Phone className="h-4 w-4" />
                {SITE_CONTACT.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="inline-flex items-center gap-2 hover:text-white hover:underline"
              >
                <Mail className="h-4 w-4" />
                {SITE_CONTACT.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl("Hi Suriyan Prints, I'm interested in custom printing.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page py-5 text-xs text-white/65">
          © {new Date().getFullYear()} Suriyan Prints. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
