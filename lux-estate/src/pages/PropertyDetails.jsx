import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ContactForm from '../components/forms/ContactForm';
import { propertiesAPI } from '../services/api';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=700&fit=crop';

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
  .font-body    { font-family: 'DM Sans', sans-serif; }

  .gold-divider {
    height: 1px;
    background: linear-gradient(to right, transparent, rgba(201,169,110,0.3), transparent);
    margin: 1.5rem 0;
  }

  .thumb-btn {
    flex-shrink: 0;
    width: 80px;
    height: 70px;
    overflow: hidden;
    border: 2px solid transparent;
    transition: border-color 0.3s;
    cursor: pointer;
    background: none;
    padding: 0;
  }
  .thumb-btn.active { border-color: var(--gold); }
  .thumb-btn:hover  { border-color: rgba(201,169,110,0.5); }

  .spec-pill {
    background: rgba(201,169,110,0.06);
    border: 1px solid rgba(201,169,110,0.18);
    padding: 0.75rem 1.25rem;
    text-align: center;
    flex: 1;
  }

  .amenity-item {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.6rem 0;
    border-bottom: 1px solid rgba(201,169,110,0.08);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    color: rgba(255,255,255,0.7);
  }
  .amenity-item:last-child { border-bottom: none; }

  .sidebar-card {
    background: var(--obsidian-2);
    border: 1px solid rgba(201,169,110,0.15);
    padding: 2rem;
    position: sticky;
    top: 96px;
  }

  .btn-gold {
    background: linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light));
    color: var(--obsidian);
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-size: 0.7rem;
    padding: 0.85rem 2rem;
    border: none;
    cursor: pointer;
    width: 100%;
    display: block;
    transition: opacity 0.3s;
    text-align: center;
  }
  .btn-gold:hover { opacity: 0.88; }

  .fav-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(201,169,110,0.08);
    border: 1px solid rgba(201,169,110,0.25);
    color: var(--gold);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 0.65rem 1.2rem;
    cursor: pointer;
    transition: all 0.3s;
    white-space: nowrap;
  }
  .fav-btn:hover, .fav-btn.active {
    background: rgba(201,169,110,0.15);
    border-color: var(--gold);
  }

  .back-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    color: var(--silver);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.72rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    transition: color 0.3s;
    margin-bottom: 2rem;
  }
  .back-link:hover { color: var(--gold); }

  .section-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 0.5rem;
    display: block;
  }
`;

const amenitiesList = [
  { icon: '◈', label: 'Swimming Pool' },
  { icon: '◈', label: 'Fitness Centre' },
  { icon: '◈', label: 'Covered Parking' },
  { icon: '◈', label: '24/7 Security' },
  { icon: '◈', label: 'Landscaped Garden' },
  { icon: '◈', label: 'Club House' },
];

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty]       = useState(null);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);
  const [selectedImg, setSelectedImg] = useState(0);
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();

  useEffect(() => { fetchPropertyDetails(); }, [id]);

  const fetchPropertyDetails = async () => {
    try {
      setLoading(true);
      const res = await propertiesAPI.getById(id);
      setProperty(res.data);
    } catch { setError('Failed to load property details'); }
    finally   { setLoading(false); }
  };

  const fmt = (price) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  if (loading) return <div style={{ background: 'var(--obsidian)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><style>{globalStyles}</style><LoadingSpinner /></div>;
  if (error)   return <div style={{ background: 'var(--obsidian)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f87171', fontFamily: 'DM Sans, sans-serif' }}><style>{globalStyles}</style>{error}</div>;
  if (!property) return null;

  const favorite = isFavorite(property._id);
  const images   = property.images?.length > 0 ? property.images : [DEFAULT_IMAGE];

  return (
    <div className="font-body" style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      <style>{globalStyles}</style>

      {/* ── Hero Image ── */}
      <div style={{ background: 'var(--obsidian)', position: 'relative' }}>
        <div style={{ height: '62vh', minHeight: 380, overflow: 'hidden', position: 'relative' }}>
          <img
            src={images[selectedImg]}
            alt={property.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.4s ease' }}
            onError={(e) => { e.target.onerror = null; e.target.src = DEFAULT_IMAGE; }}
          />
          {/* Gradient */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(10,10,15,0.7) 0%, rgba(10,10,15,0.1) 50%, transparent 100%)' }} />

          {/* Purpose badge */}
          <div style={{ position: 'absolute', top: 24, left: 24 }}>
            <span style={{ background: property.purpose === 'rent' ? 'rgba(59,130,246,0.9)' : 'rgba(201,169,110,0.9)', color: property.purpose === 'rent' ? '#fff' : 'var(--obsidian)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', padding: '0.3rem 0.9rem', fontWeight: 500 }}>
              {property.purpose === 'rent' ? 'For Lease' : 'For Sale'}
            </span>
          </div>

          {/* Image counter */}
          {images.length > 1 && (
            <div style={{ position: 'absolute', bottom: 20, right: 20, background: 'rgba(10,10,15,0.7)', backdropFilter: 'blur(8px)', border: '1px solid rgba(201,169,110,0.2)', color: 'var(--gold)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', letterSpacing: '0.1em', padding: '0.3rem 0.8rem' }}>
              {selectedImg + 1} / {images.length}
            </div>
          )}
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div style={{ display: 'flex', gap: '0.5rem', padding: '0.75rem 1.5rem', overflowX: 'auto', background: 'var(--obsidian-2)', borderBottom: '1px solid rgba(201,169,110,0.1)' }}>
            {images.map((img, i) => (
              <button key={i} className={`thumb-btn ${selectedImg === i ? 'active' : ''}`} onClick={() => setSelectedImg(i)}>
                <img src={img} alt={`View ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ── Body ── */}
      <div className="container-custom py-10">

        <Link to="/properties" className="back-link">
          <svg style={{ width: 14, height: 14 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
          Back to listings
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ── Main ── */}
          <div className="lg:col-span-2">

            {/* Title block */}
            <div style={{ background: 'var(--obsidian-2)', border: '1px solid rgba(201,169,110,0.12)', padding: '2rem', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h1 className="font-display" style={{ color: '#fff', fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 300, lineHeight: 1.15, marginBottom: '0.75rem' }}>
                    {property.title}
                  </h1>
                  <div style={{ display: 'flex', alignItems: 'center', color: 'rgba(201,169,110,0.7)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.82rem', letterSpacing: '0.05em' }}>
                    <svg style={{ width: 14, height: 14, marginRight: 6, flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {property.city}{property.locality ? `, ${property.locality}` : ''}
                  </div>
                </div>
                <button
                  onClick={() => favorite ? removeFromFavorites(property._id) : addToFavorites(property)}
                  className={`fav-btn ${favorite ? 'active' : ''}`}
                >
                  <svg style={{ width: 14, height: 14, fill: favorite ? 'var(--gold)' : 'none', stroke: 'var(--gold)' }} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {favorite ? 'Saved' : 'Save'}
                </button>
              </div>

              <div className="gold-divider" />

              {/* Specs row */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {[
                  { label: 'Type',     value: 'Residential' },
                  { label: 'BHK',      value: property.bhk || 0 },
                  { label: 'Baths',    value: property.bathrooms || 0 },
                  { label: 'Area',     value: `${property.area || 0} sq.ft` },
                  { label: 'Purpose',  value: property.purpose === 'rent' ? 'Lease' : 'Sale' },
                ].map(({ label, value }) => (
                  <div key={label} className="spec-pill">
                    <div style={{ color: 'var(--silver)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>{label}</div>
                    <div className="font-display" style={{ color: '#fff', fontSize: '1.15rem', fontWeight: 300 }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div style={{ background: 'var(--obsidian-2)', border: '1px solid rgba(201,169,110,0.12)', padding: '2rem', marginBottom: '1.5rem' }}>
              <span className="section-label">About this property</span>
              <h2 className="font-display" style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 300, marginBottom: '1rem' }}>Description</h2>
              <div className="gold-divider" style={{ marginTop: 0 }} />
              <p style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem', lineHeight: 1.9, fontWeight: 300 }}>
                {property.description || 'No description provided.'}
              </p>
            </div>

            {/* Amenities */}
            <div style={{ background: 'var(--obsidian-2)', border: '1px solid rgba(201,169,110,0.12)', padding: '2rem' }}>
              <span className="section-label">Facilities</span>
              <h2 className="font-display" style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 300, marginBottom: '1rem' }}>Amenities</h2>
              <div className="gold-divider" style={{ marginTop: 0 }} />
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0 2rem' }}>
                {amenitiesList.map(({ icon, label }) => (
                  <div key={label} className="amenity-item">
                    <span style={{ color: 'var(--gold)', fontSize: '0.6rem' }}>{icon}</span>
                    {label}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ── Sidebar ── */}
          <div>
            <div className="sidebar-card">

              {/* Price */}
              <div style={{ marginBottom: '1.5rem' }}>
                <span className="section-label">Asking Price</span>
                <div className="font-display" style={{ color: 'var(--gold)', fontSize: '2.2rem', fontWeight: 300, lineHeight: 1, marginBottom: '0.3rem' }}>
                  {fmt(property.price)}
                </div>
                {property.purpose === 'rent' && (
                  <div style={{ color: 'var(--silver)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>per month</div>
                )}
              </div>

              <div className="gold-divider" />

              {/* Quick details */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {[
                  { l: 'BHK',   v: property.bhk || 0 },
                  { l: 'Baths', v: property.bathrooms || 0 },
                  { l: 'Area',  v: `${property.area || 0} sqft` },
                  { l: 'Type',  v: property.purpose === 'rent' ? 'Lease' : 'Sale' },
                ].map(({ l, v }) => (
                  <div key={l} style={{ background: 'rgba(201,169,110,0.04)', border: '1px solid rgba(201,169,110,0.1)', padding: '0.6rem 0.8rem' }}>
                    <div style={{ color: 'var(--silver)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>{l}</div>
                    <div style={{ color: '#fff', fontFamily: 'DM Sans, sans-serif', fontSize: '0.88rem', fontWeight: 400 }}>{v}</div>
                  </div>
                ))}
              </div>

              <div className="gold-divider" />

              {/* Contact form */}
              <div>
                <span className="section-label" style={{ marginBottom: '1rem' }}>Enquire Now</span>
                <ContactForm propertyId={property._id} />
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;