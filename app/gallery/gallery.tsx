"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import type { Look } from "./tags";
import { contacts } from "../site";
import { X, MessageCircle } from "lucide-react";
import "./gallery.css";

const fields = {
  garment: "Type",
  pattern: "Pattern",
  colours: "Colour",
  combination: "Combination",
};
const keys = Object.keys(fields) as (keyof typeof fields)[];
const blank = { garment: "", pattern: "", colours: "", combination: "" };
function Media({ item, large = false }: { item: Look; large?: boolean }) {
  if (item.video)
    return (
      <video
        key={item.src}
        aria-label={item.alt}
        playsInline
        muted={!large}
        controls={large}
        width={item.width}
        height={item.height}
        preload={large ? "metadata" : "none"}
        src={item.src}
      />
    );
  return (
    <Image
      src={item.src}
      alt={item.alt}
      width={item.width}
      height={item.height}
      unoptimized={item.src.startsWith("http")}
      sizes={
        large ? "90vw" : "(min-width:1024px) 25vw,(min-width:768px) 33vw,50vw"
      }
    />
  );
}
export default function Gallery({
  categories,
  items,
}: {
  categories: string[][];
  items: Look[];
}) {
  const [category, setCategory] = useState("");
  const [filters, setFilters] = useState(blank);
  const [selected, select] = useState<Look | null>(null);
  const [missing, setMissing] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  function show(item: Look) {
    setMissing(false);
    select(item);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const id = params.get("category");
    if (id && categories.some(([, key]) => key === id)) setCategory(id);
    const code = params.get("design");
    if (code) {
      const match = items.find((i) => i.code === code);
      if (match) show(match);
      else setMissing(true);
    }
  }, [items, categories]);
  function change(id: string) {
    setCategory(id);
    setFilters(blank);
    const url = new URL(location.href);
    if (id) url.searchParams.set("category", id);
    else url.searchParams.delete("category");
    history.replaceState(null, "", url);
    document.querySelector(".designs")?.scrollIntoView();
  }
  const group = items.filter((i) => !category || i.category === category);
  const results = group.filter((i) =>
    keys.every(
      (k) =>
        !filters[k] ||
        (k === "colours"
          ? i.colours.includes(filters[k])
          : i[k] === filters[k]),
    ),
  );
  const similar = selected
    ? items
        .filter(
          (i) =>
            i.code !== selected.code &&
            (i.category === selected.category ||
              i.garment === selected.garment),
        )
        .sort(
          (a, b) =>
            Number(b.category === selected.category) -
            Number(a.category === selected.category),
        )
        .slice(0, 3)
    : [];
  return (
    <>
      <div className="filters">
        {categories.map(([label, id]) => (
          <button
            key={id}
            aria-pressed={id === category}
            onClick={() => change(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="facets">
        {keys.map((k) => (
          <label key={k}>
            {fields[k]}
            <select
              value={filters[k]}
              onChange={(e) => {
                setFilters({ ...filters, [k]: e.target.value });
              }}
            >
              <option value="">All</option>
              {[...new Set(group.flatMap((i) => i[k]).filter(Boolean))]
                .sort()
                .map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
            </select>
          </label>
        ))}
      </div>
      <div className="row-heading my-5 text-base">
        <span aria-live="polite">{results.length} designs</span>
        <button className="underline" onClick={() => change("")}>
          Reset filters
        </button>
      </div>
      {missing && (
        <p role="status">
          This design is unavailable. Browse the current collection below.
        </p>
      )}
      {!results.length && (
        <div className="py-8 text-center" role="status">
          <p>{items.length ? "No designs match these filters." : "No designs are available right now."}</p>
          {items.length ? (
            <button className="text-link" onClick={() => change("")}>Show all designs</button>
          ) : <a className="text-link" href="/contact/#booking">Ask about a garment</a>}
        </div>
      )}
      <div className="masonry">
        {results.map((item) => (
          <article key={item.code}>
            <button
              className="block w-full cursor-zoom-in"
              onClick={() => show(item)}
            >
              <Media item={item} />
            </button>
            <div>
              <span className="capitalize">{item.garment}</span>
              <button
                aria-label={"Enquire about " + item.alt}
                onClick={() => show(item)}
              >
                Enquire ↗
              </button>
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="design-view"
        aria-label="Design preview"
        onClose={() => {
          select(null);
          const url = new URL(location.href);
          url.searchParams.delete("design");
          history.replaceState(null, "", url);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {selected && (
          <div>
            <button
              className="close-look"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            <div className="large-look">
              <Media item={selected} large />
            </div>
            <div className="look-info">
              <div className="eyebrow">
                {selected.garment} · Style reference
              </div>
              <h2>{selected.alt}</h2>
              <p className="mt-3 capitalize">
                {[selected.pattern, ...selected.colours, selected.combination]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <h3 className="mt-7 mb-3">Enquire on WhatsApp</h3>
              <form
                action="/gallery/enquire/"
                target="_blank"
                method="post"
                rel="noopener"
              >
                <input name="wear" type="hidden" value={selected.garment} />
                {contacts.map((c) => (
                  <button
                    key={c.name}
                    className="cta"
                    name="recipient"
                    value={c.name}
                  >
                    <MessageCircle size={18} />
                    {c.name} · {c.phone}
                  </button>
                ))}
              </form>
              <a
                className="inline-block mt-5 underline"
                href={`/contact/?wear=${encodeURIComponent(selected.garment)}#booking`}
              >
                Enquire or request a fitting
              </a>
              {similar.length > 0 && (
                <>
                  <h3 className="mt-8 mb-3">Similar designs</h3>
                  <div className="similar">
                    {similar.map((i) => (
                      <button key={i.code} onClick={() => show(i)}>
                        <Media item={i} />
                        {i.garment}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
