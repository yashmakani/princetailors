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
import { copy, meta, fabric, steps } from "./data";
import words from "./data/words.json";
import { pictures } from "./database";
export const dynamic = "force-dynamic";
import "./home-shop.css";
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

const categories = [
  ["Koti", "/koti/", "koti", "koti-wine-with-kurta"],
  ["Formal Wear", "/formal-wear/", "formal-wear", "formal-shirt-sky-blue"],
  ["Casual Wear", "/gallery/?category=casual-wear#references", "casual-wear", "shirt-sage-pleats"],
  ["Blazers & Suits", "/suits-blazers/", "suits-blazers", "suit-navy-double-tie"],
  ["Ethnic Wear", "/traditional-wear/", "traditional-wear", "kurta-olive"],
];
const occasions = [
  ["Wedding", "/jodhpuri-sherwani/", "jodhpuri-sherwani", "jodhpuri-suit-beige"],
  ["Festival", "/colours/#gujarat", "traditional-wear", "kurta-rose-border"],
  ["Office", "/colours/#work", "suits-blazers", "suit-navy-windowpane-vest"],
  ["Weekends", "/colours/#weekend", "casual-wear", "shirt-maroon-stripe"],
];

async function Shop() {
  const photos = await pictures();
  return (
    <>
      {[categories, occasions].map((group, index) => (
        <section key={index} className={index ? "shop-occasion" : "band shop-category"}>
          <div className="wrap">
            <div className="row-heading">
              <h2>Shop by {index ? "Occasion" : "Category"}</h2>
              <a className="text-link" href={index ? "/colours/" : "/gallery/"}>
                {index ? "Colour guide" : "View gallery"} <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="shop-grid">
              {group.map(([label, href, category, name]) => {
                const choices = photos.filter((photo) => photo.category === category);
                const photo = choices.find((item) => item.src.split("/").pop()?.split(".")[0] === name) ?? choices[0];
                return (
                  <a key={label} href={href}>
                    <div className="shop-frame">
                      {photo && <Image
                        fill
                        unoptimized={photo.src.startsWith("http")}
                        src={photo.src}
                        sizes="(max-width: 800px) 46vw, 24vw"
                        alt={photo.alt}
                      />}
                    </div>
                    <span>{label}<ArrowUpRight aria-hidden size={18} /></span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      ))}
      <section className="cloth shop-visit">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="eyebrow">Naranpura, Ahmedabad</div>
            <h2>Have a look in mind?</h2>
            <p className="mt-3">Bring a photo to the showroom. We’ll help you choose the fabric and fit.</p>
          </div>
          <a className="cta" href="/contact/#booking">Plan your visit <ArrowUpRight size={19} /></a>
        </div>
      </section>
    </>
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
    ,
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
      <Shop />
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
