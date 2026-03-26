import { useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { initScrollReveal } from './utils/animations';

const withBase = (path) => `${import.meta.env.BASE_URL}${String(path).replace(/^\//, '')}`;

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Catalog' },
  { to: '/about', label: 'Studio' },
  { to: '/contact', label: 'Contact' },
];

function App() {
  const location = useLocation();
  const detailSlug = location.pathname.startsWith('/products/')
    ? location.pathname.split('/').pop()
    : null;

  useEffect(() => {
    const teardown = initScrollReveal();
    return teardown;
  }, [location.pathname, location.search]);

  return (
    <div className="site-shell">
      <div className="site-orb site-orb--one" aria-hidden="true" />
      <div className="site-orb site-orb--two" aria-hidden="true" />
      <div className="site-noise" aria-hidden="true" />
      <header className="site-header">
        <div className="site-header__topline">
          <p>Custom 3D objects for desks, drops, and prototypes</p>
          <span>Based online, shipping custom builds</span>
        </div>
        <div className="site-header__bar">
          <NavLink className="brand-mark" to="/">
            <span className="brand-mark__badge">
              <img src={withBase('/img/logo.png')} alt="CustomDesigns logo" />
            </span>
            <span>
              CustomDesigns
              <small>Sharper printed goods with real-world utility</small>
            </span>
          </NavLink>

          <nav className="site-nav" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `site-nav__link${isActive ? ' is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <NavLink
            className="button button--small"
            to={detailSlug ? `/contact?product=${detailSlug}` : '/contact'}
          >
            Start a Build
          </NavLink>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer__lead">
          <p className="eyebrow">CustomDesigns</p>
          <h2>Not a hobby-shop template. A small product studio with a printer.</h2>
          <p className="footer-copy">
            Functional objects, expressive accessories, and fast-turn prototypes
            with a cleaner visual standard than the usual print catalog.
          </p>
        </div>
        <div className="site-footer__meta">
          <div className="footer-links">
            <NavLink to="/products">Catalog</NavLink>
            <NavLink to="/about">Studio</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
          <p className="footer-note">Built for custom orders, one-offs, and short runs.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
