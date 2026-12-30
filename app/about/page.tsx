import { Brands, Compare, Palette, Detail, Explore } from "../showroom";
import { Breadcrumb } from "../seo";
import { Feature, Tips } from "../editorial";
import { copy, meta, shop } from "../data";
import { Photo } from "../shared";
export const metadata = meta("about");
export default function About() {
  const { heading, body } = copy.about;
  const [intro, values] = heading.split(": ");
  return (
    <div className="story">
      <Breadcrumb path="/about/" />
      <section className="wrap pair">
        <div className="prose-block">
          <div className="eyebrow">A. Prince Tailors · Since 1987</div>
          <h1>
            <small>{intro}: </small>
            {values}
          </h1>
          <p>{body[0]}</p>
        </div>
        <Photo item={shop[0]} />
      </section>
      <section className="band">
        <div className="wrap pair">
          <Photo item={shop[1]} />
          <div className="prose-block">
            <div className="eyebrow">Naranpura, Ahmedabad</div>
            <p className="statement">{body[1]}</p>
          </div>
        </div>
      </section>
      <section className="wrap pair">
        <div className="prose-block">
          <div className="eyebrow">Commitment</div>
          <p className="statement">{body[2]}</p>
          <a href="/contact/" className="cta">
            Plan Your Visit
          </a>
        </div>
        <Photo item={shop[2]} />
      </section>
      <Brands page="about" />
      <Compare page="about" />
      <Tips page="about" />
      <Feature page="about" />
      <Palette page="about" />
      <Detail page="about" />
      <Explore />
    </div>
  );
}
