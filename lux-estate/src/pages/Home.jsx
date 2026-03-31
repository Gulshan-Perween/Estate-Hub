import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/common/PropertyCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import SearchBar from '../components/forms/SearchBar';
import { propertiesAPI } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=700&fit=crop';

/* ─── Inline styles injected once ─────────────────────────────────────── */
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --gold: #C9A96E;
    --gold-light: #E8D5B0;
    --gold-dark: #9B7A42;
    --obsidian: #0A0A0F;
    --obsidian-2: #111118;
    --obsidian-3: #1A1A24;
    --silver: #8B8FA8;
    --cream: #F7F4EF;
  }

  .font-display { font-family: 'Cormorant Garamond', serif; }
  .font-body { font-family: 'DM Sans', sans-serif; }

  .gold-text { color: var(--gold); }
  .gold-border { border-color: var(--gold); }

  .btn-gold {
    background: linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light));
    color: var(--obsidian);
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-size: 0.72rem;
    padding: 0.85rem 2.5rem;
    border-radius: 0;
    display: inline-block;
    transition: all 0.4s ease;
    position: relative;
    overflow: hidden;
  }
  .btn-gold::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, var(--gold-light), var(--gold));
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  .btn-gold:hover::after { opacity: 1; }
  .btn-gold span { position: relative; z-index: 1; }

  .btn-ghost {
    border: 1px solid var(--gold);
    color: var(--gold);
    font-family: 'DM Sans', sans-serif;
    font-weight: 400;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-size: 0.72rem;
    padding: 0.85rem 2.5rem;
    display: inline-block;
    transition: all 0.4s ease;
  }
  .btn-ghost:hover {
    background: var(--gold);
    color: var(--obsidian);
  }

  .stat-card {
    border: 1px solid rgba(201, 169, 110, 0.15);
    background: rgba(201, 169, 110, 0.03);
    transition: all 0.4s ease;
  }
  .stat-card:hover {
    border-color: rgba(201, 169, 110, 0.4);
    background: rgba(201, 169, 110, 0.06);
    transform: translateY(-2px);
  }

  .slide-fade-enter { animation: slideFadeIn 0.6s ease forwards; }
  @keyframes slideFadeIn {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .divider-gold {
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    margin: 0.5rem auto 1.5rem;
  }
  .divider-gold::before,
  .divider-gold::after {
    content: '';
    flex: 1;
    max-width: 80px;
    height: 1px;
    background: linear-gradient(to right, transparent, var(--gold));
  }
  .divider-gold::after {
    background: linear-gradient(to left, transparent, var(--gold));
  }

  .property-grid-card {
    background: #fff;
    transition: transform 0.35s ease, box-shadow 0.35s ease;
  }
  .property-grid-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 24px 48px rgba(0,0,0,0.12);
  }

  .hero-tag {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    border: 1px solid rgba(201,169,110,0.4);
    color: var(--gold-light);
    font-family: 'DM Sans', sans-serif;
    letter-spacing: 0.2em;
    font-size: 0.68rem;
    text-transform: uppercase;
    padding: 0.4rem 1.2rem;
    margin-bottom: 1.5rem;
  }
`;

/* ─── Featured Slider Card ─────────────────────────────────────────────── */
const FeaturedSliderCard = ({ property, active }) => {
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  const fav = isFavorite(property._id);

  const fmt = (price) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  const img = property.images?.[0] || DEFAULT_IMAGE;

  return (
    <Link
      to={`/property/${property._id}`}
      className="relative flex-shrink-0 w-full block group"
      style={{ height: '520px' }}
    >
      {/* Image */}
      <img
        src={img}
        alt={property.title}
        className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
        onError={(e) => { e.target.onerror = null; e.target.src = DEFAULT_IMAGE; }}
      />

      {/* Layered overlays */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,10,15,0.92) 0%, rgba(10,10,15,0.3) 50%, rgba(10,10,15,0.1) 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(10,10,15,0.5) 0%, transparent 60%)' }} />

      {/* Top bar */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
        <div style={{ border: '1px solid rgba(201,169,110,0.6)', color: '#C9A96E', fontSize: '0.65rem', letterSpacing: '0.2em', padding: '0.3rem 0.9rem', fontFamily: 'DM Sans, sans-serif', textTransform: 'uppercase' }}>
          ✦ Premier Listing
        </div>
        <button
          onClick={(e) => { e.preventDefault(); fav ? removeFromFavorites(property._id) : addToFavorites(property); }}
          className="p-2.5 rounded-full transition-all"
          style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)' }}
        >
          <svg className="w-4 h-4" style={{ fill: fav ? '#C9A96E' : 'none', stroke: fav ? '#C9A96E' : 'white' }} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-8">
        {/* Purpose pill */}
        <div className="mb-3">
          <span style={{ background: property.purpose === 'rent' ? 'rgba(59,130,246,0.9)' : 'rgba(201,169,110,0.9)', color: property.purpose === 'rent' ? '#fff' : '#0A0A0F', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '0.25rem 0.8rem', fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}>
            {property.purpose === 'rent' ? 'For Lease' : 'For Sale'}
          </span>
        </div>

        <h3 className="font-display text-white mb-2 line-clamp-1" style={{ fontSize: '2rem', fontWeight: 300, lineHeight: 1.2 }}>
          {property.title}
        </h3>

        <div className="flex items-center mb-4" style={{ color: 'rgba(201,169,110,0.8)', fontSize: '0.8rem', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.05em' }}>
          <svg className="w-3.5 h-3.5 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {property.city}{property.locality ? `, ${property.locality}` : ''}
        </div>

        <div className="flex items-end justify-between">
          <div className="flex gap-6" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.08em' }}>
            <span>{property.bhk || 0} BED</span>
            <span style={{ color: 'rgba(201,169,110,0.4)' }}>|</span>
            <span>{property.bathrooms || 0} BATH</span>
            <span style={{ color: 'rgba(201,169,110,0.4)' }}>|</span>
            <span>{property.area || 0} SQ.FT</span>
          </div>
          <div className="text-right">
            <div className="font-display" style={{ color: '#C9A96E', fontSize: '1.7rem', fontWeight: 300, lineHeight: 1 }}>
              {fmt(property.price)}
            </div>
            {property.purpose === 'rent' && (
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.1em', marginTop: '0.2rem' }}>PER MONTH</div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

/* ─── Home ─────────────────────────────────────────────────────────────── */
const Home = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [slide, setSlide] = useState(0);
  const timerRef = useRef(null);

  const featured = properties.filter((p) => p.isFeatured);
  const regular  = properties.filter((p) => !p.isFeatured);

  useEffect(() => { fetchProperties(); }, []);

  useEffect(() => {
    if (featured.length <= 1) return;
    timerRef.current = setInterval(() => setSlide((s) => (s + 1) % featured.length), 5000);
    return () => clearInterval(timerRef.current);
  }, [featured.length]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const res = await propertiesAPI.getAllPublic();
      setProperties(Array.isArray(res.data) ? res.data : []);
    } catch { setError('Failed to load properties'); }
    finally { setLoading(false); }
  };

  const goTo = (i) => { clearInterval(timerRef.current); setSlide(i); };

  return (
    <div className="font-body" style={{ background: '#F7F4EF', minHeight: '100vh' }}>
      <style>{globalStyles}</style>

      {/* ══ HERO ══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden" style={{ background: 'var(--obsidian)', minHeight: '92vh', display: 'flex', alignItems: 'center' }}>

        {/* Background texture */}
        <div className="absolute inset-0" style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&fit=crop")`,
          backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.18
        }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(201,169,110,0.07) 0%, transparent 65%)' }} />

        {/* Geometric accent lines */}
        <div className="absolute top-0 right-0 w-px h-full" style={{ background: 'linear-gradient(to bottom, transparent, rgba(201,169,110,0.3), transparent)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(201,169,110,0.3), transparent)' }} />

        <div className="container-custom relative z-10 py-24">
          <div className="max-w-2xl">
            <div className="hero-tag slide-fade-enter">
              <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#C9A96E', display: 'inline-block' }} />
              Luxury Real Estate
            </div>

            <h1 className="font-display slide-fade-enter" style={{ color: '#fff', fontSize: 'clamp(3rem, 7vw, 5.5rem)', fontWeight: 300, lineHeight: 1.08, marginBottom: '1.5rem', animationDelay: '0.1s' }}>
              Discover Your<br />
              <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Perfect Estate</em>
            </h1>

            <p className="slide-fade-enter" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'DM Sans, sans-serif', fontSize: '1rem', lineHeight: 1.8, maxWidth: '460px', marginBottom: '2.5rem', fontWeight: 300, animationDelay: '0.2s' }}>
              Curated residences and commercial spaces for those who seek excellence in every detail.
            </p>

            <div className="slide-fade-enter" style={{ animationDelay: '0.3s' }}>
              <SearchBar />
            </div>

            <div className="flex gap-4 mt-8 slide-fade-enter" style={{ animationDelay: '0.4s' }}>
              <Link to="/properties" className="btn-gold"><span>Explore All</span></Link>
              <Link to="/contact" className="btn-ghost">Contact Us</Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ color: 'rgba(201,169,110,0.5)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.6rem', letterSpacing: '0.2em' }}>
          <span>SCROLL</span>
          <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(201,169,110,0.5), transparent)' }} />
        </div>
      </section>

      {/* ══ STATS ═════════════════════════════════════════════════════════ */}
      <section style={{ background: 'var(--obsidian-2)', padding: '3rem 0' }}>
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ border: '1px solid rgba(201,169,110,0.12)', borderRadius: 2 }}>
            {[
              { value: `${properties.length}+`, label: 'Premium Listings' },
              { value: '1,000+', label: 'Satisfied Clients' },
              { value: '50+', label: 'Cities Nationwide' },
            ].map((s, i) => (
              <div key={i} className="stat-card text-center py-10 px-6">
                <div className="font-display gold-text" style={{ fontSize: '2.8rem', fontWeight: 300, lineHeight: 1 }}>{s.value}</div>
                <div style={{ color: 'var(--silver)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '0.5rem' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FEATURED SLIDER ═══════════════════════════════════════════════ */}
      {!loading && featured.length > 0 && (
        <section style={{ background: 'var(--obsidian-3)', padding: '6rem 0' }}>
          <div className="container-custom">

            {/* Section heading */}
            <div className="text-center mb-12">
              <p style={{ color: 'var(--gold)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Handpicked For You</p>
              <h2 className="font-display" style={{ color: '#fff', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300 }}>
                Featured <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Residences</em>
              </h2>
              <div className="divider-gold">
                <span style={{ color: 'var(--gold)', fontSize: '0.5rem' }}>✦</span>
              </div>
            </div>

            {/* Slider */}
            <div className="relative">
              <div className="overflow-hidden" style={{ borderRadius: 2 }}>
                <div
                  className="flex transition-transform duration-700 ease-in-out"
                  style={{ transform: `translateX(-${slide * 100}%)` }}
                >
                  {featured.map((p) => (
                    <div key={p._id} className="w-full flex-shrink-0">
                      <FeaturedSliderCard property={p} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Arrows */}
              {featured.length > 1 && (
                <>
                  {[
                    { dir: 'prev', icon: 'M15 19l-7-7 7-7', pos: 'left-5' },
                    { dir: 'next', icon: 'M9 5l7 7-7 7', pos: 'right-5' },
                  ].map(({ dir, icon, pos }) => (
                    <button
                      key={dir}
                      onClick={dir === 'prev' ? () => goTo((slide - 1 + featured.length) % featured.length) : () => goTo((slide + 1) % featured.length)}
                      className={`absolute ${pos} top-1/2 -translate-y-1/2 z-10 transition-all`}
                      style={{ width: 44, height: 44, border: '1px solid rgba(201,169,110,0.4)', background: 'rgba(10,10,15,0.7)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9A96E' }}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={icon} />
                      </svg>
                    </button>
                  ))}
                </>
              )}

              {/* Dots */}
              {featured.length > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                  {featured.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      style={{
                        height: 2,
                        width: i === slide ? 32 : 12,
                        background: i === slide ? 'var(--gold)' : 'rgba(201,169,110,0.25)',
                        border: 'none',
                        transition: 'all 0.4s ease',
                        cursor: 'pointer',
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ══ ALL PROPERTIES ════════════════════════════════════════════════ */}
      <section style={{ background: 'var(--cream)', padding: '6rem 0' }}>
        <div className="container-custom">

          <div className="text-center mb-14">
            <p style={{ color: 'var(--gold-dark)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Current Inventory</p>
            <h2 className="font-display" style={{ color: 'var(--obsidian)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300 }}>
              All <em style={{ color: 'var(--gold-dark)', fontStyle: 'italic' }}>Properties</em>
            </h2>
            <div className="divider-gold" style={{ '--gold': 'var(--gold-dark)' }}>
              <span style={{ color: 'var(--gold-dark)', fontSize: '0.5rem' }}>✦</span>
            </div>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="text-center py-8" style={{ color: '#dc2626' }}>{error}</div>
          ) : properties.length === 0 ? (
            <div className="text-center py-16" style={{ color: 'var(--silver)' }}>
              <p className="font-display" style={{ fontSize: '1.5rem', fontWeight: 300 }}>No listings at this time</p>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.85rem', marginTop: '0.5rem' }}>Please check back soon</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {properties.slice(0, 6).map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>

              <div className="text-center mt-14">
                <Link to="/properties" className="btn-gold"><span>View All Properties</span></Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ══ FOOTER CTA ════════════════════════════════════════════════════ */}
      <section style={{ background: 'var(--obsidian)', padding: '5rem 0', position: 'relative', overflow: 'hidden' }}>
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(201,169,110,0.06) 0%, transparent 70%)' }} />
        <div className="container-custom text-center relative z-10">
          <p style={{ color: 'var(--gold)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '1rem' }}>Ready to Begin?</p>
          <h2 className="font-display" style={{ color: '#fff', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 300, marginBottom: '1rem' }}>
            Find Your <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Dream Property</em> Today
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem', maxWidth: 480, margin: '0 auto 2.5rem', lineHeight: 1.8, fontWeight: 300 }}>
            Our experts are ready to guide you through every step of your real estate journey.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/properties" className="btn-gold"><span>Browse Listings</span></Link>
            <Link to="/contact" className="btn-ghost">Speak to an Agent</Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;