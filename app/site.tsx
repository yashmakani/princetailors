export const collections = [
  ["Suits & Blazers", "/suits-blazers/"],
  ["Jodhpuri & Sherwani", "/jodhpuri-sherwani/"],
  ["Koti", "/koti/"],
  ["Traditional Wear", "/traditional-wear/"],
  ["Formal Wear", "/formal-wear/"],
];
export const services = [
  ...collections,
  ["Corporate uniforms", "/corporate-uniforms/"],
];
export const pages = [
  ["Collections", "/collections/"],
  ["Gallery", "/gallery/"],
  ["Colours", "/colours/"],
  ["Fabrics", "/fabrics/"],
  ["About", "/about/"],
  ["Contact", "/contact/"],
];
export const contacts = [
  { name: "Alpesh", phone: "99246 43940" },
  { name: "Ketan", phone: "98980 11733" },
];

export function ContactLinks({ whatsapp = false }) {
  return contacts.map(({ name, phone }) => (
    <a
      key={name}
      href={
        (whatsapp ? "https://wa.me/91" : "tel:+91") + phone.replaceAll(" ", "")
      }
    >
      {name}: {phone}
    </a>
  ));
}
