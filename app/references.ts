import type { Catalog } from "./catalog";
import references from "./data/references.json";

// Bundled editorial references use the public catalogue's category and type visibility.
export function referencePhotos(library: Catalog | null) {
  return references
    .filter(
      (photo) =>
        !library ||
        (library.categories.some((c) => c.id === photo.category && !c.hidden) &&
          (photo.garment === "jacket" ||
            library.types.some((t) => t.id === photo.garment && !t.hidden)) &&
          !library.designs.some((d) => d.src === photo.src)),
    )
    .map((photo) => ({
      ...photo,
      temporary: false,
      video: false,
      code: "reference-" + photo.src.split("/").pop(),
    }));
}
