import { referencePhotos } from "../references";
import { tags } from "./tags";
import { Brands, Compare, Palette, Detail, Explore } from "../showroom";
import { published } from "../database";
export const dynamic = "force-dynamic";
import { Breadcrumb } from "../seo";
import { copy, meta } from "../data";
import { Feature, Tips, Answers } from "../editorial";
import { questions } from "../data/advice";
import Gallery from "./gallery";
import { collections } from "../site";
import photos from "../data/photos.json";
const defaults = [
  ["All", ""],
  ...collections.map(([label, path]) => [label, path.slice(1, -1)]),
  ["Casual Wear", "casual-wear"],
  ["Jackets", "jackets"],
];
const groups = defaults
  .slice(1)
  .map(([, id]) => photos.filter((p) => p.category === id));
const all = Array.from(
  { length: Math.max(...groups.map((g) => g.length)) },
  (_, i) => groups.map((g) => g[i]).filter(Boolean),
).flat();
export const metadata = meta("gallery");
export default async function Page() {
  const library = await published();
  const categories = library
    ? [["All", ""], ...library.categories.map((c) => [c.name, c.id])]
    : defaults;
  const types = new Map(library?.types.map((t) => [t.id, t.name]));
  const catalogItems = library
    ? library.designs.filter((p) => p.src).map((p) => tags(p, types))
    : all.map((p) =>
        tags(
          {
            ...p,
            video: false,
            code: "AP-" + String(photos.indexOf(p) + 1).padStart(3, "0"),
          },
          types,
        ),
      );
  const added = referencePhotos(library);
  const items = [...added.map((p) => tags(p, types)), ...catalogItems];
  // Mix the categories while keeping the latest references first within each.
  const rows = categories
    .slice(1)
    .map(([, id]) => items.filter((item) => item.category === id));
  const mixed = Array.from(
    { length: Math.max(0, ...rows.map((row) => row.length)) },
    (_, i) => rows.flatMap((row) => (row[i] ? [row[i]] : [])),
  ).flat();
  return (
    <>
      <Breadcrumb path="/gallery/" />
      <section className="cloth">
        <div className="wrap pair page-lead">
          <div>
            <div className="eyebrow">Design gallery</div>
            <h1>{copy.gallery.heading}</h1>
          </div>
          <div>
            <p>{copy.gallery.body[0]}</p>
            <div className="mt-6 flex gap-6 items-center flex-wrap">
              <a className="cta" href="/contact/#booking">
                Enquire
              </a>
              <a className="text-link" href="#style-notes">
                Using a reference photo ↓
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="references" className="wrap designs">
        <h2>Browse by garment</h2>
        <Gallery
          categories={
            added.length
              ? [
                  categories[0],
                  ["New references", "new"],
                  ...categories.slice(1),
                ]
              : categories
          }
          items={mixed}
        />
      </section>
      <Feature page="gallery" />
      <Palette page="gallery" />
      <Compare page="gallery" />

      <Tips page="gallery" />
      <Brands page="gallery" />
      <Detail page="gallery" />
      <Explore />
      <Answers title="From photo to fitting" items={questions.gallery} />
    </>
  );
}
