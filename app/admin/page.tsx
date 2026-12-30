import Inbox, { type Filters } from "./inbox";
import { catalog, configured, owner } from "../database";
import { login, logout } from "./actions";
import Manager from "./manager";
import "./admin.css";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Owner access | A. Prince Tailors",
  robots: { index: false, follow: false },
};
const messages: Record<string, string> = {
  denied: "Unable to verify owner access.",
  invalid: "Check your fields and file format. Files must be 20 MB or smaller.",
  saved: "Changes saved.",
  removed: "Removed.",
  missing: "This entry is no longer available.",
  inuse: "Move the linked designs before deleting this entry.",
  duplicate: "That name already exists.",
  failed: "Could not save. Check the connection and fields.",
  cleanup: "Storage cleanup failed. Check the designs bucket for unused files.",
};
export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<Filters>;
}) {
  const filters = await searchParams;
  const { status, tab } = filters;
  const db = await owner();
  const data = db ? await catalog(db).catch(() => null) : null;
  return (
    <section className="wrap studio">
      <div className="row-heading">
        <div>
          <div className="eyebrow">A. Prince Tailors</div>
          <h1>{db ? "Owner dashboard" : "Owner access"}</h1>
        </div>
        {db && (
          <form action={logout}>
            <button className="cta secondary">Sign out</button>
          </form>
        )}
      </div>
      {status && Object.hasOwn(messages, status) && (
        <p role="status">{messages[status]}</p>
      )}
      {db ? (
        tab === "bookings" || tab === "design_enquiries" ? (
          <Inbox designs={data?.designs || []} filters={filters} />
        ) : data ? (
          <Manager data={data} tab={tab} />
        ) : (
          <p>Library unavailable. Check the database and storage setup.</p>
        )
      ) : (
        <div className="access">
          <h2>Admin sign in</h2>
          {configured ? (
            <form action={login}>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="username"
                />
              </label>
              <label>
                Password
                <input
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                />
              </label>
              <button className="cta">Sign in</button>
            </form>
          ) : (
            <p>Owner sign-in is unavailable until Supabase is connected.</p>
          )}
        </div>
      )}
    </section>
  );
}
