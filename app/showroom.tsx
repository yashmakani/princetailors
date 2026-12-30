import { focus, groups, shades, enquiry } from "./colourIdeas";
import Image from "next/image";
import { ArrowUpRight, Scissors } from "lucide-react";
import { labels, notes } from "./data/showroom";
import { services } from "./site";

export function Brands({ page }: { page: string }) {
  return (
    <section className="labels" id="showroom">
      <div className="wrap">
        <div className="pair">
          <div>
            <div className="eyebrow">Sola Road · Naranpura</div>
            <h2>Fabric brands in our showroom</h2>
            <a className="text-link mt-4" href="/fabrics/">
              Compare fabrics <ArrowUpRight size={18} />
            </a>
          </div>
          <p>{notes[page].fabric}</p>
        </div>
        <ul>
          {labels.map(([name, file]) => (
            <li key={name}>
              <Image
                src={"/images/labels/" + file}
                alt={name}
                width={152}
                height={82}
                unoptimized
              />
            </li>
          ))}
        </ul>
        <div className="row-heading">
          <span>Ask about colours and current availability.</span>
          <button popoverTarget="whatsapp" className="text-link">
            Check fabric availability <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
export function Compare({ page }: { page: string }) {
  const { heading, pair } = notes[page];
  return (
    <section className="wrap examples">
      <div className="eyebrow">Style comparison</div>
      <h2>{heading}</h2>
      <div className="example-grid">
        {pair.map(([image, alt, title, text]) => (
          <article key={image}>
            <Image
              src={"/images/" + image + ".webp"}
              width={480}
              height={640}
              sizes="(min-width:1024px) 20vw, (min-width:640px) 45vw,36vw"
              alt={alt}
            />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Palette({ page }: { page: string }) {
  return (
    <section id="shades" className="palette">
      <div className="wrap">
        <div className="eyebrow">Colour inspiration</div>
        <h2>
          {page === "contact"
            ? "Which shades should you compare?"
            : page === "gallery"
              ? "Colours to look for in the gallery"
              : "Colour combinations to try"}
        </h2>
        <div className="swatches">
          {notes[page].palette.map(([title, names, colours]) => (
            <article key={title}>
              <div className="cloth-samples" aria-hidden>
                {colours.split(" ").map((colour) => (
                  <i key={colour} style={{ backgroundColor: colour }} />
                ))}
              </div>
              <h3>{title}</h3>
              <p>{names}</p>
            </article>
          ))}
          {groups[focus[page]].looks.map(([title, wear, colors]) => (
            <article key={title}>
              <div className="cloth-samples" aria-hidden>
                {colors.split(" ").map((c) => (
                  <i key={c} style={{ backgroundColor: shades[c] }} />
                ))}
              </div>
              <h3>
                <a
                  href={enquiry(
                    wear,
                    title + " — " + colors.split(" ").join(", "),
                  )}
                >
                  {title} ↗
                </a>
              </h3>
              <p>{colors.split(" ").join(" · ")}</p>
            </article>
          ))}
        </div>
        <a className="cta mt-8" href="/colours/">
          Explore all 33 colour ideas →
        </a>
      </div>
    </section>
  );
}
export function Detail({ page }: { page: string }) {
  const [heading, text, slug] = notes[page].finish;
  const href = "/" + slug + "/";
  return (
    <section className="wrap pair detail">
      <div>
        <div className="eyebrow">
          <Scissors size={19} />
          Tailor’s notes
        </div>
        <h2>{heading}</h2>
      </div>
      <div>
        <p>{text}</p>
        <a className="text-link mt-5" href={href}>
          {services.find((c) => c[1] === href)?.[0] ?? "Gallery"}{" "}
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
export function Explore() {
  return (
    <section className="cloth">
      <div className="wrap pair explore">
        <div>
          <div className="eyebrow">Collections</div>
          <h2>Explore our tailoring services</h2>
        </div>
        <div>
          {services.map(([title, url]) => (
            <a key={url} href={url}>
              {title}
              <ArrowUpRight size={20} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
