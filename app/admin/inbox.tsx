import { redirect } from "next/navigation";
import { owner } from "../database";
import type { Design } from "../catalog";
export type Filters = {
  tab?: string;
  day?: string;
  state?: string;
  page?: string;
  status?: string;
};
const states = {
  bookings: ["New", "Contacted", "Confirmed", "Closed"],
  design_enquiries: ["New", "Reviewed", "Closed"],
};
export default async function Inbox({
  filters,
  designs,
}: {
  filters: Filters;
  designs: Design[];
}) {
  const db = await owner();
  if (!db) return null;
  const booking = filters.tab === "bookings";
  const table = booking ? "bookings" : "design_enquiries";
  const options = states[table];
  const state = options.includes(filters.state || "") ? filters.state! : "";
  const day =
    /^\d{4}-\d\d-\d\d$/.test(filters.day || "") &&
    Number.isFinite(Date.parse(filters.day!))
      ? filters.day!
      : "";
  const page = Math.max(1, parseInt(filters.page || "1") || 1);
  const url = "/admin/?" + new URLSearchParams({ tab: table, day, state });
  let query = db
    .from(table)
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .order("id")
    .range((page - 1) * 20, page * 20 - 1);
  if (day) {
    const start = new Date(day + "T00:00:00+05:30").getTime();
    query = query
      .gte("created_at", new Date(start).toISOString())
      .lt("created_at", new Date(start + 86400000).toISOString());
  }
  if (state) query = query.eq("status", state);
  const { data, count, error } = await query;
  async function change(form: FormData) {
    "use server";
    const client = await owner();
    const status = String(form.get("status"));
    if (!client || !states[table].includes(status))
      redirect("/admin/?status=denied");
    const result = await client
      .from(table)
      .update({ status })
      .eq("id", String(form.get("id")))
      .select("id")
      .single();
    redirect(
      url + "&page=" + page + "&status=" + (result.error ? "failed" : "saved"),
    );
  }
  return (
    <div className="workspace">
      <div className="tools">
        <a href="/admin/">Gallery & categories</a>
        <a
          href="/admin/?tab=bookings"
          aria-current={booking ? "page" : undefined}
        >
          Bookings
        </a>
        <a
          href="/admin/?tab=design_enquiries"
          aria-current={!booking ? "page" : undefined}
        >
          Enquiries
        </a>
      </div>
      <div>
        <h2>
          {booking ? "Bookings" : "WhatsApp enquiries"}{" "}
          {count !== null && "· " + count}
        </h2>
        {!booking && (
          <p>
            These clicks show who customers chose to contact. WhatsApp delivery
            is unknown.
          </p>
        )}
        <form className="filters" action="/admin/">
          <input type="hidden" name="tab" value={table} />
          <label>
            Received (IST)
            <input type="date" name="day" defaultValue={day} />
          </label>
          <label>
            Status
            <select name="state" defaultValue={state}>
              <option value="">All</option>
              {options.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <button className="cta">Filter</button>
          <a href={"/admin/?tab=" + table}>Reset</a>
        </form>
        {error ? (
          <p role="alert">
            Couldn’t load records. Check the Phase 7 database setup.
          </p>
        ) : !data?.length ? (
          <p>No matching records.</p>
        ) : (
          data.map((row) => {
            const design = designs.find((d) => d.id === row.design_id);
            return (
              <article className="request" key={row.id}>
                <div>
                  {design?.src &&
                    (design.video ? (
                      <video
                        muted
                        playsInline
                        preload="metadata"
                        src={design.src + "#t=0.1"}
                      />
                    ) : (
                      <img alt={design.alt} src={design.src} loading="lazy" />
                    ))}
                  <strong>
                    {row.garment || design?.garment || "Reference"}
                  </strong>
                </div>
                <div>
                  <small>
                    {new Date(row.created_at).toLocaleString("en-IN", {
                      timeZone: "Asia/Kolkata",
                    })}{" "}
                    IST
                  </small>
                  {booking ? (
                    <>
                      <h3>{row.customer}</h3>
                      <a className="underline" href={"tel:+91" + row.mobile}>
                        {row.mobile}
                      </a>
                      <p>
                        {row.garment} · Required {row.required_date}
                      </p>
                      <p>{row.message}</p>
                    </>
                  ) : (
                    <h3>{row.recipient}</h3>
                  )}
                </div>
                <form action={change}>
                  <input type="hidden" name="id" value={row.id} />
                  <label>
                    Status
                    <select name="status" defaultValue={row.status}>
                      {options.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                  <button className="cta">Save</button>
                </form>
              </article>
            );
          })
        )}
        {page > 1 && <a href={url + "&page=" + (page - 1)}>← Previous </a>}
        {(count || 0) > page * 20 && (
          <a href={url + "&page=" + (page + 1)}>Next →</a>
        )}
      </div>
    </div>
  );
}
