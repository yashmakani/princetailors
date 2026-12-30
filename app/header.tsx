"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { services, pages } from "./site";

export default function Header() {
  const path = usePathname();
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  function close() {
    setMobile(false);
    setExpanded(false);
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);

  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (expanded) {
          setExpanded(false);
          toggle.current?.focus();
        } else if (mobile) {
          close();
          menu.current?.focus();
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      <div className="wrap flex items-center justify-between">
        <a href="/">
          <Image
            priority
            src="/images/brand/A-Prince-Tailors-Primary-logo.svg"
            width={150}
            height={70}
            alt="A. Prince Tailors"
          />
        </a>
        <a className="mobile-visit lg:hidden" href="/contact/#booking">
          Enquire ↗
        </a>
        <button
          ref={menu}
          aria-label="Menu"
          aria-expanded={mobile}
          aria-controls="navigation"
          className="p-3 lg:hidden"
          onClick={() => (mobile ? close() : setMobile(true))}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          aria-label="Main"
          className={mobile ? "block" : "hidden lg:flex"}
        >
          <a aria-current={path === "/" ? "page" : undefined} href="/">
            Home
          </a>
          <div className="relative service-menu">
            <a
              href="/collections/"
              aria-current={path === "/collections/" ? "page" : undefined}
              data-current={services.some(([, url]) => url === path)}
            >
              Collections
            </a>
            <button
              aria-label="Show collections"
              ref={toggle}
              aria-expanded={expanded}
              aria-controls="collections"
              onClick={() => setExpanded(!expanded)}
            >
              <ChevronDown size={17} className={expanded ? "rotate-180" : ""} />
            </button>
            <div id="collections" hidden={!expanded}>
              {services.map(([label, url]) => (
                <a
                  key={url}
                  aria-current={path === url ? "page" : undefined}
                  href={url}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
          {pages.slice(1).map(([label, url]) => (
            <a
              key={url}
              aria-current={path === url ? "page" : undefined}
              href={url}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
