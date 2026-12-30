import photos from "../app/data/photos.json" with { type: "json" };
const categories = {
  "suits-blazers": "Suits & Blazers",
  "jodhpuri-sherwani": "Jodhpuri & Sherwani",
  koti: "Koti",
  "traditional-wear": "Traditional Wear",
  "formal-wear": "Formal Wear",
  "casual-wear": "Casual Wear",
  jackets: "Jackets",
};
const type = (p) =>
  p.src.split("/").pop().replace("formal-shirt", "shirt").split("-")[0];
const quote = (v) => "'" + String(v).replaceAll("'", "''") + "'";
function insert(table, fields, rows) {
  console.log(
    "insert into public." +
      table +
      "(" +
      fields +
      ") values\n" +
      rows.map((row) => "(" + row.map(quote).join(",") + ")").join(",\n") +
      ";",
  );
}
console.log("begin;");
insert("categories", "id,name", Object.entries(categories));
insert(
  "types",
  "id,name",
  [...new Set(photos.map(type))].map((t) => [
    t,
    t[0].toUpperCase() + t.slice(1),
  ]),
);
insert(
  "designs",
  "file,title,alt,category,garment,width,height,temporary,code",
  photos.map((p, i) => [
    p.src,
    p.alt,
    p.alt,
    p.category,
    type(p),
    p.width,
    p.height,
    p.temporary,
    "AP-" + String(i + 1).padStart(3, "0"),
  ]),
);
console.log("commit;");
