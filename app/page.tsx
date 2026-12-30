import { SuitStudy } from "./suit-study";
import { Brands, Compare, Palette } from "./showroom";
import { Feature, Answers } from "./editorial";
import { questions } from "./data/advice";
import Image, { getImageProps } from "next/image";
import {
  ArrowUpRight,
  MessageCircle,
  Phone,
  Layers,
  Ruler,
  Shirt,
  ShoppingBag,
} from "lucide-react";
import { copy, meta, covers, preview, fabric, steps } from "./data";
import words from "./data/words.json";
import { pictures } from "./database";
export const dynamic = "force-dynamic";
import { collections } from "./site";
import { Photo, Visit } from "./shared";
export const metadata = meta("home");

function Hero() {
  return (
    <>
      <div className="wrap hero">
        <div className="hero-copy">
          <div className="eyebrow">Naranpura, Ahmedabad · Est. 1987</div>
          <h1 aria-label="We stitch suits, Jodhpuris, kotis and kurtas made to fit you">
            We stitch
            <span aria-hidden className="words">
              {Object.entries(words).map(([word, src], i) => {
                const { props } = getImageProps({
                  src,
                  width: 640,
                  height: 320,
                  alt: "",
                });
                return (
                  <span
                    key={word}
                    style={{
                      backgroundImage: 'url("' + props.src + '")',
                      animationDelay: (i - 4) * 2.8 + "s",
                    }}
                  >
                    {word}
                  </span>
                );
              })}
            </span>
            made to fit you.
          </h1>
          <div className="flex flex-wrap gap-5 items-center justify-between mt-10">
            <p className="max-w-[44ch]">{copy.home.body[0]}</p>
            <div className="flex flex-wrap gap-3">
              <button className="cta" popoverTarget="whatsapp">
                <MessageCircle size={19} />
                WhatsApp Us
              </button>
              <button className="cta secondary" popoverTarget="call">
                <Phone size={18} />
                Call Us
              </button>
            </div>
          </div>
        </div>
        <SuitStudy />
      </div>
      <div aria-hidden className="tape">
        {Array.from({ length: 41 }, (_, i) => (
          <i key={i}>{1987 + i}</i>
        ))}
      </div>
    </>
  );
}

async function Cards({ gallery = false }) {
  const photos = await pictures();
  return (
    <div className={gallery ? "lookbook" : "collection-grid"}>
      {(gallery ? preview : covers).map((name, i) => {
        const matching = photos.find(
          (p) =>
            p.src.endsWith("/" + name + ".webp") ||
            p.src.endsWith("/" + name + ".jpeg"),
        );
        const photo = gallery
          ? (photos.filter((p) => p.src.startsWith("http"))[i] ??
            matching ??
            photos[i])
          : (matching ??
            photos.find((p) => p.category === collections[i][1].slice(1, -1)));
        if (!photo) return null;
        const [label, url] = collections[i];
        return (
          <a
            key={name}
            href={
              gallery
                ? "/gallery/?category=" +
                  encodeURIComponent(photo.category) +
                  "#references"
                : url
            }
          >
            <div className="frame">
              <Image
                unoptimized={photo.src.startsWith("http")}
                src={photo.src}
                width={photo.width}
                height={photo.height}
                sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 80vw"
                alt={photo.alt}
              />
            </div>
            {gallery && (
              <span className="look-caption">
                {photo.alt}
                <ArrowUpRight size={18} />
              </span>
            )}
            {!gallery && (
              <span>
                {label}
                <ArrowUpRight aria-hidden size={18} />
              </span>
            )}
          </a>
        );
      })}
    </div>
  );
}
const icons = [Layers, Ruler, Shirt, ShoppingBag];
export default function Home() {
  const [
    ,
    brands,
    brandText,
    fit,
    fitText,
    wardrobe,
    ,
    ,
    ,
    bulk,
    bulkText,
    price,
  ] = copy.home.body;
  return (
    <>
      <Hero />
      <section className="band">
        <div className="wrap">
          <div className="eyebrow">Collections</div>
          <div className="row-heading">
            <h2>{wardrobe}</h2>
            <a href="/collections/" className="text-link">
              All collections <ArrowUpRight size={18} />
            </a>
          </div>
          <Cards />
        </div>
      </section>
      <section className="wrap">
        <div className="row-heading">
          <div>
            <a
              href="/gallery/?category=new#references"
              className="eyebrow hover:underline"
            >
              New references ↗
            </a>
            <h2>{copy.gallery.heading}</h2>
          </div>
          <a href="/gallery/" className="text-link">
            Gallery <ArrowUpRight size={20} />
          </a>
        </div>
        <Cards gallery />
      </section>
      <Palette page="home" />
      <Feature page="home" />
      <section className="cloth">
        <div className="wrap pair">
          <Photo item={fabric} />
          <div className="prose-block">
            <div className="eyebrow">Fabric</div>
            <h2>{brands}</h2>
            <p>{brandText}</p>
            <a className="text-link" href="/contact/">
              Plan Your Visit <ArrowUpRight size={20} />
            </a>
          </div>
        </div>
      </section>
      <Brands page="home" />
      <section className="wrap">
        <div className="pair">
          <div>
            <div className="eyebrow">How it works</div>
            <h2>{fit}</h2>
          </div>
          <p>{fitText}</p>
        </div>
        <div className="process-strip">
          {[
            "chalk-closeup",
            "chalk-marking",
            "cutting",
            "pattern-drafting",
          ].map((src, i) => (
            <Image
              key={src}
              src={"/images/process/illustration-" + src + ".webp"}
              alt={
                [
                  "Tailor marking a seam",
                  "Measuring fabric",
                  "Cutting cloth with shears",
                  "Drafting a paper pattern",
                ][i]
              }
              width={520}
              height={360}
              sizes="(max-width:767px) 45vw, 23vw"
            />
          ))}
        </div>
        <ol className="steps">
          {steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <li key={step}>
                <Icon size={32} strokeWidth={1.4} />
                <h3>{step}</h3>
              </li>
            );
          })}
        </ol>
        <p className="mt-8 text-base">{price}</p>
      </section>
      <section className="band">
        <div className="wrap row-heading">
          <div className="prose-block">
            <a href="/corporate-uniforms/" className="eyebrow hover:underline">
              Corporate &amp; Bulk ↗
            </a>
            <h2>{bulk}</h2>
            <p>{bulkText}</p>
          </div>
          <button className="cta" popoverTarget="whatsapp">
            <MessageCircle size={18} />
            WhatsApp Us
          </button>
        </div>
      </section>
      <Compare page="home" />
      <section>
        <Visit />
      </section>
      <Answers title="Planning your order" items={questions.home} />
    </>
  );
}
