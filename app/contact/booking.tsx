"use client";
import { useState, useEffect } from "react";
import "./booking.css";
import { contacts } from "../site";
const garments = [
  "Shirt",
  "Trousers",
  "Suit",
  "Blazer",
  "Overshirt",
  "Jacket",
  "Kurta",
  "Dhoti",
  "Koti",
  "Jodhpuri",
  "Sherwani",
  "Corporate uniforms",
  "Traditional wear",
  "Formal wear",
  "Casual wear",
  "Other",
];
export default function Booking() {
  const [wear, setWear] = useState(""),
    [idea, setIdea] = useState(""),
    [appointment, setAppointment] = useState(false),
    [pending, busy] = useState(false),
    [error, report] = useState(""),
    [saved, finish] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const type = params.get("wear")?.slice(0, 60) || "";
    setWear(
      garments.find((g) => g.toLowerCase() === type.toLowerCase()) || type,
    );
    setIdea(params.get("idea")?.slice(0, 600) || "");
  }, []);
  const options =
    wear && !garments.includes(wear) ? [wear, ...garments] : garments;
  return (
    <section id="booking" className="wrap booking">
      <div>
        <div className="eyebrow">A. Prince Tailors · Ahmedabad</div>
        <h2>
          {appointment ? "Request a fitting" : "What would you like to wear?"}
        </h2>
        <p>
          {appointment
            ? "Tell us when you need your garment. We’ll confirm your visit and delivery timing separately."
            : "Choose a garment and ask about fabrics, colours or stitching on WhatsApp. You can also request a showroom fitting."}
        </p>
        <p>
          Stitching generally takes 5–7 working days, depending on the garment.
        </p>
      </div>
      {saved ? (
        <div role="status">
          <h3>Request received</h3>
          <p>
            Your visit is pending confirmation. Please keep your phone handy.
          </p>
        </div>
      ) : (
        <form
          method="post"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!appointment || pending) return;
            busy(true);
            report("");
            try {
              const response = await fetch("/contact/request/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(
                  Object.fromEntries(new FormData(e.currentTarget)),
                ),
              });
              const result = await response.json();
              if (result.saved) finish(true);
              else report(result.message);
            } catch {
              report(
                "Connection interrupted. Please call the showroom to check your request.",
              );
            } finally {
              busy(false);
            }
          }}
        >
          <input hidden tabIndex={-1} autoComplete="off" name="website" />
          <div className="wide modes">
            {["Enquire", "Request a fitting"].map((label, i) => (
              <button
                type="button"
                key={label}
                aria-pressed={appointment === Boolean(i)}
                onClick={() => {
                  setAppointment(Boolean(i));
                  report("");
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <label className="wide">
            Type of wear
            <select
              required
              name="item"
              value={wear}
              onChange={(e) => setWear(e.target.value)}
            >
              <option value="">Choose a garment</option>
              {options.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          {appointment && (
            <>
              <label>
                Name
                <input
                  name="person"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={80}
                />
              </label>
              <label>
                Mobile number
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+91"
                  required
                  maxLength={20}
                />
              </label>
              <label>
                Required date
                <input
                  type="date"
                  name="needed"
                  required
                  min={new Date().toLocaleDateString("sv-SE", {
                    timeZone: "Asia/Kolkata",
                  })}
                />
              </label>
            </>
          )}{" "}
          <label className="wide">
            Message (optional)
            <textarea
              rows={3}
              name="note"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              maxLength={600}
              placeholder="Occasion, preferred colours or fit details"
            />
          </label>
          {!appointment ? (
            <>
              <small className="wide">
                Choose a garment to prepare a WhatsApp message. Review it before
                sending.
              </small>
              {contacts.map((c) => (
                <a
                  key={c.name}
                  className="cta wide"
                  aria-disabled={!wear}
                  onClick={() => {
                    if (wear)
                      navigator.sendBeacon(
                        "/gallery/enquire/",
                        new URLSearchParams({
                          wear,
                          recipient: c.name,
                          track: "1",
                        }),
                      );
                  }}
                  href={
                    wear
                      ? "https://wa.me/91" +
                        c.phone.replaceAll(" ", "") +
                        "?text=" +
                        encodeURIComponent(
                          "Hello " +
                            c.name +
                            ", I’d like to enquire about " +
                            wear +
                            ". " +
                            idea,
                        )
                      : undefined
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp {c.name} · {c.phone}
                </a>
              ))}
            </>
          ) : (
            <>
              <small className="wide">
                We store these details so the showroom owner can contact you
                about your fitting. Please leave out sensitive information.
              </small>
              {error && (
                <strong className="wide" role="alert">
                  {error}
                </strong>
              )}
              <button className="cta wide" disabled={pending}>
                {pending ? "Sending…" : "Request appointment"}
              </button>
            </>
          )}
        </form>
      )}
    </section>
  );
}
