import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useFavorites } from '../../context/FavoritesContext';

const navStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .nav-root {
    position: sticky;
    top: 0;
    z-index: 50;
    font-family: 'DM Sans', sans-serif;
    transition: background 0.4s ease, border-color 0.4s ease;
  }
  .nav-root.scrolled {
    background: rgba(10,10,15,0.97);
    border-bottom: 1px solid rgba(201,169,110,0.18);
    backdrop-filter: blur(12px);
  }
  .nav-root.top {
    background: rgba(10,10,15,0.85);
    border-bottom: 1px solid rgba(201,169,110,0.08);
    backdrop-filter: blur(8px);
  }

  .nav-link {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.72rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.55);
    transition: color 0.25s ease;
    position: relative;
    padding-bottom: 2px;
  }
  .nav-link::after {
    content: '';
    position: absolute;
    bottom: -2px; left: 0;
    width: 0; height: 1px;
    background: #C9A96E;
    transition: width 0.3s ease;
  }
  .nav-link:hover,
  .nav-link.active {
    color: #C9A96E;
  }
  .nav-link:hover::after,
  .nav-link.active::after {
    width: 100%;
  }

  .nav-btn-ghost {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    padding: 0.5rem 1.4rem;
    border: 1px solid rgba(201,169,110,0.45);
    color: #C9A96E;
    background: transparent;
    transition: all 0.3s ease;
    cursor: pointer;
    display: inline-block;
  }
  .nav-btn-ghost:hover {
    background: rgba(201,169,110,0.1);
    border-color: #C9A96E;
    color: #E8D5B0;
  }

  .nav-btn-gold {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    padding: 0.5rem 1.4rem;
    background: linear-gradient(135deg, #9B7A42, #C9A96E, #E8D5B0);
    color: #0A0A0F;
    border: none;
    transition: all 0.3s ease;
    cursor: pointer;
    display: inline-block;
    font-weight: 500;
  }
  .nav-btn-gold:hover {
    opacity: 0.88;
  }

  .fav-badge {
    position: absolute;
    top: -8px; right: -10px;
    width: 16px; height: 16px;
    border-radius: 50%;
    background: linear-gradient(135deg, #9B7A42, #C9A96E);
    color: #0A0A0F;
    font-size: 0.6rem;
    font-weight: 600;
    display: flex; align-items: center; justify-content: center;
  }

  .mobile-menu {
    background: rgba(10,10,15,0.98);
    border-top: 1px solid rgba(201,169,110,0.12);
    animation: slideDown 0.3s ease forwards;
  }
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-8px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .hamburger-line {
    display: block;
    width: 22px; height: 1px;
    background: rgba(201,169,110,0.7);
    transition: all 0.3s ease;
  }
  .hamburger-line + .hamburger-line { margin-top: 5px; }
`;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const { favorites } = useFavorites();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const links = [
    { to: '/', label: 'Home' },
    { to: '/properties', label: 'Properties' },
    { to: '/favorites', label: 'Favourites', badge: favorites.length },
  ];

  return (
    <>
      <style>{navStyles}</style>

      <nav className={`nav-root ${scrolled ? 'scrolled' : 'top'}`}>
        <div className="container-custom">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 68 }}>

            {/* ── Logo ─────────────────────────────────────────────── */}
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 1 }}>
              <span
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.6rem',
                  fontWeight: 300,
                  color: '#C9A96E',
                  fontStyle: 'italic',
                  letterSpacing: '0.02em',
                  lineHeight: 1,
                }}
              >
                Estate
              </span>
              <span
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '1.6rem',
                  fontWeight: 300,
                  color: '#fff',
                  letterSpacing: '0.02em',
                  lineHeight: 1,
                }}
              >
                Hub
              </span>
            </Link>

            {/* ── Desktop Nav ──────────────────────────────────────── */}
            <div className="hidden md:flex" style={{ gap: '2.5rem', alignItems: 'center' }}>
              {links.map(({ to, label, badge }) => (
                <Link
                  key={to}
                  to={to}
                  className={`nav-link ${isActive(to) ? 'active' : ''}`}
                  style={{ position: 'relative', textDecoration: 'none' }}
                >
                  {label}
                  {badge > 0 && <span className="fav-badge">{badge}</span>}
                </Link>
              ))}
            </div>

            {/* ── Auth ─────────────────────────────────────────────── */}
            <div className="hidden md:flex" style={{ gap: 12, alignItems: 'center' }}>
              {isAuthenticated ? (
                <>
                  <span
                    style={{
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: '0.8rem',
                      color: 'rgba(255,255,255,0.4)',
                      letterSpacing: '0.05em',
                    }}
                  >
                    Hi,{' '}
                    <span style={{ color: '#C9A96E' }}>{user?.name}</span>
                  </span>
                  <button onClick={handleLogout} className="nav-btn-ghost">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="nav-btn-ghost" style={{ textDecoration: 'none' }}>
                    Login
                  </Link>
                  <Link to="/register" className="nav-btn-gold" style={{ textDecoration: 'none' }}>
                    Register
                  </Link>
                </>
              )}
            </div>

            {/* ── Hamburger ────────────────────────────────────────── */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
              aria-label="Toggle menu"
            >
              <span className="hamburger-line" style={isMenuOpen ? { transform: 'rotate(45deg) translate(4px, 4px)' } : {}} />
              <span className="hamburger-line" style={isMenuOpen ? { opacity: 0 } : {}} />
              <span className="hamburger-line" style={isMenuOpen ? { transform: 'rotate(-45deg) translate(4px, -4px)' } : {}} />
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ──────────────────────────────────────────── */}
        {isMenuOpen && (
          <div className="mobile-menu md:hidden">
            <div
              className="container-custom"
              style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', padding: '1.5rem 0 1.8rem' }}
            >
              {links.map(({ to, label, badge }) => (
                <Link
                  key={to}
                  to={to}
                  className={`nav-link ${isActive(to) ? 'active' : ''}`}
                  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {label}
                  {badge > 0 && (
                    <span
                      style={{
                        background: 'linear-gradient(135deg,#9B7A42,#C9A96E)',
                        color: '#0A0A0F',
                        fontSize: '0.6rem',
                        fontWeight: 600,
                        borderRadius: 99,
                        padding: '1px 7px',
                      }}
                    >
                      {badge}
                    </span>
                  )}
                </Link>
              ))}

              <div style={{ borderTop: '1px solid rgba(201,169,110,0.12)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {isAuthenticated ? (
                  <>
                    <span style={{ fontFamily: 'DM Sans,sans-serif', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
                      Hi, <span style={{ color: '#C9A96E' }}>{user?.name}</span>
                    </span>
                    <button
                      onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                      className="nav-btn-ghost"
                      style={{ textAlign: 'center' }}
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="nav-btn-ghost" style={{ textDecoration: 'none', textAlign: 'center' }} onClick={() => setIsMenuOpen(false)}>
                      Login
                    </Link>
                    <Link to="/register" className="nav-btn-gold" style={{ textDecoration: 'none', textAlign: 'center' }} onClick={() => setIsMenuOpen(false)}>
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;