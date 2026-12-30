import type { Design } from "../catalog";
type Input = Pick<
  Design,
  "alt" | "src" | "category" | "width" | "height" | "video" | "code"
> &
  Partial<Design>;
export function tags(p: Input, types: Map<string, string>) {
  const words = p.alt.toLowerCase().replaceAll("-", " ");
  const colours =
    p.colours ||
    words
      .match(
        /\b(black|navy|olive|blue|grey|green|white|pink|brown|maroon|wine|charcoal|lilac|beige|ivory|red|cream|teal|aqua|orange|yellow|peach|mustard|taupe|sand|rose|bronze|mauve|rust|mint)\b/g,
      )
      ?.join(", ") ||
    "";
  const pattern =
    p.pattern ||
    (/check/.test(words)
      ? "Check"
      : /stripe/.test(words)
        ? "Stripe"
        : /floral/.test(words)
          ? "Floral"
          : /print/.test(words)
            ? "Print"
            : /dotted/.test(words)
              ? "Dot"
              : /plain/.test(words)
                ? "Plain"
                : "");
  const combination =
    p.combination ||
    (/with kurta/.test(words)
      ? "Koti & kurta"
      : /shirt.+trousers/.test(words)
        ? "Shirt & trousers"
        : /three piece/.test(words)
          ? "Three-piece suit"
          : /with stole/.test(words)
            ? "Kurta & stole"
            : "");
  const garment =
    types.get(p.garment || "") ||
    (p.garment
      ? p.garment.charAt(0).toUpperCase() + p.garment.slice(1)
      : words.split(" ")[0]);
  const { code, src, alt, video, width, height, category } = p;
  return {
    code,
    src,
    alt,
    video,
    width,
    height,
    category,
    garment,
    pattern,
    combination,
    colours: colours
      .split(/[,/]/)
      .map((c) => c.trim().toLowerCase())
      .filter(Boolean),
  };
}
export type Look = ReturnType<typeof tags>;
