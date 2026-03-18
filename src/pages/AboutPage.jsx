function AboutPage() {
  return (
    <section className="page-shell">
      <div className="section-heading">
        <p className="eyebrow">Studio</p>
        <h1>CustomDesigns exists between prototype lab and visual brand shop.</h1>
      </div>

      <div className="about-grid">
        <article className="about-card">
          <h2>What we make</h2>
          <p>
            Functional prints, gamer gear, desk accessories, and custom pieces
            that need stronger form and better presence than off-the-shelf
            prints usually get.
          </p>
        </article>
        <article className="about-card">
          <h2>How we work</h2>
          <p>
            We take rough concepts, references, or existing parts and turn them
            into practical prints with cleaner geometry and a more considered
            finish.
          </p>
        </article>
        <article className="about-card">
          <h2>Why React now</h2>
          <p>
            The storefront is now component-based, easier to update, and
            consistent across every section. Products live in data instead of
            duplicated static markup.
          </p>
        </article>
      </div>
    </section>
  );
}

export default AboutPage;
