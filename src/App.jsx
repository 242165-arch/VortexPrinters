import { useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { initScrollReveal } from './utils/animations';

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
      <div className="site-noise" aria-hidden="true" />
      <header className="site-header">
        <NavLink className="brand-mark" to="/">
          <span className="brand-mark__badge">
            <img src="/img/logo.png" alt="CustomDesigns logo" />
          </span>
          <span>
            CustomDesigns
            <small>3D printed objects with a sharper point of view</small>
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
          className="button button--small button--ghost"
          to={detailSlug ? `/contact?product=${detailSlug}` : '/contact'}
        >
          Start a Build
        </NavLink>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div>
          <p className="eyebrow">CustomDesigns</p>
          <p className="footer-copy">
            Print-forward gear, prototypes, and desk objects designed to feel
            intentional in the hand and on the shelf.
          </p>
        </div>
        <div className="footer-links">
          <NavLink to="/products">Catalog</NavLink>
          <NavLink to="/about">Studio</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
      </footer>
    </div>
  );
}

export default App;
