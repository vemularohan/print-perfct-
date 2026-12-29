import { whatsappUrl } from "@/data/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const FloatingWhatsApp = () => (
  <a
    href={whatsappUrl("Hi Suriyan Prints, I'm interested in custom printing.")}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-4 right-4 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-[#0D7A3E] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#096030] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D7A3E] sm:bottom-6 sm:right-6 md:flex"
    aria-label="Chat with Suriyan Prints on WhatsApp"
  >
    <WhatsAppIcon className="h-7 w-7" />
  </a>
);

export default FloatingWhatsApp;
