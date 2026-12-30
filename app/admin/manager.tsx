"use client";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import type { Catalog, Design, Group } from "../catalog";
import { mutate } from "./actions";
const tabs = {
  designs: "Gallery",
  categories: "Categories",
  types: "Garment types",
};
type Tab = keyof typeof tabs;
function Save() {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="cta">
      {pending ? "Saving…" : "Save"}
    </button>
  );
}
export default function Manager({
  data,
  tab,
}: {
  data: Catalog;
  tab?: string;
}) {
  const [section, setSection] = useState<Tab>(
    tab && Object.hasOwn(tabs, tab) ? (tab as Tab) : "designs",
  );
  const [edit, setEdit] = useState<Design | Group | null | undefined>();
  const [query, search] = useState("");
  const design = edit && "code" in edit ? edit : undefined;
  const entries = data[section].filter((row) =>
    ("code" in row ? row.title : row.name)
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const open = (entry: typeof edit) => {
    setEdit(entry);
    window.scrollTo(0, 0);
  };
  return (
    <div className="workspace">
      <div className="tools">
        {(Object.keys(tabs) as Tab[]).map((t) => (
          <button
            key={t}
            aria-pressed={t === section}
            onClick={() => {
              setSection(t);
              search("");
              open(undefined);
            }}
          >
            {tabs[t]} · {data[t].length}
          </button>
        ))}
        <a href="/admin/?tab=bookings">Bookings</a>
        <a href="/admin/?tab=design_enquiries">Enquiries</a>
      </div>
      <div>
        <div className="row-heading">
          <h2>{tabs[section]}</h2>
          <button
            className="cta"
            onClick={() => open(edit === undefined ? null : undefined)}
          >
            {edit === undefined ? "+ Add" : "Cancel"}
          </button>
        </div>
        {edit !== undefined ? (
          <form key={edit?.id || section} action={mutate} className="editor">
            <input type="hidden" name="action" value="save" />
            <input type="hidden" name="table" value={section} />
            <input type="hidden" name="id" value={edit?.id} />
            {section === "designs" ? (
              <>
                <label className="drop">
                  Photo or video
                  <input
                    name="media"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                    required={!edit}
                    onChange={(e) =>
                      e.target.setCustomValidity(
                        (e.target.files?.[0]?.size ?? 0) > 20971520
                          ? "Choose a file under 20 MB"
                          : "",
                      )
                    }
                  />
                  <small>
                    JPEG, PNG, WebP, MP4 or WebM · 20 MB maximum.{" "}
                    {edit && "Leave blank to keep the current file."}
                  </small>
                </label>
                {(
                  ["title", "alt", "colours", "pattern", "combination"] as const
                ).map((field) => (
                  <label key={field}>
                    {field === "alt" ? "Alt text" : field}
                    <input
                      name={field}
                      defaultValue={design?.[field]}
                      maxLength={250}
                      required={["title", "alt"].includes(field)}
                    />
                  </label>
                ))}
                {(["categories", "types"] as const).map((group) => (
                  <label key={group}>
                    {group === "categories" ? "Category" : "Type"}
                    <select
                      required
                      name={group === "categories" ? "category" : "garment"}
                      defaultValue={
                        group === "categories"
                          ? design?.category
                          : design?.garment
                      }
                    >
                      <option value="">Choose…</option>
                      {data[group].map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.name}
                          {g.hidden ? " (hidden)" : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </>
            ) : (
              <label>
                Name
                <input
                  name="name"
                  maxLength={80}
                  required
                  defaultValue={edit && "name" in edit ? edit.name : ""}
                />
              </label>
            )}
            <label>
              <input
                name="hidden"
                type="checkbox"
                defaultChecked={edit?.hidden}
              />{" "}
              Hidden
            </label>
            <Save />
          </form>
        ) : (
          <>
            <input
              aria-label="Search"
              type="search"
              placeholder="Search library"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            {!entries.length && <p>No matching entries.</p>}
            {entries.map((row) => (
              <div key={row.id} className="entry">
                {"code" in row ? (
                  <>
                    {row.video ? (
                      <video muted controls preload="metadata" src={row.src} />
                    ) : (
                      <img loading="lazy" src={row.src} alt={row.alt} />
                    )}
                    <div>
                      <strong>{row.title}</strong>
                      <br />
                      {row.garment}
                      {row.temporary && " · Check usage rights"}
                    </div>
                  </>
                ) : (
                  <strong>{row.name}</strong>
                )}
                <form
                  action={mutate}
                  onSubmit={(e) => {
                    if (
                      (e.nativeEvent as SubmitEvent).submitter?.getAttribute(
                        "value",
                      ) === "remove" &&
                      !confirm(
                        "Delete this entry and any uploaded file permanently?",
                      )
                    )
                      e.preventDefault();
                  }}
                >
                  <input type="hidden" name="table" value={section} />
                  <input type="hidden" name="id" value={row.id} />
                  <button type="button" onClick={() => open(row)}>
                    Edit
                  </button>
                  <button name="action" value="toggle">
                    {row.hidden ? "Show" : "Hide"}
                  </button>
                  <button name="action" value="remove">
                    Delete
                  </button>
                </form>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
