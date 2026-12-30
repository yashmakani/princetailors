"use client";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function SuitStudy() {
  return (
    <a className="hero-portrait" href="/suits-blazers/">
      <div
        className="suit-study"
        onPointerEnter={(event) => {
          const box = event.currentTarget;
          const img = box.querySelector("img");
          if (img)
            box.style.background = `url("${img.currentSrc}") center / contain no-repeat`;
        }}
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const box = event.currentTarget;
          const rect = box.getBoundingClientRect();
          box.style.setProperty("--x", event.clientX - rect.left + "px");
          box.style.setProperty("--y", event.clientY - rect.top + "px");
        }}
      >
        <Image
          src="/images/home/sketch-to-suit.png"
          alt="A tailor’s pencil pattern merging into a navy suit with a crimson silk tie"
          width={1190}
          height={1322}
          sizes="(min-width:1280px) 1024px,(min-width:768px) 80vw, 1px"
          loading="eager"
          fetchPriority="high"
        />
      </div>
      <span>
        Explore suits &amp; blazers <ArrowUpRight size={18} />
      </span>
    </a>
  );
}
