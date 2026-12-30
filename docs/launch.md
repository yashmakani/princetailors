# A. Prince Tailors launch

## Before publishing

- Confirm the public domain, ownership of the photos, the map pin and the outstanding garment and bulk order details in content.md. Review all 43 rows marked “Confirm usage rights” in image-list.csv. Clear or replace those images everywhere, including the gallery, previews and editorial sections. Check the additional advice in app/data/advice.ts with the shop.
- Verify Alpesh and Ketan’s phone and WhatsApp links from a real phone. Check the shop hours against AGENTS.md. The old visiting card has an incorrect closing time.
- Use Node 24 and npm ci. Run npm run build, npm run typecheck and npm start. In another terminal run node scripts/audit.mjs to check the thirteen public pages. Update the expected page count when adding routes.
- On a Next.js host such as Vercel, import the repository once the code has been committed and pushed. Use the repository root, the Next.js preset and npm run build. Add the purchased domain, follow the host’s DNS records, enable HTTPS and redirect alternate hosts to one canonical host.
- Set SITE_URL to the full canonical HTTPS origin without a path. Keep PUBLIC_LAUNCH=false for all previews. When the owner approves launch set PUBLIC_LAUNCH=true in production only and rebuild. Use the same environment during build and runtime. Check /robots.txt, /sitemap.xml and the canonical tags on the live host. Run node scripts/audit.mjs followed by the public origin as its argument.
- Optional GA4: create a web stream for the canonical domain and set GA_MEASUREMENT_ID to its G- measurement ID in production. Review the privacy notice and cookie requirements before enabling. The analytics preference appears below the footer. Check that declining makes no Google Analytics requests and accepting registers in GA4 Realtime. Visitors can reopen preferences to stop future tracking.
- Check the live homepage and one collection with Google Rich Results Test and PageSpeed Insights on mobile. Monitor LCP, INP and CLS with field data as it becomes available.

## Google Search Console and Business Profile

Verify a Domain property in Search Console using the Google-provided DNS TXT record. Submit sitemap.xml, inspect the homepage and a collection URL, and check the indexing report after crawling. In Google Business Profile claim or open the existing shop listing, verify ownership, confirm the exact storefront name, address, map pin, phones and Monday–Saturday 9 AM–9 PM hours. Add the canonical homepage and approved shop photos. Avoid a duplicate listing.

## Local coverage

Keep Naranpura as the single shop location. Consider /areas/ghatlodia/, /areas/memnagar/ and /areas/navrangpura/ only after collecting distinct evidence. For Ghatlodia verify a route from a named landmark. For Memnagar document a real customer fitting with consent. For Navrangpura collect a genuine team order example with permission. These are research ideas, not claims. Each proposed page needs enough useful local information, original photography and genuine questions to stand alone. Otherwise keep the area mention on Contact. Do not add empty routes or sitemap entries.
