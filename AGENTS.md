# A. Prince Tailors website

Men's custom tailoring shop, started by Hasmukhbhai in 1987.
Address: 2/30 Hariomnagar, Sola Road, Naranpura, Ahmedabad 380063.
Contacts: Alpesh: 99246 43940, Ketan: 98980 11733. Always show each number with its name.
Hours: Monday to Saturday, 9 AM to 9 PM. Stitching generally 5-7 working days, depending on garment.
Formal wear stitching starts from ₹1,999.
Brand (see docs/brand-identity.pdf): Navy #003172 (primary), Crimson #A30F35 (accent), White #FFFFFF.
Font: Bricolage Grotesque from Google Fonts (wordmark 800, headings 700, subheadings 600, body 500).
Logos are in public/images/brand/: primary logo in the header, reversed version on navy, app icon as favicon. Never recolour or redraw them.
Admin panel: a single admin login for the owner only; no public sign-up.
Domain not purchased yet: keep the site URL in one environment variable.
Not a groom or wedding-only brand.

## Stack
Next.js App Router, TypeScript, Tailwind CSS, Supabase. trailingSlash: true.
Navigation: Home, Collections dropdown, Corporate, Gallery, Guides, About, Contact.
No online store, cart or payments.
Core features: Pinterest-style photo and video gallery with filters, per-design enquiry, bookings, admin panel.

## SEO (every public page)
Customers across all Ahmedabad areas. Server-rendered content, unique title, meta description and H1,
canonical URL, clean URL, internal links, image alt text, relevant schema, fast mobile loading.
No keyword stuffing, no copied area pages. Admin pages must be noindex.

## Rules
- Work only on the phase I give and explain your plan first.
- Use docs/content.md exactly. Do not invent prices, reviews or business facts; use clear placeholders.
- "Confirm before publishing" notes are for the owner, never show them on the site.
- Use images from public/images/. Use a placeholder if missing.
- Never put secret keys in client code.
- Find the root cause before fixing a bug.
- Hide the Guides link until guide articles exist.
- Do not create garment sub-pages yet; build the main silo pages only, until real content for sub-pages is provided.
- Confirmed by owner: hours 9 AM to 9 PM, Monday to Saturday (the 8 PM on the visiting card in the brand PDF is wrong). Both numbers accept calls and WhatsApp.
- Google Maps link for "Get directions" buttons: https://maps.app.goo.gl/dzzSbMxmcxZFRr7R9
