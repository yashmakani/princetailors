import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { services } from "../site";
import { pageMeta, Breadcrumb, Schema, absolute } from "../seo";
import { pictures } from "../database";
import { covers } from "../data";

export const dynamic = "force-dynamic";
export const metadata = pageMeta(
  "/collections/",
  "Men’s Tailoring Collections in Ahmedabad | A. Prince Tailors",
  "Compare custom suits, blazers, Jodhpuri, sherwani, koti, traditional wear, office formals and corporate uniforms in Naranpura, Ahmedabad.",
);
const descriptions = [
  "A matching suit for a reception or a separate blazer for meetings.",
  "A structured bandhgala or a longer sherwani for a wedding ceremony.",
  "A sleeveless layer to pair with your kurta for garba or a family function.",
  "Kurtas, jabbha-lengha and dhoti for festivals and pujas.",
  "Shirts and trousers for everyday office wear and interviews.",
  "Coordinated shirts and trousers for team uniforms and bulk orders.",
];
export default async function Collections() {
  const photos = await pictures();
  return (
    <>
      <Breadcrumb path="/collections/" />
      <Schema
        value={{
          "@type": "ItemList",
          name: "Men’s tailoring collections",
          itemListElement: services.map(([name, path], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            url: absolute(path),
          })),
        }}
      />
      <section className="wrap directory">
        <div className="breadcrumb" role="navigation" aria-label="Breadcrumb">
          <a href="/">Home</a> / <span aria-current="page">Collections</span>
        </div>
        <div className="pair">
          <h1>Men’s tailoring collections</h1>
          <p>
            Choose what you’d like stitched. Each collection covers styles,
            fabrics and colour pairings for your occasion.
          </p>
        </div>
        <div className="garments">
          {services.map(([label, url], i) => {
            const category =
              url === "/corporate-uniforms/" ? "formal-wear" : url.slice(1, -1);
            const cover = covers[i] ?? "formal-shirt-blue-check";
            const photo =
              photos.find((p) => p.src.endsWith("/" + cover + ".webp")) ??
              photos.find((p) => p.category === category);
            return (
              <a href={url} key={url}>
                {photo && (
                  <div className="frame">
                    <Image
                      src={photo.src}
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      unoptimized={photo.src.startsWith("http")}
                      sizes="(min-width:1024px) 30vw,(min-width:640px) 45vw,92vw"
                    />
                  </div>
                )}
                <h2>
                  {label}
                  <ArrowUpRight aria-hidden size={22} />
                </h2>
                <p>{descriptions[i]}</p>
              </a>
            );
          })}
        </div>
      </section>
      <section className="cloth">
        <div className="wrap pair explore">
          <h2>Still deciding?</h2>
          <div>
            {[
              ["Browse outfit photos", "/gallery/"],
              ["Find colours by occasion", "/colours/"],
              ["Ask the tailor", "/contact/#booking"],
            ].map(([label, url]) => (
              <a key={url} href={url}>
                {label}
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
