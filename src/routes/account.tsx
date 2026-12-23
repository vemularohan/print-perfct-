import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONTACT, whatsappUrl } from "@/data/site";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Contact Suriyan Prints" },
      { name: "robots", content: "noindex,follow" },
      {
        name: "description",
        content: "Contact Suriyan Prints about custom printing and quote requests.",
      },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  return (
    <section className="container-page py-20">
      <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-8 text-center shadow-card md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Suriyan Prints
        </p>
        <h1 className="mt-3 text-3xl font-black">Contact our team</h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Online account sign-in and order tracking are not available. For a
          quote or an update on an enquiry, please contact us directly.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`tel:${SITE_CONTACT.phoneTel}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 font-semibold hover:bg-muted"
          >
            <Phone className="h-4 w-4" />
            Call {SITE_CONTACT.phone}
          </a>
          <a
            href={whatsappUrl("Hi Suriyan Prints, I'm following up on an enquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <MessageCircle className="h-4 w-4" />
            Contact on WhatsApp
          </a>
        </div>
        <a href="/products" className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">
          Browse products
        </a>
      </div>
    </section>
  );
}
