import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import { advice } from "./data/advice";

export function Feature({ page }: { page: string }) {
  const { topic, title, text, photo, alt, link } = advice[page];
  return (
    <section className="wrap pair feature" id="style-notes">
      <Image
        src={"/images/" + photo + ".webp"}
        width={800}
        height={900}
        alt={alt}
        sizes="(min-width:768px) 45vw,92vw"
      />
      <div className="prose-block">
        <div className="eyebrow">{topic}</div>
        <h2>{title}</h2>
        <p>{text}</p>
        <a className="text-link" href={link[1]}>
          {link[0]}
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}
export function Tips({ page }: { page: string }) {
  const { checklist, tips } = advice[page];
  return (
    <section className="band tips">
      <div className="wrap">
        <h2>{checklist}</h2>
        <ol>
          {tips.map(([heading, text], i) => (
            <li key={heading}>
              <span aria-hidden>0{i + 1}</span>
              <h3>{heading}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export function Answers({
  title,
  items,
}: {
  title: string;
  items: string[][];
}) {
  return (
    <section className="wrap questions">
      <div>
        <div className="eyebrow">FAQs</div>
        <h2>{title}</h2>
      </div>
      <div>
        {items.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <Plus size={20} />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
