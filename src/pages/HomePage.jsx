import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { catalog, featuredSlugs, processSteps } from '../data/catalog';
import { revealStyle } from '../utils/animations';

const withBase = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\//, '')}`;

function HomePage() {
  const featured = catalog.filter((item) => featuredSlugs.includes(item.slug));

  return (
    <>
      <section className="hero">
        <div
          data-reveal="up"
          className="hero__copy reveal-on-scroll"
          style={revealStyle('none')}
        >
          <p className="eyebrow">Custom 3D printed goods</p>
          <h1>
            Built like studio pieces.
            <span>Printed for real use.</span>
          </h1>
          <p className="hero__lede">
            CustomDesigns makes desk objects, accessories, gaming gear, and
            prototypes with stronger shape, cleaner finish, and a storefront
            experience that feels closer to a design studio than a hobby page.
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
              <span>typical reply window</span>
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

        <div
          data-reveal="left"
          className="hero__visual reveal-on-scroll"
          style={revealStyle('short')}
        >
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-panel hero-panel--primary">
            <img
              src={withBase('/img/acessesories.png')}
              alt="CustomDesigns printed accessories"
            />
          </div>
          <div className="hero-panel hero-panel--secondary">
            <img src={withBase('/img/stand.png')} alt="3D printed desk stand detail" />
          </div>
          <div className="hero-panel hero-panel--floating">
            <p>Current focus</p>
            <strong>Functional desk objects plus expressive gamer gear</strong>
          </div>
        </div>
      </section>

      <section data-reveal="fade" className="section section--metrics reveal-on-scroll">
        <div className="feature-strip">
          <article className="feature-strip__item">
            <span>01</span>
            <h2>Designed to look intentional on a desk, shelf, or stream setup.</h2>
          </article>
          <article className="feature-strip__item">
            <span>02</span>
            <h2>Flexible enough for quick prototypes and polished enough for repeat orders.</h2>
          </article>
          <article className="feature-strip__item">
            <span>03</span>
            <h2>Catalog pieces are just starting points for custom size, color, and branding.</h2>
          </article>
        </div>
      </section>

      <section data-reveal="fade" className="section reveal-on-scroll">
        <div className="section-heading">
          <p className="eyebrow">Featured builds</p>
          <h2>Three directions, one visual standard.</h2>
          <p className="page-copy">
            The catalog mixes desk utility, tactile accessories, and visually
            louder gaming pieces, but the common thread is finish quality and
            form that feels considered.
          </p>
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

      <section className="section section--showcase">
        <div
          data-reveal="right"
          className="showcase-copy reveal-on-scroll"
          style={revealStyle('short')}
        >
          <p className="eyebrow">Why it feels different</p>
          <h2>Most print shops show files. This one presents products.</h2>
          <p className="page-copy">
            Better framing changes how custom work is perceived. A stronger
            storefront makes prototypes feel credible and finished objects feel
            worth ordering.
          </p>
          <Link className="button" to="/about">
            See the Studio
          </Link>
        </div>
        <div
          data-reveal="left"
          className="showcase-stack reveal-on-scroll"
          style={revealStyle('medium')}
        >
          <article className="callout-card callout-card--large">
            <p className="eyebrow">Use cases</p>
            <ul className="showcase-list">
              <li>Desk accessories that actually look display-worthy</li>
              <li>Prototype parts that need fast iteration and clean dimensions</li>
              <li>Streamer and gaming pieces with a more expressive silhouette</li>
            </ul>
          </article>
          <article className="callout-card callout-card--accent">
            <p className="eyebrow">Order modes</p>
            <strong>Single commissions, small runs, and productized customs.</strong>
          </article>
        </div>
      </section>
    </>
  );
}

export default HomePage;
