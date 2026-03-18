import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="page-shell">
      <div className="section-heading">
        <p className="eyebrow">404</p>
        <h1>That route does not exist.</h1>
        <Link className="button" to="/">
          Return Home
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
