import { Brands, Compare, Palette, Detail } from "../showroom";
import { pageMeta, Breadcrumb, Schema, absolute } from "../seo";
import { Feature, Tips } from "../editorial";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import data from "../data/collections.json";
import { pictures } from "../database";
export const dynamic = "force-dynamic";
import { covers, shop } from "../data";
import { collections } from "../site";
import { Photo } from "../shared";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(data).map((slug) => ({ slug }));
}
function getPage(slug: string) {
  if (!Object.hasOwn(data, slug)) notFound();
  return data[slug as keyof typeof data];
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { title, description } = getPage(slug);
  return pageMeta("/" + slug + "/", title, description);
}

function StyleCard({ panel }: { panel: (typeof data.koti.panels)[number] }) {
  const List = panel.ordered ? "ol" : "ul";
  return (
    <article>
      <h2>{panel.name}</h2>
      {panel.lines.length === 1 ? (
        <p>{panel.lines[0]}</p>
      ) : (
        <List
          className={panel.ordered ? "list-decimal pl-5" : "list-disc pl-5"}
        >
          {panel.lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </List>
      )}
    </article>
  );
}

export default async function Collection({ params }: Props) {
  const { slug } = await params;
  const { label, heading, intro, panels, faq } = getPage(slug);
  const corporate = slug === "corporate-uniforms";
  const category = corporate ? "formal-wear" : slug;
  const images = (await pictures()).filter((p) => p.category === category);
  const cover =
    covers[collections.findIndex(([, url]) => url === "/" + slug + "/")];
  const hero =
    images.find((p) => p.src.endsWith("/" + cover + ".webp")) ?? images[0];
  const gallery = "/gallery/?category=" + category + "#references";
  const looks = images.filter((p) => p !== hero && !p.temporary);
  const choices = looks.length >= 4 ? looks : images;
  const recent = choices.filter((p) => p.src.endsWith(".jpeg"));
  const other = choices.filter((p) => !p.src.endsWith(".jpeg"));
  const preview =
    recent.length >= 2 && other.length >= 2
      ? [
          recent[0],
          other[0],
          recent[Math.floor(recent.length / 2)],
          other[Math.floor(other.length / 2)],
        ]
      : choices;
  return (
    <>
      <section className="wrap pair collection-intro">
        <div className="prose-block">
          <div aria-label="Breadcrumb" role="navigation" className="breadcrumb">
            <a href="/">Home</a> / <a href="/collections/">Collections</a> /{" "}
            <span aria-current="page">{label}</span>
          </div>
          <h1>{heading}</h1>
          <p>{intro}</p>
          <button className="cta" popoverTarget="whatsapp">
            <MessageCircle size={19} />
            WhatsApp Us
          </button>
          <a className="text-link" href={gallery}>
            Browse references <ArrowUpRight size={18} />
          </a>
        </div>
        {corporate || !hero ? (
          <Photo item={shop[1]} />
        ) : (
          <Image
            loading="eager"
            unoptimized={hero.src.startsWith("http")}
            src={hero.src}
            width={hero.width}
            height={hero.height}
            sizes="(min-width:768px) 45vw,92vw"
            alt={hero.alt}
          />
        )}
      </section>
      <div
        className="section-links wrap"
        role="navigation"
        aria-label="On this page"
      >
        {[
          ["Styles", "#styles"],
          ["Colours", "#shades"],
          ["Fabrics", "#showroom"],
          ["Photos", "#photos"],
          ["FAQs", "#faq"],
          [
            "Enquire",
            "/contact/?wear=" +
              encodeURIComponent(
                corporate
                  ? "Corporate uniforms"
                  : {
                      "suits-blazers": "Suit",
                      "formal-wear": "Formal wear",
                      "traditional-wear": "Traditional wear",
                      "jodhpuri-sherwani": "Jodhpuri",
                      koti: "Koti",
                    }[slug] || "",
              ) +
              "#booking",
          ],
        ].map(([name, url]) => (
          <a key={name} href={url}>
            {name}
          </a>
        ))}
      </div>
      <section id="styles" className="cloth">
        <div className="wrap style-grid">
          {panels.map((panel) => (
            <StyleCard panel={panel} key={panel.name} />
          ))}
        </div>
      </section>
      <Feature page={slug} />
      <Palette page={slug} />
      <Tips page={slug} />
      <Compare page={slug} />
      <Brands page={slug} />

      <section id="photos" className="wrap">
        <div className="row-heading">
          <h2>Find Your Style</h2>
          <a href={gallery} className="text-link">
            Gallery <ArrowUpRight size={20} />
          </a>
        </div>
        <div className="lookbook">
          {Array.from(
            { length: Math.min(4, preview.length) },
            (_, i) =>
              preview[
                Math.floor((i * preview.length) / Math.min(4, preview.length))
              ],
          ).map((photo) => (
            <a className="frame" href={gallery} key={photo.src}>
              <Image
                unoptimized={photo.src.startsWith("http")}
                src={photo.src}
                width={photo.width}
                height={photo.height}
                sizes="(min-width:768px) 24vw,46vw"
                alt={photo.alt}
              />
            </a>
          ))}
        </div>
      </section>
      <Detail page={slug} />
      <section id="faq" className="wrap questions">
        <div>
          <div className="eyebrow">{label}</div>
          <h2>FAQs</h2>
          <a href="/contact/" className="text-link mt-6">
            Plan Your Visit <ArrowUpRight size={18} />
          </a>
        </div>
        <div>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}?<Plus size={20} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Schema
        value={{
          "@type": "Service",
          name: heading,
          serviceType: label,
          description: intro,
          url: absolute("/" + slug + "/"),
          areaServed: "Ahmedabad",
          provider: { "@id": absolute("/#shop") },
        }}
      />
      <Breadcrumb path={"/" + slug + "/"} />
    </>
  );
}
