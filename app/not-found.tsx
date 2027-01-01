export default function NotFound() {
  return (
    <section className="wrap prose-block">
      <div className="eyebrow">404 · A. Prince Tailors</div>
      <h1>We couldn’t find this page.</h1>
      <p>Explore the latest looks or ask us about a design you have in mind.</p>
      <div className="flex flex-wrap gap-4">
        <a className="cta" href="/gallery/">Browse the gallery</a>
        <a className="cta secondary" href="/contact/#booking">Enquire about a design</a>
      </div>
    </section>
  );
}
