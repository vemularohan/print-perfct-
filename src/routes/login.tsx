import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { SITE_CONTACT, whatsappUrl } from "@/data/site";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Online Accounts | Suriyan Prints" },
      { name: "robots", content: "noindex,follow" },
      {
        name: "description",
        content:
          "Online sign-in and order tracking are not available. Contact Suriyan Prints about an enquiry.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <section className="container-page py-20">
      <div className="mx-auto max-w-xl rounded-3xl border border-border bg-card p-8 text-center shadow-card md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Suriyan Prints
        </p>
        <h1 className="mt-3 text-3xl font-black">Online accounts are unavailable</h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Sign-in, saved designs, and online order tracking are not connected
          on this website. Please contact the team directly about your quote
          request.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={`tel:${SITE_CONTACT.phoneTel}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 font-semibold hover:bg-muted"
          >
            <Phone className="h-4 w-4" />
            Call Suriyan Prints
          </a>
          <a
            href={whatsappUrl("Hi Suriyan Prints, I'm following up on an enquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
        <a href="/products" className="mt-6 inline-block text-sm font-semibold text-primary hover:underline">
          Browse products
        </a>
      </div>
    </section>
  );
}
