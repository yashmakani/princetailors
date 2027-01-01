"use client";

export default function PageError({ reset }: { reset: () => void }) {
  return (
    <section className="wrap prose-block" role="alert">
      <h1>This page couldn’t load.</h1>
      <p>Try again or contact the showroom for help.</p>
      <div className="flex flex-wrap gap-4">
        <button className="cta" onClick={reset}>Try again</button>
        <a className="cta secondary" href="/contact/">Contact the showroom</a>
      </div>
    </section>
  );
}
