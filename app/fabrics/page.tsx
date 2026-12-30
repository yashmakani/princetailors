import { Breadcrumb, pageMeta } from "../seo";
import { Photo } from "../shared";
import { Answers } from "../editorial";
import Compare from "./compare";
export const metadata = pageMeta(
  "/fabrics/",
  "Fabric Knowledge Studio | Men’s Tailoring in Ahmedabad",
  "Compare cotton, linen, wool and blends for Ahmedabad weather. Explore airflow, creasing, garment choices and care before a fitting.",
);
export default function Fabrics() {
  return (
    <div className="lab">
      <Breadcrumb path="/fabrics/" />
      <section className="wrap pair lab-intro">
        <div>
          <div className="eyebrow">A. Prince Tailors · Cloth guide</div>
          <h1>Fabric Knowledge Studio</h1>
          <p>
            Choose cloth for the hours you’ll spend wearing it. A morning
            commute in Ahmedabad and an evening indoors call for different
            weights and weaves.
          </p>
        </div>
        <Photo
          item={[
            "fabrics/fabric-collection-04",
            "Fabric lengths on the showroom shelves",
          ]}
        />
      </section>
      <Compare />
      <section className="band tips">
        <div className="wrap">
          <h2>Three checks at the fabric counter</h2>
          <ol>
            {[
              [
                "Hold it to daylight",
                "Look through a single layer. A more open weave may let air through, but check whether a light shade needs lining.",
              ],
              [
                "Try the crease test",
                "Gently squeeze a corner of the sample, then release it. See whether the folds soften on their own.",
              ],
              [
                "Watch the drape",
                "Lay the fabric over your forearm. Soft folds suit a flowing kurta. A firmer cloth can hold a sharper jacket line.",
              ],
            ].map(([title, body], i) => (
              <li key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Answers
        title="Choosing and caring for cloth"
        items={[
          [
            "Is linen always cooler than cotton?",
            "Weight, weave and fit matter. A loose cotton shirt can feel cooler than a tightly woven, heavy linen shirt.",
          ],
          [
            "Can I wash a tailored jacket at home?",
            "Check the care label first. Linings, canvas and shoulder construction can react differently to water. Ask a professional cleaner if unsure.",
          ],
          [
            "How do I choose a colour?",
            "Hold the swatch next to your usual shirt or trousers in daylight. Check it again under lighting similar to the venue.",
          ],
          [
            "Should I prewash fabric?",
            "Ask about shrinkage and finishing before cutting. Washable cottons and linens may need preshrinking. Follow the supplier’s instructions.",
          ],
        ]}
      />
      <div className="wrap row-heading pb-12">
        <a className="text-link" href="/colours/">
          Explore colour combinations ↗
        </a>
        <a className="text-link" href="/collections/">
          Browse collections ↗
        </a>
      </div>
    </div>
  );
}
