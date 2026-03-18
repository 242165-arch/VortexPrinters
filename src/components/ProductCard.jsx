import { revealStyle } from '../utils/animations';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <article
      data-reveal="up"
      className="product-card reveal-on-scroll"
      style={revealStyle('short')}
    >
      <div className="product-card__media">
        <img src={product.image} alt={product.alt} loading="lazy" />
      </div>
      <div className="product-card__body">
        <div className="product-card__meta">
          <span>{product.category}</span>
          <span>{product.price}</span>
        </div>
        <h3>{product.name}</h3>
        <p>{product.blurb}</p>
        <Link className="button button--ghost" to={`/products/${product.slug}`}>
          View Build
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
