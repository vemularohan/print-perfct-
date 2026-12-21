import { whatsappUrl } from "@/data/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const FloatingWhatsApp = () => (
  <a
    href={whatsappUrl("Hi Suriyan Prints, I'm interested in custom printing.")}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-4 right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128c4a] sm:bottom-6 sm:right-6"
    aria-label="Chat with Suriyan Prints on WhatsApp"
  >
    <WhatsAppIcon className="h-7 w-7" />
  </a>
);

export default FloatingWhatsApp;
