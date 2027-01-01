import { origin, live, Business } from "./seo";
import Analytics from "./analytics";
const ga = process.env.GA_MEASUREMENT_ID;
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import localFont from "next/font/local";
import "./globals.css";
import "./finish.css";
import "./individual.css";
import Header from "./header";
import { services, pages, ContactLinks } from "./site";

const brandFont = localFont({
  src: "../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2",
  display: "swap",
  weight: "200 800",
  variable: "--brand-type",
});

export const metadata = {
  metadataBase: origin,
  robots: { index: live, follow: live },
  icons: { icon: "/images/brand/A-Prince-App-icon-navy.png" },
};

function Footer() {
  return (
    <footer>
      <div className="wrap grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.2fr_.8fr_1fr_1.4fr]">
        <a href="/" className="self-start">
          <Image
            src="/images/brand/A-Prince-Tailors-Reversed-white-on-dark.svg"
            alt="A. Prince Tailors"
            width={190}
            height={89}
          />
        </a>
        <div>
          <h3>Explore</h3>
          <a href="/">Home</a>
          {pages.map(([label, url]) => (
            <a key={url} href={url}>
              {label}
            </a>
          ))}
        </div>
        <div>
          <h3>Tailoring</h3>
          {services.map(([label, url]) => (
            <a key={url} href={url}>
              {label}
            </a>
          ))}
        </div>
        <div>
          <h3>Contact</h3>
          <address className="not-italic">
            2/30 Hariomnagar, Sola Road, Naranpura, Ahmedabad 380063
          </address>
          <a
            className="underline underline-offset-4"
            href="https://maps.app.goo.gl/dzzSbMxmcxZFRr7R9"
          >
            Get directions <ArrowUpRight size={17} />
          </a>
          <p className="my-3">Monday to Saturday, 9 AM to 9 PM</p>
          <ContactLinks />
        </div>
      </div>
    </footer>
  );
}

function ContactPickers() {
  return (
    <>
      {["whatsapp", "call"].map((id) => (
        <div popover="auto" id={id} key={id}>
          <button
            className="float-right text-2xl w-10"
            aria-label="Close"
            popoverTarget={id}
            popoverTargetAction="hide"
          >
            ×
          </button>
          <h3>{id === "call" ? "Call Us" : "WhatsApp Us"}</h3>
          <ContactLinks whatsapp={id === "whatsapp"} />
        </div>
      ))}
    </>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={brandFont.variable}>
      <body>
        <div className="site">
          <Business />
          <a href="#content" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main id="content">{children}</main>
          <Footer />
          {live && ga && /^G-[A-Z0-9]+$/.test(ga) && <Analytics id={ga} />}
        </div>
        <ContactPickers />
      </body>
    </html>
  );
}
