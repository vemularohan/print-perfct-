import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CATALOG } from "@/data/catalog";
import { buildQuoteMessage, whatsappUrl } from "@/data/site";

type Props = {
  defaultProduct?: string;
};

export function QuoteRequestForm({ defaultProduct }: Props) {
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState(defaultProduct ?? CATALOG[0].name);
  const [quantity, setQuantity] = useState("");
  const [details, setDetails] = useState("");

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(
      buildQuoteMessage({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        product,
        quantity: quantity.trim(),
        details: details.trim(),
      }),
    );
  };

  return (
    <form
      onSubmit={submit}
      className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-card sm:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Name
          <input
            required
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              setMessage("");
            }}
            className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 font-normal"
          />
        </label>
        <label className="text-sm font-semibold">
          Phone number
          <input
            required
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            pattern="\+?[0-9]{10,15}"
            title="Enter a phone number with 10 to 15 digits, optionally prefixed with +."
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              setMessage("");
            }}
            className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 font-normal"
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Email
          <input
            required
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setMessage("");
            }}
            className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 font-normal"
          />
        </label>
        <label className="text-sm font-semibold">
          Product
          <select
            value={product}
            onChange={(event) => {
              setProduct(event.target.value);
              setMessage("");
            }}
            className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 font-normal"
          >
            {CATALOG.map((item) => (
              <option key={item.slug} value={item.name}>{item.name}</option>
            ))}
            <option value="Other custom requirement">Other custom requirement</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold">
        Approximate quantity
        <input
          required
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          value={quantity}
          onChange={(event) => {
            setQuantity(event.target.value);
            setMessage("");
          }}
          className="mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 font-normal"
        />
      </label>
      <p className="-mt-2 text-xs leading-5 text-muted-foreground">
        Product prices apply to the package quantities shown in the catalogue.
        Quote-only items and larger quantities are confirmed with your enquiry.
      </p>
      <label className="block text-sm font-semibold">
        Requirements
        <textarea
          rows={4}
          value={details}
          onChange={(event) => {
            setDetails(event.target.value);
            setMessage("");
          }}
          placeholder="Share your design, material, print method, or delivery requirements."
          className="mt-1.5 w-full resize-y rounded-lg border border-input bg-background px-3 py-2 font-normal"
        />
      </label>
      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-primary px-5 py-3 font-semibold text-brand-primary-foreground hover:bg-brand-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Prepare WhatsApp enquiry
        <ArrowRight className="h-4 w-4" />
      </button>
      <p className="text-xs leading-5 text-muted-foreground">
        This form does not send an order. Your details are added to a WhatsApp message only when you continue.
      </p>
      {message ? (
        <div role="status" className="rounded-lg border border-border bg-muted/50 p-4">
          <p className="text-sm font-semibold">Your enquiry is ready.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Continue to WhatsApp to send it to Suriyan Prints.
          </p>
          <a
            href={whatsappUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-10 items-center justify-center rounded-lg border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
          >
            Continue to WhatsApp
          </a>
        </div>
      ) : null}
    </form>
  );
}
