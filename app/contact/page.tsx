import Booking from "./booking";
import { Brands, Compare, Palette, Detail } from "../showroom";
import { Breadcrumb } from "../seo";
import { copy, meta } from "../data";
import { Visit } from "../shared";
import { Feature, Tips, Answers } from "../editorial";
import { questions } from "../data/advice";
export const metadata = meta("contact");
export default function Contact() {
  const [intro, , , welcome, before, tip] = copy.contact.body;
  return (
    <>
      <Breadcrumb path="/contact/" />
      <section className="wrap pair page-lead">
        <div>
          <div className="eyebrow">Visit the showroom</div>
          <h1>{copy.contact.heading}</h1>
        </div>
        <div>
          <p>{intro}</p>
          <a className="text-link mt-5" href="#visit">
            Hours &amp; directions ↓
          </a>
        </div>
      </section>
      <Booking />
      <section id="visit" className="cloth">
        <Visit />
      </section>
      <Feature page="contact" />
      <Palette page="contact" />
      <Compare page="contact" />
      <Tips page="contact" />
      <section className="wrap pair">
        <div className="prose-block">
          <div className="eyebrow">Sola Road · Ahmedabad</div>
          <h2>{before}</h2>
          <p>{tip}</p>
        </div>
        <div className="prose-block">
          <p>{welcome}</p>
          <button className="cta" popoverTarget="whatsapp">
            WhatsApp Us
          </button>
        </div>
      </section>
      <Brands page="contact" />
      <Detail page="contact" />
      <Answers title="Shop hours and enquiries" items={questions.contact} />
    </>
  );
}
