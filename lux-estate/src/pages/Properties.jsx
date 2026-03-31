import React, { useState, useEffect } from 'react';
import PropertyCard from '../components/common/PropertyCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { propertiesAPI } from '../services/api';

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

  /* ── Filter sidebar ── */
  .filter-panel {
    background: var(--obsidian-2);
    border: 1px solid rgba(201,169,110,0.12);
  }
  .filter-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--silver);
    display: block;
    margin-bottom: 0.5rem;
  }
  .filter-input {
    width: 100%;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(201,169,110,0.15);
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    padding: 0.65rem 1rem;
    outline: none;
    transition: border-color 0.3s;
    appearance: none;
    -webkit-appearance: none;
    border-radius: 0;
  }
  .filter-input:focus { border-color: rgba(201,169,110,0.5); }
  .filter-input option { background: #111118; color: #fff; }

  /* ── Buttons ── */
  .btn-gold {
    background: linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light));
    color: var(--obsidian);
    font-family: 'DM Sans', sans-serif;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-size: 0.7rem;
    padding: 0.75rem 2rem;
    border: none;
    cursor: pointer;
    display: inline-block;
    transition: opacity 0.3s;
  }
  .btn-gold:hover { opacity: 0.88; }

  .btn-clear {
    width: 100%;
    background: transparent;
    border: 1px solid rgba(201,169,110,0.2);
    color: var(--silver);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 0.7rem;
    cursor: pointer;
    transition: all 0.3s;
  }
  .btn-clear:hover { border-color: var(--gold); color: var(--gold); }

  /* ── Purpose pill tabs ── */
  .pill-tab {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 0.45rem 1rem;
    border: 1px solid rgba(201,169,110,0.2);
    color: var(--silver);
    background: transparent;
    cursor: pointer;
    transition: all 0.3s;
    white-space: nowrap;
  }
  .pill-tab.active, .pill-tab:hover {
    border-color: var(--gold);
    color: var(--gold);
    background: rgba(201,169,110,0.06);
  }

  /* ── Result count bar ── */
  .result-bar {
    background: var(--obsidian-2);
    border: 1px solid rgba(201,169,110,0.1);
    padding: 1.1rem 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
  }

  /* ── Divider ── */
  .gold-divider {
    height: 1px;
    background: linear-gradient(to right, transparent, rgba(201,169,110,0.3), transparent);
    margin: 1.5rem 0;
  }

  /* ── Page header ── */
  .page-header {
    background: var(--obsidian);
    position: relative;
    overflow: hidden;
    padding: 4rem 0 3rem;
  }
  .page-header::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(to right, transparent, rgba(201,169,110,0.3), transparent);
  }

  /* ── Scrollbar ── */
  .filter-panel::-webkit-scrollbar { width: 4px; }
  .filter-panel::-webkit-scrollbar-track { background: transparent; }
  .filter-panel::-webkit-scrollbar-thumb { background: rgba(201,169,110,0.2); }
`;

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [cities, setCities]         = useState([]);
  const [filters, setFilters]       = useState({ city: '', purpose: '', minPrice: '', maxPrice: '' });

  useEffect(() => { fetchProperties(); }, [filters]);
  useEffect(() => { fetchCities(); }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true); setError(null);
      const params = {};
      if (filters.city)    params.city    = filters.city;
      if (filters.purpose) params.purpose = filters.purpose;
      const res = await propertiesAPI.getAllPublic(params);
      let data = Array.isArray(res.data) ? res.data : [];
      if (filters.minPrice) data = data.filter(p => p.price >= parseInt(filters.minPrice));
      if (filters.maxPrice) data = data.filter(p => p.price <= parseInt(filters.maxPrice));
      setProperties(data);
    } catch { setError('Failed to load properties'); }
    finally  { setLoading(false); }
  };

  const fetchCities = async () => {
    try {
      const res = await propertiesAPI.getAllPublic();
      const data = Array.isArray(res.data) ? res.data : [];
      setCities([...new Set(data.map(p => p.city).filter(Boolean))]);
    } catch {}
  };

  const handle = (e) => setFilters(f => ({ ...f, [e.target.name]: e.target.value }));
  const clear  = () => setFilters({ city: '', purpose: '', minPrice: '', maxPrice: '' });

  const hasFilters = filters.city || filters.purpose || filters.minPrice || filters.maxPrice;

  return (
    <div className="font-body" style={{ background: 'var(--cream)', minHeight: '100vh' }}>
      <style>{globalStyles}</style>

      {/* ── Page Header ── */}
      <div className="page-header">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 60% 50%, rgba(201,169,110,0.05) 0%, transparent 70%)' }} />
        <div className="container-custom relative z-10">
          <p style={{ color: 'var(--gold)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
            Our Inventory
          </p>
          <h1 className="font-display" style={{ color: '#fff', fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 300, lineHeight: 1.1 }}>
            All <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Properties</em>
          </h1>
        </div>
      </div>

      <div className="container-custom py-10">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* ── Filter Sidebar ── */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="filter-panel p-6 sticky top-24">

              <div className="flex items-center justify-between mb-6">
                <span className="font-display" style={{ color: '#fff', fontSize: '1.3rem', fontWeight: 300 }}>
                  Filters
                </span>
                {hasFilters && (
                  <button onClick={clear} style={{ color: 'var(--gold)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', background: 'none', border: 'none', cursor: 'pointer' }}>
                    Reset
                  </button>
                )}
              </div>

              <div className="gold-divider" />

              {/* Purpose tabs */}
              <div className="mb-6">
                <span className="filter-label">Purpose</span>
                <div className="flex gap-2 flex-wrap">
                  {[{ v: '', l: 'All' }, { v: 'rent', l: 'Rent' }, { v: 'sell', l: 'Sale' }].map(({ v, l }) => (
                    <button
                      key={v}
                      className={`pill-tab ${filters.purpose === v ? 'active' : ''}`}
                      onClick={() => setFilters(f => ({ ...f, purpose: v }))}
                    >{l}</button>
                  ))}
                </div>
              </div>

              {/* City */}
              <div className="mb-6">
                <span className="filter-label">City</span>
                <select name="city" value={filters.city} onChange={handle} className="filter-input">
                  <option value="">All Cities</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="gold-divider" />

              {/* Price Range */}
              <div className="mb-6">
                <span className="filter-label">Price Range (₹)</span>
                <div className="flex gap-2">
                  <input type="number" name="minPrice" value={filters.minPrice} onChange={handle} placeholder="Min" className="filter-input" style={{ width: '50%' }} />
                  <input type="number" name="maxPrice" value={filters.maxPrice} onChange={handle} placeholder="Max" className="filter-input" style={{ width: '50%' }} />
                </div>
              </div>

              <button className="btn-clear" onClick={clear}>Clear All Filters</button>

              {/* Active filter count */}
              {hasFilters && (
                <div style={{ marginTop: '1rem', textAlign: 'center', color: 'var(--gold)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                  {[filters.city, filters.purpose, filters.minPrice, filters.maxPrice].filter(Boolean).length} filter(s) active
                </div>
              )}
            </div>
          </aside>

          {/* ── Main Content ── */}
          <div className="flex-1 min-w-0">

            {/* Result bar */}
            <div className="result-bar">
              <div>
                <span className="font-display" style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 300 }}>
                  {loading ? '—' : properties.length}
                </span>
                <span style={{ color: 'var(--silver)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.8rem', marginLeft: '0.5rem', letterSpacing: '0.08em' }}>
                  {loading ? 'loading...' : `propert${properties.length === 1 ? 'y' : 'ies'} found`}
                </span>
              </div>
              {hasFilters && (
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {filters.city && (
                    <span style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.25)', color: 'var(--gold)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.65rem', letterSpacing: '0.1em', padding: '0.25rem 0.6rem' }}>
                      {filters.city}
                    </span>
                  )}
                  {filters.purpose && (
                    <span style={{ background: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.25)', color: 'var(--gold)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.65rem', letterSpacing: '0.1em', padding: '0.25rem 0.6rem' }}>
                      {filters.purpose === 'rent' ? 'For Rent' : 'For Sale'}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Grid */}
            {loading ? (
              <LoadingSpinner />
            ) : error ? (
              <div style={{ background: 'var(--obsidian-2)', border: '1px solid rgba(201,169,110,0.1)', padding: '4rem 2rem', textAlign: 'center' }}>
                <p style={{ color: '#f87171', fontFamily: 'DM Sans, sans-serif', marginBottom: '1rem' }}>{error}</p>
                <button onClick={fetchProperties} className="btn-gold">Try Again</button>
              </div>
            ) : properties.length === 0 ? (
              <div style={{ background: 'var(--obsidian-2)', border: '1px solid rgba(201,169,110,0.1)', padding: '5rem 2rem', textAlign: 'center' }}>
                <p className="font-display" style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 300, marginBottom: '0.5rem' }}>
                  No properties found
                </p>
                <p style={{ color: 'var(--silver)', fontFamily: 'DM Sans, sans-serif', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  Try adjusting your search filters
                </p>
                <button onClick={clear} className="btn-gold">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {properties.map(property => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Properties;