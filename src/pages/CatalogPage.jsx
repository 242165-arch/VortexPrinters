import ProductCard from '../components/ProductCard';
import { catalog } from '../data/catalog';

function CatalogPage() {
  return (
    <section data-reveal="fade" className="page-shell reveal-on-scroll">
      <div className="section-heading">
        <p className="eyebrow">Catalog</p>
        <h1>Products and request-ready concepts.</h1>
        <p className="page-copy">
          Every item here can be tuned for color, dimensions, or branding. Use
          a product page to start with a specific object, or jump straight to
          contact for a custom request.
        </p>
      </div>
      <div className="product-grid">
        {catalog.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}

export default CatalogPage;
