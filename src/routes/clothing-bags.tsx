import { createFileRoute } from "@tanstack/react-router";
import { CATEGORIES } from "@/data/categories";
import { CategoryPage } from "@/components/category-page";

const cat = CATEGORIES.find((c) => c.slug === "clothing-caps-bags")!;

export const Route = createFileRoute("/clothing-bags")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.suriyanprints.com/clothing-bags" }],
    meta: [
      { title: `${cat.name} | Suriyan Prints` },
      { name: "description", content: cat.blurb },
      { property: "og:title", content: `${cat.name} — SuriyanPrints` },
      { property: "og:description", content: cat.blurb },
    ],
  }),
  component: () => <CategoryPage category={cat} />,
});
