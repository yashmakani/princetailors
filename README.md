# A. Prince Tailors

Next.js App Router website for the Naranpura showroom. The 13 public routes include a collections directory, six tailoring services, the gallery, colour guide and fabric studio. The owner manages references, fitting requests and WhatsApp click records at `/admin/`.

## Run locally

Use Node 24 and install FFmpeg with `ffprobe` available on PATH for video uploads.

```sh
npm ci
npm run dev
```

Visit http://localhost:3000/. Without Supabase settings the gallery uses bundled photos and owner access and booking storage are unavailable. For a connected preview, use the environment variables from `.env.example` with the project URL and publishable key. Keep local values in an ignored `.env.local` file.

## Verify

```sh
node scripts/policies.mjs
npm run build
npm run typecheck
npm start
```

In another terminal run `node scripts/audit.mjs`. The policy tests use an isolated in-memory database. The audit checks the running site including canonical links, structured data and anonymous admin access.

## Deployment

Read [owner setup](docs/admin.md), [security and recovery](docs/phase-8.md) and the [launch checklist](docs/launch.md). Keep PUBLIC_LAUNCH=false until the production domain and content are approved. Configure SITE_URL before building and at runtime. The repository includes seed images and schema scripts. Live customer records and uploaded storage objects require separate backups.

## Customer tools

The gallery renders the entire filtered list, using lazy-loaded images. The 38 extra editorial references in app/data/references.json are managed in the repository separately from the Supabase dashboard.
