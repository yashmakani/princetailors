# Owner access and media

Use a dedicated Supabase project. Keep public registration disabled in Authentication and create one confirmed owner with an email and strong password. Do not put a password, service-role key or database connection string in Next.js settings.

1. In the Supabase SQL editor run supabase/catalog.sql once. This creates the tables, a private bucket and role policies. On an empty catalog run supabase/seed.sql once to include the 111 bundled images. The seed was generated with node scripts/seed.mjs. Codes AP-001 onwards identify these imports. Review imported titles, tags and usage rights before publishing.
2. In Authentication → Users copy the owner UUID. Replace the placeholder in the following SQL and execute it in the SQL editor.

       insert into private.shop_owner (user_id) values ('OWNER-UUID');

3. On a fresh project run supabase/enquiries.sql followed by supabase/bookings.sql. Do not re-seed an existing gallery. Set SUPABASE_URL to the project HTTPS URL and SUPABASE_PUBLISHABLE_KEY to the publishable key in server environment settings. Restart Next.js. Use HTTPS for /admin/ and sign in. The owner session expires with the access token. Sign in again when prompted.
4. Add a category and garment type before adding a design. The dashboard generates the internal identifier automatically. Title and alt text are required. Use the optional fields to describe the pattern, colours and combination. Hide a category or type to hide its designs. Reassign all linked designs before deleting it.
5. Upload JPEG, PNG or WebP up to 40 megapixels, or MP4 or WebM. The input limit is 20 MiB. The host must also accept requests of this size. Photos are converted to WebP within 1800 pixels. Video checks require ffprobe in the runtime and writable temporary storage. Videos are stored as supplied. Test playback before launch.
6. Check the public Gallery in a signed-out browser after saving. Refresh for changes. Storage links expire after one hour. Hiding prevents new public links but cannot recall previously issued URLs or downloaded copies. Deletion removes uploaded objects. If a cleanup error appears compare bucket names against the designs.file column before manually removing orphan objects.

Bundled files under public/images are shared with static editorial content. Removing a seeded design removes its catalog entry only. To withdraw a bundled file completely, replace its editorial references and remove it from the deployment. Empty Supabase settings keep the bundled preview and lock admin access. Never disable RLS to troubleshoot login.
