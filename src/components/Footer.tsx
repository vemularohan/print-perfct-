import { Phone, Mail, MapPin, Shield, FileText, Cookie } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { SITE_CONFIG } from "@/data/siteConfig";

const Footer = () => {
  const location = useLocation();

  const openCookieModal = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("suriyan_open_cookie_modal"));
  };

  const getHashLink = (hash: string) => {
    if (location.pathname === "/") {
      return `#${hash}`;
    }
    return `/#${hash}`;
  };

  return (
    <footer className="gradient-dark text-secondary-foreground pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-bold font-heading text-gradient">Suriyan Prints</span>
            </div>
            <p className="text-secondary-foreground/70 text-sm leading-relaxed mb-4 max-w-sm">
              {SITE_CONFIG.description}
            </p>
            <div className="text-xs text-secondary-foreground/60">
              Business hours: {SITE_CONFIG.businessHours}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold font-heading mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm text-secondary-foreground/70">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">Home</Link>
              </li>
              <li>
                <a href={getHashLink("about")} className="hover:text-primary transition-colors">About Us</a>
              </li>
              <li>
                <Link to="/services" className="hover:text-primary transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/clients" className="hover:text-primary transition-colors">Clients</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-primary transition-colors">Gallery</Link>
              </li>
              <li>
                <Link to="/mockup-generator" className="hover:text-primary transition-colors">Design Tool</Link>
              </li>
              <li>
                <a href={getHashLink("contact")} className="hover:text-primary transition-colors">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div>
            <h4 className="font-semibold font-heading mb-4 text-foreground">Legal & Policies</h4>
            <ul className="space-y-2.5 text-sm text-secondary-foreground/70">
              <li>
                <Link
                  to="/privacy"
                  className="hover:text-primary transition-colors inline-flex items-center gap-1.5"
                >
                  <Shield className="w-3.5 h-3.5 text-primary" />
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="hover:text-primary transition-colors inline-flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-primary" />
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <button
                  onClick={openCookieModal}
                  className="hover:text-primary transition-colors text-left bg-transparent border-none p-0 cursor-pointer inline-flex items-center gap-1.5 text-secondary-foreground/70"
                >
                  <Cookie className="w-3.5 h-3.5 text-primary" />
                  Cookie Preferences
                </button>
              </li>
              <li>
                <Link
                  to="/privacy#cookies"
                  className="hover:text-primary transition-colors inline-flex items-center gap-1.5"
                >
                  Cookie Policy Disclosures
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy#google-ads-advertising"
                  className="hover:text-primary transition-colors inline-flex items-center gap-1.5"
                >
                  Google Ads Disclosures
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold font-heading mb-4 text-foreground">Contact Info</h4>
            <ul className="space-y-3 text-sm text-secondary-foreground/70">
              <li className="flex gap-2 items-start">
                <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex gap-2 items-center">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <a href={`tel:${SITE_CONFIG.phoneTel}`} className="hover:text-primary transition-colors">{SITE_CONFIG.phone}</a>
              </li>
              <li className="flex gap-2 items-center">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-primary transition-colors break-all">{SITE_CONFIG.email}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary-foreground/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary-foreground/60">
          <div>
            © {new Date().getFullYear()} Suriyan Prints. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <span className="text-secondary-foreground/20">•</span>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link>
            <span className="text-secondary-foreground/20">•</span>
            <button onClick={openCookieModal} className="hover:text-primary transition-colors bg-transparent border-0 p-0 cursor-pointer">
              Cookie Preferences
            </button>
            <span className="text-secondary-foreground/20">•</span>
            <a href={getHashLink("contact")} className="hover:text-primary transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
