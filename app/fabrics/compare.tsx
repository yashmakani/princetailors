"use client";
import { useState } from "react";
import { enquiry } from "../colourIdeas";
const fabrics = [
  [
    "Cotton",
    "#99bcd6",
    "An everyday shirt or kurta",
    "Usually breathable. Absorbs perspiration and can stay damp.",
    "Moderate creasing, especially in plain weaves.",
    "Check shrinkage before cutting. Press while slightly damp if permitted.",
    "Shirt",
  ],
  [
    "Linen",
    "#d5bd98",
    "A summer shirt or relaxed kurta",
    "Light, open linen is airy and dries quickly.",
    "Creases readily, giving a relaxed appearance.",
    "Follow the wash label. Avoid hard wringing and high dryer heat.",
    "Kurta",
  ],
  [
    "Wool",
    "#364561",
    "A suit, blazer or tailored trouser",
    "Open tropical wool can breathe well. Dense flannel traps more heat.",
    "Generally springs back well after wear.",
    "Air between wears. Brush gently and follow the garment care label.",
    "Suit",
  ],
  [
    "Cotton–linen",
    "#879e8c",
    "A shirt for a daytime celebration",
    "Often airy, with a softer hand than crisp pure linen.",
    "Can soften linen’s sharp wrinkles. The ratio matters.",
    "Ask about preshrinking and check the wash temperature.",
    "Shirt",
  ],
  [
    "Cotton–polyester",
    "#94646c",
    "A frequent-wear uniform shirt",
    "Often dries quickly but can feel warmer in a dense weave.",
    "Usually easier to keep smooth than pure cotton.",
    "Start with a low iron temperature and check the label.",
    "Corporate uniforms",
  ],
  [
    "Wool blend",
    "#645c54",
    "A structured Jodhpuri or office blazer",
    "Depends on wool content, other fibres and lining.",
    "Some blends hold a crease well. Check a sample.",
    "Check the full fibre label and the lining before cleaning.",
    "Blazer",
  ],
];
const goals: [string, number, number, string][] = [
  [
    "Summer",
    0,
    1,
    "For outdoor wear, compare two light samples of similar thickness.",
  ],
  [
    "Office",
    0,
    4,
    "For a long commute, balance airflow against how easily the shirt creases.",
  ],
  [
    "Weddings",
    2,
    5,
    "For a jacket, compare drape and structure with the intended lining.",
  ],
  [
    "Day functions",
    1,
    3,
    "For a daytime event, see how each cloth looks after sitting.",
  ],
  [
    "Travel",
    4,
    5,
    "Compare an easy-care shirt with a jacket fabric that recovers after packing.",
  ],
];
export default function Compare() {
  const [goal, choose] = useState(0),
    [pair, set] = useState([0, 1]);
  return (
    <section className="cloth">
      <div className="wrap">
        <h2>Compare two fabrics</h2>
        <div className="options">
          {goals.map(([label, a, b], i) => (
            <button
              key={label}
              aria-pressed={goal === i}
              onClick={() => {
                choose(i);
                set([a, b]);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {goal >= 0
            ? goals[goal][3]
            : "Your selection · Compare the same fabric weight where possible."}
        </p>
        <div className="lab-grid stack mt-7">
          {pair.map((idx, i) => {
            const [name, colour, use, air, crease, care, wear] = fabrics[idx];
            return (
              <article className="bg-white p-5 md:p-9" key={i}>
                <label>
                  Fabric {i + 1}
                  <select
                    value={idx}
                    onChange={(e) => {
                      choose(-1);
                      set(
                        pair.map((x, j) =>
                          i === j ? Number(e.target.value) : x,
                        ),
                      );
                    }}
                  >
                    {fabrics.map(([n], k) => (
                      <option key={n} value={k} disabled={pair[1 - i] === k}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <div
                  aria-hidden
                  className="swatch"
                  style={{ backgroundColor: colour }}
                />
                <h3>{name}</h3>
                {Object.entries({
                  "Try it for": use,
                  "Airflow & comfort": air,
                  "Wrinkle resistance": crease,
                  Care: care,
                }).map(([k, v]) => (
                  <p key={k} className="fine">
                    <strong>{k}</strong>
                    {v}
                  </p>
                ))}
                <a
                  className="text-link mt-5"
                  href={enquiry(
                    wear,
                    "Please advise on " +
                      name.toLowerCase() +
                      " fabric and availability.",
                  )}
                >
                  Ask about {name.toLowerCase()} ↗
                </a>
              </article>
            );
          })}
        </div>
        <small className="mt-5">
          Illustrative swatches. Weight, weave and finish vary. Check actual
          fabric and availability with the showroom.
        </small>
      </div>
    </section>
  );
}
