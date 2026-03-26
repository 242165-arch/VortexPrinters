import { Link } from 'react-router-dom';

function NotFoundPage({ standalone = false }) {
  const homeHref = './index.html';

  return (
    <section className="page-shell">
      <div className="section-heading">
        <p className="eyebrow">404</p>
        <h1>That route does not exist.</h1>
        {standalone ? (
          <a className="button" href={homeHref}>
            Return Home
          </a>
        ) : (
          <Link className="button" to="/">
            Return Home
          </Link>
        )}
      </div>
    </section>
  );
}

export default NotFoundPage;
