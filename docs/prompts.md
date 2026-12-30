# Phase prompts (paste one at a time into Codex)
Start each with: "Read AGENTS.md and everything in docs/. Explain your plan and wait for my approval."

## Phase 1 - Setup and layout
This folder already has AGENTS.md, docs/ and public/images/. Create the Next.js project (TypeScript, Tailwind) here without deleting them. Set colour and font tokens. Build a mobile-first header with Collections dropdown (/suits-blazers/, /jodhpuri-sherwani/, /koti/, /traditional-wear/, /formal-wear/), footer with address and phones, and floating WhatsApp and call buttons.
Check: menu and buttons work on phone.

## Phase 2 - Home and core pages
Build Home, About, Contact with Google Map, and Gallery with category filters and optimised images. Keep text and image lists in data files.

## Phase 3 - Silo and garment pages
Create reusable silo and garment templates and all pages in docs/sitemap.md (stage 1), with FAQs, breadcrumbs, internal links and WhatsApp enquiry button. No duplicate text; placeholders where content is missing.

## Phase 4 - SEO and launch
Audit every public page (title, meta, H1, canonical, alt text, links). Add sitemap.xml, robots.txt, Open Graph, LocalBusiness and breadcrumb schema, analytics. Plan /areas/ pages for Ahmedabad areas, publishing only those with real, unique content. Check speed, then guide deployment, Search Console and Business Profile.

## Phase 5 - Admin panel and media
Supabase with row-level security and a protected /admin/. Add, edit, hide, delete categories, types, photos and videos. Each item: title, unique design code, category, type, pattern, colours, combination, alt text. Compress images, limit video size, remove stored files on delete. Changes show on the site without redeploying.

## Phase 6 - Gallery and design enquiry
/gallery/ like Pinterest: responsive grid, load more, filters (Suits, Formals, Jackets, Traditional; type; pattern; colour; combination), large view with video, similar designs. Enquire button on every item: save enquiry, open WhatsApp with design code and link, choice of Alpesh or Ketan.

## Phase 7 - Bookings and dashboard
Booking form (name, phone, garment, date, optional design code), validation, spam protection, privacy notice. Dashboard for bookings and enquiries with design thumbnail, date filter and status.

## Phase 8 - Security and review
Check database and storage policies, admin access, upload validation, secrets, spam protection, backups, mobile and SEO. List issues by severity with root cause, then fix one at a time.
