"use client";
import Script from "next/script";
import { useState, useEffect } from "react";
export default function Analytics({ id }: { id: string }) {
  const [choice, setChoice] = useState<string | null>(null);
  useEffect(() => {
    try {
      setChoice(localStorage.getItem("analytics") || "ask");
    } catch {
      setChoice("off");
    }
  }, []);
  function choose(value: string) {
    try {
      localStorage.setItem("analytics", value);
    } catch {}
    setChoice(value);
    if (choice === "on") location.reload();
  }
  return (
    <div className="wrap py-5 text-sm">
      {choice === "ask" ? (
        <div className="flex flex-wrap items-center gap-4">
          Allow Google Analytics cookies to measure visits to this website?
          <button className="underline" onClick={() => choose("on")}>
            Allow
          </button>
          <button className="underline" onClick={() => choose("off")}>
            Decline
          </button>
        </div>
      ) : (
        choice && (
          <button className="underline" onClick={() => choose("ask")}>
            Analytics preferences
          </button>
        )
      )}
      {choice === "on" && (
        <>
          <Script src={"https://www.googletagmanager.com/gtag/js?id=" + id} />
          <Script id="ga-init">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}</Script>
        </>
      )}
    </div>
  );
}
