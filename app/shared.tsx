import Image from "next/image";
import { copy } from "./data";
import { ContactLinks } from "./site";

export function Photo({ item }: { item: string[] }) {
  return (
    <Image
      className="w-full object-cover aspect-[4/3]"
      src={"/images/" + item[0] + ".webp"}
      width={900}
      height={675}
      sizes="(min-width:768px) 50vw,100vw"
      alt={item[1]}
    />
  );
}
export function Visit() {
  const [, address, hours, , , , map] = copy.contact.body;
  return (
    <div className="wrap pair">
      <div className="space-y-4">
        <h2>Plan Your Visit</h2>
        <address className="not-italic">{address}</address>
        <p>{hours}</p>
        <div className="grid justify-items-start underline">
          <ContactLinks />
        </div>
        <a className="cta" href={map}>
          Get directions ↗
        </a>
      </div>
      <iframe
        loading="lazy"
        className="w-full h-80 bg-slate-100"
        title={address}
        src={
          "https://www.google.com/maps?q=" +
          encodeURIComponent(address) +
          "&output=embed"
        }
      />
    </div>
  );
}
