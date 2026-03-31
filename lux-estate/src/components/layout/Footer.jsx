import React from 'react';
import { Link } from 'react-router-dom';

const footerStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .footer-root {
    background: #0A0A0F;
    border-top: 1px solid rgba(201,169,110,0.15);
    font-family: 'DM Sans', sans-serif;
  }

  .footer-link {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.78rem;
    letter-spacing: 0.06em;
    color: rgba(255,255,255,0.38);
    text-decoration: none;
    transition: color 0.25s ease;
    display: inline-block;
  }
  .footer-link:hover { color: #C9A96E; }

  .footer-heading {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #C9A96E;
    margin-bottom: 1.2rem;
    font-weight: 500;
  }

  .social-btn {
    width: 36px; height: 36px;
    border: 1px solid rgba(201,169,110,0.2);
    display: flex; align-items: center; justify-content: center;
    color: rgba(255,255,255,0.35);
    transition: all 0.3s ease;
    cursor: pointer;
    text-decoration: none;
    flex-shrink: 0;
  }
  .social-btn:hover {
    border-color: rgba(201,169,110,0.6);
    color: #C9A96E;
    background: rgba(201,169,110,0.07);
  }

  .footer-divider {
    border: none;
    border-top: 1px solid rgba(201,169,110,0.1);
    margin: 0;
  }
`;

const Footer = () => {
  const quickLinks = [
    { to: '/', label: 'Home' },
    { to: '/properties', label: 'Properties' },
    { to: '/favorites', label: 'Favourites' },
    { to: '/contact', label: 'Contact' },
  ];

  const contactInfo = [
    '123 Real Estate Street',
    'Mumbai, India 400001',
    '+91 1234567890',
    'info@estatehub.com',
  ];

  const socials = [
    {
      label: 'Facebook',
      path: 'M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879v-6.99h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.99C18.343 21.128 22 16.991 22 12z',
    },
    {
      label: 'Twitter',
      path: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.913-12.05c0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z',
    },
    {
      label: 'Instagram',
      path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z',
    },
  ];

  return (
    <>
      <style>{footerStyles}</style>

      <footer className="footer-root">
        <div className="container-custom" style={{ padding: '4rem 0 0' }}>

          {/* ── Top grid ─────────────────────────────────────────── */}
          <div
            className="grid grid-cols-1 md:grid-cols-4"
            style={{ gap: '2.5rem', paddingBottom: '3.5rem' }}
          >

            {/* Brand */}
            <div>
              {/* Logo */}
              <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'baseline', gap: 1, marginBottom: '1rem' }}>
                <span
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.7rem',
                    fontWeight: 300,
                    color: '#C9A96E',
                    fontStyle: 'italic',
                    lineHeight: 1,
                  }}
                >
                  Estate
                </span>
                <span
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: '1.7rem',
                    fontWeight: 300,
                    color: '#fff',
                    lineHeight: 1,
                  }}
                >
                  Hub
                </span>
              </Link>

              {/* Divider */}
              <div style={{ width: 32, height: 1, background: 'linear-gradient(to right, #C9A96E, transparent)', marginBottom: '1rem' }} />

              <p
                style={{
                  fontSize: '0.8rem',
                  color: 'rgba(255,255,255,0.32)',
                  lineHeight: 1.8,
                  fontWeight: 300,
                  maxWidth: 230,
                }}
              >
                Curated residences and commercial spaces for those who seek excellence in every detail.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <p className="footer-heading">Navigation</p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', listStyle: 'none', padding: 0, margin: 0 }}>
                {quickLinks.map(({ to, label }) => (
                  <li key={to}>
                    <Link to={to} className="footer-link">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="footer-heading">Contact</p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', listStyle: 'none', padding: 0, margin: 0 }}>
                {contactInfo.map((line, i) => (
                  <li
                    key={i}
                    style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.32)', letterSpacing: '0.03em', lineHeight: 1.5 }}
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <p className="footer-heading">Follow Us</p>
              <div style={{ display: 'flex', gap: 10 }}>
                {socials.map(({ label, path }) => (
                  <a key={label} href="#" className="social-btn" aria-label={label}>
                    <svg style={{ width: 15, height: 15 }} fill="currentColor" viewBox="0 0 24 24">
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>

              {/* Newsletter hint */}
              <div style={{ marginTop: '1.8rem' }}>
                <p style={{ fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(201,169,110,0.5)', marginBottom: '0.6rem' }}>
                  Newsletter
                </p>
                <div style={{ display: 'flex', gap: 0 }}>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    style={{
                      flex: 1,
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(201,169,110,0.2)',
                      borderRight: 'none',
                      padding: '0.5rem 0.8rem',
                      fontSize: '0.75rem',
                      color: '#fff',
                      fontFamily: 'DM Sans, sans-serif',
                      outline: 'none',
                    }}
                  />
                  <button
                    style={{
                      background: 'linear-gradient(135deg,#9B7A42,#C9A96E)',
                      border: 'none',
                      padding: '0.5rem 0.9rem',
                      cursor: 'pointer',
                      color: '#0A0A0F',
                      fontSize: '0.65rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      fontFamily: 'DM Sans,sans-serif',
                      fontWeight: 500,
                    }}
                  >
                    Join
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── Bottom bar ───────────────────────────────────────── */}
          <hr className="footer-divider" />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
              padding: '1.4rem 0',
            }}
          >
            <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.22)', letterSpacing: '0.06em', margin: 0 }}>
              © 2024 EstateHub. All rights reserved.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              {['Privacy Policy', 'Terms of Service'].map((t) => (
                <a
                  key={t}
                  href="#"
                  style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.22)', letterSpacing: '0.06em', textDecoration: 'none', transition: 'color 0.25s' }}
                  onMouseEnter={(e) => (e.target.style.color = '#C9A96E')}
                  onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.22)')}
                >
                  {t}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;