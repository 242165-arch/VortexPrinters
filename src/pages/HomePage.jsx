import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { catalog, featuredSlugs, processSteps } from '../data/catalog';
import { revealStyle } from '../utils/animations';

function HomePage() {
  const featured = catalog.filter((item) => featuredSlugs.includes(item.slug));

  return (
    <>
      <section className="hero">
        <div data-reveal="up" className="reveal-on-scroll" style={revealStyle('none')}>
          <p className="eyebrow">Custom 3D printed goods</p>
          <h1>
            Built like studio pieces.
            <span>Printed for real use.</span>
          </h1>
          <p className="hero__lede">
            CustomDesigns makes desk objects, accessories, gaming gear, and
            prototypes with a sharper visual language than the usual hobby print
            shop template.
          </p>
          <div className="hero__actions">
            <Link className="button" to="/products">
              Explore Catalog
            </Link>
            <Link className="button button--ghost" to="/contact">
              Request a Quote
            </Link>
          </div>
          <ul className="hero__stats">
            <li>
              <strong>48h</strong>
              <span>typical concept reply</span>
            </li>
            <li>
              <strong>1-off</strong>
              <span>custom builds welcome</span>
            </li>
            <li>
              <strong>Small batch</strong>
              <span>runs for drops and events</span>
            </li>
          </ul>
        </div>

        <div data-reveal="up" className="hero__visual reveal-on-scroll" style={revealStyle('short')}>
          <div className="hero-panel hero-panel--primary">
            <img src="/img/stand.jpg" alt="CustomDesigns printed stand" />
          </div>
          <div
            data-reveal="right"
            className="hero-panel hero-panel--floating reveal-on-scroll"
            style={revealStyle('medium')}
          >
            <p>Current focus</p>
            <strong>Functional desk objects plus expressive gamer gear</strong>
          </div>
          <div className="hero-grid" aria-hidden="true" />
        </div>
      </section>

      <section data-reveal="fade" className="section reveal-on-scroll">
        <div className="section-heading">
          <p className="eyebrow">Featured builds</p>
          <h2>Three directions, one visual standard.</h2>
        </div>
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section data-reveal="fade" className="section section--band reveal-on-scroll">
        <div className="section-heading">
          <p className="eyebrow">Process</p>
          <h2>Fast enough for prototypes. Intentional enough for finished pieces.</h2>
        </div>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <article
              data-reveal="up"
              className="process-card reveal-on-scroll"
              key={step.title}
              style={revealStyle(index === 0 ? 'short' : index === 1 ? 'medium' : 'long')}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section data-reveal="fade" className="section split-callout reveal-on-scroll">
        <div data-reveal="left" className="reveal-on-scroll" style={revealStyle('short')}>
          <p className="eyebrow">Why this redesign matters</p>
          <h2>A storefront that now looks like a design studio instead of a class project.</h2>
        </div>
        <div data-reveal="right" className="callout-card reveal-on-scroll" style={revealStyle('medium')}>
          <p>
            The new React app gives you one system for layout, products, and
            inquiry flows. Adding another item is now a data update, not
            another full HTML page.
          </p>
          <Link className="button" to="/about">
            See the Studio
          </Link>
        </div>
      </section>
    </>
  );
}

export default HomePage;
