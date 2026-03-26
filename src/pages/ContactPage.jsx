import { Link, useSearchParams } from 'react-router-dom';
import { catalog } from '../data/catalog';

function ContactPage() {
  const [searchParams] = useSearchParams();
  const selectedSlug = searchParams.get('product');
  const selectedProduct = catalog.find((item) => item.slug === selectedSlug);

  return (
    <section data-reveal="fade" className="page-shell contact-layout reveal-on-scroll">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h1>Start with a product, a sketch, or just a rough idea.</h1>
        <p className="page-copy">
          Use the form for custom requests and quote conversations. If you came
          from a specific product page, that context is already noted.
        </p>
      </div>

      <div className="contact-grid">
        <div data-reveal="up" className="contact-panel reveal-on-scroll">
          <p className="eyebrow">Inquiry form</p>
          {selectedProduct ? (
            <p className="contact-note">
              Selected product: <strong>{selectedProduct.name}</strong>
            </p>
          ) : null}

          <form
            className="contact-form"
            action="https://formspree.io/f/mreagper"
            method="POST"
          >
            <input
              type="hidden"
              name="selected_product"
              value={selectedProduct?.name ?? 'General custom request'}
            />
            <label>
              Name
              <input type="text" name="name" required />
            </label>
            <label>
              Email
              <input type="email" name="email" required />
            </label>
            <label>
              Project type
              <input
                type="text"
                name="subject"
                defaultValue={selectedProduct?.name ?? ''}
                placeholder="Custom fidget, prototype part, desk stand..."
                required
              />
            </label>
            <label>
              Details
              <textarea
                name="message"
                rows="6"
                placeholder="Tell us what it should do, how it should look, and any target size or deadline."
                required
              />
            </label>
            <button className="button" type="submit">
              Send Inquiry
            </button>
          </form>
        </div>

        <aside data-reveal="left" className="contact-panel section--band reveal-on-scroll">
          <p className="eyebrow">Direct line</p>
          <a className="contact-link" href="mailto:mohandivit@gmail.com">
            mohandivit@gmail.com
          </a>
          <div>
            <span className="eyebrow">Tech support</span>
            <a className="contact-link" href="mailto:gamingboi7654@gmail.com">
              gamingboi7654@gmail.com
            </a>
          </div>
          <p className="page-copy">
            Prefer to browse first? The product catalog gives you a faster
            starting point for common build types.
          </p>
          <div className="contact-highlights">
            <div>
              <span>Typical response</span>
              <strong>Within 48 hours</strong>
            </div>
            <div>
              <span>Good inputs</span>
              <strong>Sketches, links, measurements, rough references</strong>
            </div>
          </div>
          <Link className="button button--ghost" to="/products">
            Open Catalog
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default ContactPage;
