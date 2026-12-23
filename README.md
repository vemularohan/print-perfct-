# Suriyan Prints

The site is a client-rendered Vite 8, React 18, and TypeScript application. TanStack Router defines the active routes in `src/routes`; product and category content is held in `src/data`. Vercel serves the static build from `dist` and rewrites page routes to `index.html`.

There is no application backend or online checkout. The quote list is stored in browser local storage, and enquiry forms prepare messages for the customer to review and send through WhatsApp.

## Catalog and pricing

`src/data/catalog.ts` is the source of truth for the eight product categories, 52 priced products, and 10 quote-only offerings. Listed prices apply to the stated package quantity; order quantities must use that package increment. Quote-only products have no displayed price until Suriyan Prints confirms the enquiry.

The design brief tool collects requirements; it does not generate production artwork. Product artwork selections store only a filename in the quote list, so customers must share the actual file separately in WhatsApp.

## Development

```sh
npm install
npm run dev
```

Available checks:

```sh
npm run build
npm run preview
npm run lint
npm test
npm run typecheck
```

## Product images

Original catalogue images remain in `public/images`. The site uses responsive JPEG derivatives in `public/images/optimized` at 480px and at each source's width up to 1200px, selected by `src/lib/images.ts`. When replacing a source image, regenerate both matching derivatives and keep their filenames and intrinsic-width entry aligned with that helper.
