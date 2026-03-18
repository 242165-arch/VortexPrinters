import { Link, useParams } from 'react-router-dom';
import { catalog } from '../data/catalog';

function ProductPage() {
  const { slug } = useParams();
  const product = catalog.find((item) => item.slug === slug);

  if (!product) {
    return (
      <section className="page-shell">
        <div className="section-heading">
          <p className="eyebrow">Missing product</p>
          <h1>That build is not in the catalog.</h1>
          <Link className="button" to="/products">
            Back to Catalog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section data-reveal="fade" className="page-shell product-detail reveal-on-scroll">
      <div data-reveal="right" className="product-detail__media reveal-on-scroll">
        <img src={product.image} alt={product.alt} />
        <div className="product-detail__badge">
          <span>Customizable</span>
          <strong>Colors, sizing, and branding available</strong>
        </div>
      </div>
      <div data-reveal="left" className="product-detail__content reveal-on-scroll">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="product-detail__lede">{product.description}</p>

        <div className="detail-metrics">
          <div>
            <span>Starting point</span>
            <strong>{product.price}</strong>
          </div>
          <div>
            <span>Lead time</span>
            <strong>{product.leadTime}</strong>
          </div>
        </div>

        <ul className="spec-list">
          {product.specs.map((spec) => (
            <li key={spec}>{spec}</li>
          ))}
        </ul>

        <div className="hero__actions">
          <Link className="button" to={`/contact?product=${product.slug}`}>
            Request This Build
          </Link>
          <Link className="button button--ghost" to="/products">
            Browse More
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductPage;
