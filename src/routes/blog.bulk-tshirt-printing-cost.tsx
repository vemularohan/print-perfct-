import { createFileRoute } from "@tanstack/react-router";
import { BlogPostTemplate } from "@/components/blog-post-template";

export const Route = createFileRoute("/blog/bulk-tshirt-printing-cost")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.suriyanprints.com/blog/bulk-tshirt-printing-cost" }],
    meta: [
      { title: "How Bulk T-Shirt Printing Quotes Are Calculated | Suriyan Prints" },
      { name: "description", content: "Learn what details to share when requesting a bulk T-shirt printing quote in Hyderabad." }
    ]
  }),
  component: BlogPage
});

const CONTENT_HTML = `
  <p>
    The cost of a custom T-shirt order depends on the product and requirements. Share the details below with Suriyan Prints to request a quote:
  </p>
  <h3>1. Order Quantity</h3>
  <p>
    Include the quantity you need. The team can then confirm which options are available for the size of your order.
  </p>
  <h3>2. Customization Method</h3>
  <p>
    Describe your artwork, print placement, and preferred finish. You can also ask whether printing or embroidery is suitable for your design.
  </p>
  <h3>3. Product and Design Details</h3>
  <p>
    Mention the style, sizes, colours, and any other requirements. Pricing and availability are confirmed after the details are reviewed; this page does not list fixed prices.
  </p>
`;

function BlogPage() {
  return (
    <BlogPostTemplate
      title="How Bulk T-Shirt Printing Quotes Are Calculated"
      description="Learn what details to share when requesting a bulk T-shirt printing quote in Hyderabad."
      publishDate="2026-07-24"
      h1="How Bulk T-Shirt Printing Quotes Are Calculated"
      introImage="/images/printed-round-neck-tshirts.webp"
      contentHtml={CONTENT_HTML}
      canonicalUrl="https://www.suriyanprints.com/blog/bulk-tshirt-printing-cost"
    />
  );
}
