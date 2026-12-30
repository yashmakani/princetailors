import { groups, shades, enquiry } from "../colourIdeas";
import { Breadcrumb, pageMeta } from "../seo";
import "./style.css";
export const metadata = pageMeta(
  "/colours/",
  "Men’s Colour Combinations for Festivals, Weddings & Work | A. Prince Tailors",
  "Explore 33 outfit palettes for men, from Ahmedabad office wear to Navratri, Diwali and wedding functions. Match fabrics, garments and accessories.",
);
export default function Colours() {
  return (
    <>
      <Breadcrumb path="/colours/" />
      <section className="wrap pair page-lead colour-intro">
        <div>
          <div>
            <div className="eyebrow">The fabric guide · Ahmedabad</div>
            <h1>Colour inspiration</h1>
          </div>
          <p className="mt-5">
            Start with where you’re going. Each fabric strip pairs a main shade
            with a companion colour and an accent. Compare real cloth in
            daylight at the showroom before choosing.
          </p>
        </div>
        <div className="swatch-fan" aria-hidden>
          {[
            "Wine",
            "Rust",
            "Mustard",
            "Sand",
            "Ivory",
            "Sage",
            "Teal",
            "Forest",
            "Indigo",
            "Navy",
          ].map((c, i) => (
            <i
              key={c}
              style={{
                backgroundColor: shades[c],
                transform: "rotate(" + (i - 4.5) * 8 + "deg)",
              }}
            />
          ))}
        </div>
      </section>
      <div id="occasions" className="wrap jump">
        {Object.entries(groups).map(([id, g]) => (
          <a key={id} href={"#" + id}>
            {g.title} ↓
          </a>
        ))}
      </div>
      <div className="colour-book">
        {Object.entries(groups).map(([id, g], i) => (
          <section key={id} id={id}>
            <div className="wrap">
              <div className="eyebrow">
                {String(i + 1).padStart(2, "0")} / 11
              </div>
              <h2>{g.title}</h2>
              <a className="text-link mt-3 inline-block" href="#occasions">
                All occasions ↑
              </a>
              <div className="swatches">
                {g.looks.map(([title, wear, colors, tip]) => (
                  <article key={title}>
                    <div className="cloth-samples" aria-hidden>
                      {colors.split(" ").map((c) => (
                        <i key={c} style={{ backgroundColor: shades[c] }} />
                      ))}
                    </div>
                    <h3>{title}</h3>
                    <strong>{colors.split(" ").join(" · ")}</strong>
                    <p>{tip}</p>
                    <a
                      href={enquiry(
                        wear,
                        title + " — " + colors.split(" ").join(", "),
                      )}
                    >
                      Enquire about this {wear.toLowerCase()} ↗
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
