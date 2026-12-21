import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileImage, MessageCircle, Palette } from "lucide-react";
import { whatsappUrl } from "@/data/site";

export const Route = createFileRoute("/design-services")({
  head: () => ({
    links: [
      {
        rel: "canonical",
        href: "https://www.suriyanprints.com/design-services",
      },
    ],
    meta: [
      { title: "Design Support for Print Orders | Suriyan Prints" },
      {
        name: "description",
        content:
          "Ask Suriyan Prints about artwork and design support for custom printing orders in Hyderabad.",
      },
      {
        property: "og:title",
        content: "Design Support for Print Orders | Suriyan Prints",
      },
      {
        property: "og:description",
        content:
          "Share your print brief and ask about available artwork and design support.",
      },
    ],
  }),
  component: DesignServices,
});

function DesignServices() {
  return (
    <div>
      <section className="bg-secondary py-16 text-white md:py-24">
        <div className="container-page max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            Design support
          </p>
          <h1 className="text-3xl font-black leading-tight text-white md:text-5xl">
            Have artwork for a custom print order?
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-white/80">
            Share your brief and ask our team what artwork or design support is
            available for your product. Scope, timing, and pricing are
            confirmed before you proceed.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              hash="quote"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground hover:bg-primary/90"
            >
              Include it in a quote <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappUrl("Hi Suriyan Prints, I want to ask about design support for a print order.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3 font-bold hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="container-page py-16 md:py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-black">What to share with us</h2>
          <p className="mt-3 text-muted-foreground">
            A clear brief helps the team understand the print and artwork you
            have in mind.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              Icon: Palette,
              title: "Your idea",
              text: "Describe the look and purpose of the design.",
            },
            {
              Icon: FileImage,
              title: "Artwork files",
              text: "Attach a logo or artwork if you already have one.",
            },
            {
              Icon: ArrowRight,
              title: "Product details",
              text: "Include the product, quantity, and customisation needs.",
            },
          ].map(({ Icon, title, text }) => (
            <article
              key={title}
              className="rounded-2xl border border-border bg-card p-6 shadow-card"
            >
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
