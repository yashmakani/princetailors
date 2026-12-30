# Phase 8 review

## Findings in priority order

- High operational risk, unverified recovery. The workspace has only a publishable Supabase key. Database backups and object storage recovery require separate checks.
- Medium, public signup. Supabase Auth reports disable_signup=false. The owner UUID check still denies dashboard access to other users.
- Medium, owner uploads. File signatures alone cannot establish that a video has a readable video track. Dimensions were hardcoded.
- Medium, spam and request handling. The public endpoints read full bodies before field validation. The database limits exact repeats but varying inputs can still generate excessive records.
- Medium, owner interface. Admin pages lacked explicit framing protection. The setup route served installation SQL to anyone. It contains no credentials.
- Low, SEO. The Colours page bypassed the shared social metadata helper and the audit assumed the old sitemap size.

## Changes and checks

- The owner setup endpoint now checks the session and prevents caching. Admin framing is limited to preview contexts and blocked on public launch. Private pages have noindex and no-referrer headers.
- Both public forms enforce an 8 KiB body limit while reading the stream and reject cross-site browser submissions. The booking form retains its hidden bot field. The updated database script adds a limit of five requests per mobile number in a rolling hour, filters unknown wear types, deduplicates clicks and retires the old image-code enquiry function for visitors. These controls reduce spam but do not stop distributed submissions across different phone numbers.
- The deployment runtime needs ffprobe on PATH and a writable temporary directory for video validation. The server checks container, codec, dimensions and video track before saving. Images still pass through Sharp with a 40 megapixel input cap and WebP conversion. File limit is 20 MiB. Keep ffprobe patched.
- The Colours page now uses the shared social metadata. Preview indexing stays disabled. Set SITE_URL to the final HTTPS origin and PUBLIC_LAUNCH=true only at launch and rebuild.
- Live read checks returned 111 visible designs, anonymous owner=false and permission denied on both private tables. No customer data was retrieved. The environment supplied only publishable Supabase credentials. No secret key markers appeared in the client bundle scan.
- Run `node scripts/policies.mjs` from the repository root for isolated in-memory PostgreSQL checks. The local Auth and Storage tables are fixtures. This does not verify the deployed storage policy definitions. Never execute fixtures in production.
- Run `node scripts/audit.mjs http://localhost:3000` against the built app. The first production preview passed 11 routes, admin sign-in and request checks. Chromium found no document overflow at 320, 390, 768, 1024 and 1366 pixels. Local first-byte times ranged from 10 to 748 ms for public pages during this pass. These are local observations, not field Core Web Vitals.

## Owner actions before launch

1. In Supabase Authentication settings, turn off Allow new users to sign up, save and verify owner sign-in. Keep the existing owner. Check that the designs bucket remains private with a 20 MiB limit and the policies from supabase/catalog.sql. Do not rerun catalog.sql.
2. Check Database Backups for a completed restore point and retention. If automatic backups are unavailable, schedule encrypted off-site database exports using Supabase’s supported backup tools. Cover public and private schemas, roles and owner identity mapping. Store credentials outside this repository.
3. Copy the designs bucket objects separately, preserving paths. A database backup alone does not restore the files. Preserve public/images in source control or another verified copy. Record object counts and checksums. Restrict backup access to the owner and set a retention schedule for customer records.
4. After a backup, sign into /admin/ and open /admin/setup/ in the same browser. Apply the updated bookings.sql once in the correct Supabase SQL Editor. Both ready flags should be true. This step is pending. It preserves existing rows.
5. Rehearse recovery on an isolated project with outbound messaging disabled. Restore database and media, verify owner UUID and object paths, compare counts and checksums, test owner access and anonymous denial, and record the recovery time. No live restore was attempted.
