# Legacy product SEO redirects

Production runs on GitHub Pages behind Cloudflare. Publish `worker.mjs` with its imported `catalog.mjs` as an ES module Worker and attach the following Cloudflare Worker routes:

- `www.waikwantent.com/product-detail.html*`
- `www.waikwantent.com/zh/product-detail.html*`
- `www.waikwantent.com/de/product-detail.html*`
- `www.waikwantent.com/es/product-detail.html*`
- `www.waikwantent.com/fr/product-detail.html*`
- `www.waikwantent.com/it/product-detail.html*`
- `www.waikwantent.com/pt/product-detail.html*`
- `www.waikwantent.com/nl/product-detail.html*`
- `www.waikwantent.com/sv/product-detail.html*`
- `www.waikwantent.com/da/product-detail.html*`
- `www.waikwantent.com/ru/product-detail.html*`

Check that English and Chinese examples with `?sku=9403` return HTTP 301 to their respective /products/ pages. The destination must return HTTP 200 with a self-canonical. Repeat with attribution parameters to confirm they survive. After the static HTML is live, publish the updated Worker catalog. Verify that `?sku=2001`, `?sku=2002` and `?sku=2003` return 301 to their respective WK-T30, WK-T40 and WK-T50 product pages in all eleven locales. Detach the Worker routes to roll back without changing the origin.

English and Chinese routes return HTTP 404 for unknown SKUs. The other locale routes forward unknown SKUs to the origin. Valid dynamic catalog identifiers, including product IDs and merged aliases, pass through. Requests without a SKU also pass through. Regenerate using `node scripts/build-product-sitemap.mjs --edge-only` after catalog changes. Run `node deploy/product-redirects/check.mjs` and release the updated Worker before publishing products with new dynamic identifiers. When migrating an existing identifier to a static destination, publish the destination first, then the Worker.

Use Search Console query/page/country data to prioritize remaining dynamic products and validate overlap among the canopy supplier, OEM manufacturer and 10×10 buyer pages before merging any URLs. Measure AI citations separately in Bing Webmaster Tools. Do not change Cloudflare training-crawler policy to chase citations.
