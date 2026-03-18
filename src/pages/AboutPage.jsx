function AboutPage() {
  return (
    <section data-reveal="fade" className="page-shell page-shell--about reveal-on-scroll">
      <div className="section-heading">
        <p className="eyebrow">Studio</p>
        <h1>CustomDesigns exists between prototype lab and visual brand shop.</h1>
        <p className="page-copy">
          The goal is simple: make printed products feel more intentional than
          generic marketplace uploads, without losing the speed that makes 3D
          printing useful.
        </p>
      </div>

      <div className="about-grid">
        <article data-reveal="up" className="about-card reveal-on-scroll">
          <h2>What we make</h2>
          <p>
            Functional prints, gamer gear, desk accessories, and custom pieces
            that need stronger form and better presence than off-the-shelf
            prints usually get.
          </p>
        </article>
        <article data-reveal="up" className="about-card reveal-on-scroll">
          <h2>How we work</h2>
          <p>
            We take rough concepts, references, or existing parts and turn them
            into practical prints with cleaner geometry and a more considered
            finish.
          </p>
        </article>
        <article data-reveal="up" className="about-card reveal-on-scroll">
          <h2>Why the storefront matters</h2>
          <p>
            Presentation changes trust. A site that looks deliberate sets the
            expectation that the object itself will feel deliberate too.
          </p>
        </article>
      </div>

      <div className="split-callout">
        <article data-reveal="right" className="callout-card reveal-on-scroll">
          <p className="eyebrow">Studio principles</p>
          <ul className="showcase-list">
            <li>Useful first, but never visually accidental</li>
            <li>Small-batch flexibility without cheap-looking presentation</li>
            <li>Built to start from a rough idea, not only finished CAD</li>
          </ul>
        </article>
        <article
          data-reveal="left"
          className="callout-card callout-card--accent reveal-on-scroll"
        >
          <p className="eyebrow">Best fit</p>
          <strong>Creators, desk setup enthusiasts, and teams who need short-run custom objects fast.</strong>
        </article>
      </div>
    </section>
  );
}

export default AboutPage;
