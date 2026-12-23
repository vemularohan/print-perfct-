import { CATEGORIES } from "@/data/categories";

export function CategoriesDropdown({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-card shadow-card-hover rounded-b-xl border border-border p-6 z-50 ${className}`}>
      <div className="grid grid-cols-3 gap-6">
        {CATEGORIES.map((c) => (
          <div key={c.slug}>
            <a href={c.route} className="text-sm font-semibold text-foreground hover:text-primary">
              {c.name}
            </a>
            <p className="text-xs text-muted-foreground mt-1 mb-3">{c.blurb}</p>
            <ul className="space-y-1 text-sm">
              {c.subCategories.map((s) => (
                <li key={s}>
                  <a href={`${c.route}?sub=${encodeURIComponent(s)}`} className="text-muted-foreground hover:text-primary">{s}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
