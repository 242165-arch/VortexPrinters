import React from 'react';
import ReactDOM from 'react-dom/client';
import NotFoundPage from './pages/NotFoundPage';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div className="site-shell">
      <div className="site-orb site-orb--one" aria-hidden="true" />
      <div className="site-orb site-orb--two" aria-hidden="true" />
      <div className="site-noise" aria-hidden="true" />
      <NotFoundPage standalone />
    </div>
  </React.StrictMode>,
);
