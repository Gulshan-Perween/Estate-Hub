// PropertyCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=300&fit=crop';

/* ─── Inline styles (injected once via a shared globalStyles in Home.jsx,
       but kept here too so the card works standalone) ────────────────── */
const cardStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .pc-wrap {
    background: #fff;
    border-radius: 2px;
    overflow: hidden;
    display: block;
    transition: transform 0.35s ease, box-shadow 0.35s ease;
    box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  }
  .pc-wrap:hover {
    transform: translateY(-6px);
    box-shadow: 0 24px 48px rgba(0,0,0,0.13);
  }
  .pc-wrap:hover .pc-img-inner {
    transform: scale(1.06);
  }
  .pc-wrap:hover .pc-title {
    color: #9B7A42;
  }
  .pc-img-inner {
    width: 100%; height: 100%;
    object-fit: cover;
    transition: transform 1.2s ease;
  }
  .pc-tag {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.62rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    font-weight: 500;
    padding: 0.28rem 0.8rem;
  }
  .pc-fav-btn {
    position: absolute;
    bottom: 14px; right: 14px;
    width: 34px; height: 34px;
    background: rgba(255,255,255,0.1);
    border: 1px solid rgba(255,255,255,0.18);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    backdrop-filter: blur(6px);
  }
  .pc-fav-btn:hover {
    background: rgba(201,169,110,0.25);
    border-color: rgba(201,169,110,0.6);
    transform: scale(1.1);
  }
  .pc-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.35rem;
    font-weight: 400;
    color: #0A0A0F;
    line-height: 1.2;
    transition: color 0.25s ease;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 0.45rem;
  }
  .pc-spec-sep {
    width: 1px; height: 14px;
    background: rgba(201,169,110,0.25);
  }
  .pc-btn-edit {
    flex: 1;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 0.6rem;
    background: transparent;
    border: 1px solid rgba(201,169,110,0.5);
    color: #9B7A42;
    cursor: pointer;
    transition: all 0.3s ease;
    border-radius: 0;
  }
  .pc-btn-edit:hover {
    background: rgba(201,169,110,0.1);
    border-color: #C9A96E;
    color: #C9A96E;
  }
  .pc-btn-delete {
    flex: 1;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 0.6rem;
    background: transparent;
    border: 1px solid rgba(180,50,50,0.3);
    color: #A32D2D;
    cursor: pointer;
    transition: all 0.3s ease;
    border-radius: 0;
  }
  .pc-btn-delete:hover {
    background: rgba(180,50,50,0.07);
    border-color: #A32D2D;
  }
`;

const PropertyCard = ({ property, showActions = false, onEdit, onDelete }) => {
  const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
  const favorite = isFavorite(property._id);

  const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);

  const propertyImage =
    property.images && property.images.length > 0
      ? property.images[0]
      : DEFAULT_IMAGE;

  const getStatusBadge = () => {
    if (!property.isVerified) {
      return (
        <span
          className="pc-tag absolute top-3.5 left-3.5"
          style={{
            background: 'rgba(201,169,110,0.12)',
            color: '#C9A96E',
            border: '1px solid rgba(201,169,110,0.35)',
          }}
        >
          Pending
        </span>
      );
    }
    if (property.status === 'sold' || property.status === 'rented') {
      return (
        <span
          className="pc-tag absolute top-3.5 left-3.5"
          style={{
            background: 'rgba(10,10,15,0.7)',
            color: '#8B8FA8',
            border: '1px solid rgba(139,143,168,0.35)',
            backdropFilter: 'blur(6px)',
          }}
        >
          Sold / Rented
        </span>
      );
    }
    if (property.isFeatured) {
      return (
        <span
          className="pc-tag absolute top-3.5 left-3.5"
          style={{
            background: 'rgba(10,10,15,0.7)',
            color: '#C9A96E',
            border: '1px solid rgba(201,169,110,0.4)',
            backdropFilter: 'blur(6px)',
          }}
        >
          ✦ Featured
        </span>
      );
    }
    return null;
  };

  return (
    <>
      <style>{cardStyles}</style>

      <Link to={`/property/${property._id}`} className="pc-wrap">

        {/* ── Image ───────────────────────────────────────────────────── */}
        <div className="relative overflow-hidden" style={{ height: 224 }}>
          <img
            src={propertyImage}
            alt={property.title}
            className="pc-img-inner"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = DEFAULT_IMAGE;
            }}
          />

          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(10,10,15,0.6) 0%, rgba(10,10,15,0.05) 55%)',
            }}
          />

          {/* Price — top right */}
          <div
            className="pc-tag absolute top-3.5 right-3.5"
            style={{
              background: 'linear-gradient(135deg, #9B7A42, #C9A96E, #E8D5B0)',
              color: '#0A0A0F',
            }}
          >
            {formatPrice(property.price)}
          </div>

          {/* Status badge — top left */}
          {getStatusBadge()}

          {/* Purpose badge — bottom left */}
          <div
            className="pc-tag absolute bottom-3.5 left-3.5"
            style={
              property.purpose === 'rent'
                ? { background: 'rgba(59,130,246,0.9)', color: '#fff' }
                : { background: 'rgba(201,169,110,0.92)', color: '#0A0A0F' }
            }
          >
            {property.purpose === 'rent' ? 'For Lease' : 'For Sale'}
          </div>

          {/* Favourite — bottom right */}
          <button
            onClick={(e) => {
              e.preventDefault();
              favorite
                ? removeFromFavorites(property._id)
                : addToFavorites(property);
            }}
            className="pc-fav-btn"
          >
            <svg
              style={{
                width: 14,
                height: 14,
                fill: favorite ? '#C9A96E' : 'none',
                stroke: favorite ? '#C9A96E' : 'white',
              }}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>
        </div>

        {/* ── Body ────────────────────────────────────────────────────── */}
        <div style={{ padding: '1.2rem 1.3rem 1.1rem' }}>

          {/* Title */}
          <h3 className="pc-title">{property.title}</h3>

          {/* Location */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.75rem',
              color: '#8B8FA8',
              letterSpacing: '0.03em',
              marginBottom: '0.65rem',
            }}
          >
            <svg
              style={{ width: 12, height: 12, flexShrink: 0, color: '#C9A96E' }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span
              style={{
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {property.city}, {property.locality || 'Location'}
            </span>
          </div>

          {/* Description */}
          <p
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontSize: '0.8rem',
              color: '#888',
              lineHeight: 1.65,
              marginBottom: '1rem',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {property.description}
          </p>

          {/* Divider */}
          <div
            style={{
              borderTop: '1px solid rgba(201,169,110,0.18)',
              marginBottom: '0.9rem',
            }}
          />

          {/* Specs */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {[
              {
                icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
                label: `${property.bhk || 0} BHK`,
              },
              {
                icon: 'M4 8h16M4 16h16M8 4v16M16 4v16',
                label: `${property.bathrooms || 0} Baths`,
              },
              {
                icon: 'M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4',
                label: `${property.area || 0} sq.ft`,
              },
            ].map((spec, i) => (
              <React.Fragment key={i}>
                {i > 0 && <div className="pc-spec-sep" />}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '0.72rem',
                    color: '#6B7280',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  <svg
                    style={{ width: 13, height: 13, color: '#C9A96E' }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d={spec.icon}
                    />
                  </svg>
                  {spec.label}
                </div>
              </React.Fragment>
            ))}
          </div>

          {/* Admin / Owner Actions */}
          {showActions && (
            <div
              style={{
                display: 'flex',
                gap: 8,
                marginTop: '1rem',
                paddingTop: '0.9rem',
                borderTop: '1px solid rgba(201,169,110,0.18)',
              }}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onEdit && onEdit(property);
                }}
                className="pc-btn-edit"
              >
                Edit
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onDelete && onDelete(property._id);
                }}
                className="pc-btn-delete"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </Link>
    </>
  );
};

export default PropertyCard;