import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const authStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .auth-root {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0A0A0F;
    position: relative;
    overflow: hidden;
    padding: 3rem 1rem;
    font-family: 'DM Sans', sans-serif;
  }

  /* Background accents */
  .auth-root::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&fit=crop");
    background-size: cover;
    background-position: center;
    opacity: 0.07;
  }
  .auth-root::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 60% 40%, rgba(201,169,110,0.06) 0%, transparent 65%);
  }

  .auth-card {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 420px;
    background: rgba(17,17,24,0.95);
    border: 1px solid rgba(201,169,110,0.18);
    padding: 3rem 2.5rem;
  }

  .auth-label {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.65rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.4);
    display: block;
    margin-bottom: 0.5rem;
  }

  .auth-input {
    width: 100%;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(201,169,110,0.18);
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    padding: 0.75rem 1rem;
    outline: none;
    transition: border-color 0.25s ease, background 0.25s ease;
    box-sizing: border-box;
    border-radius: 0;
    -webkit-appearance: none;
  }
  .auth-input::placeholder { color: rgba(255,255,255,0.2); }
  .auth-input:focus {
    border-color: rgba(201,169,110,0.55);
    background: rgba(201,169,110,0.04);
  }
  .auth-input.error { border-color: rgba(163,45,45,0.6); }

  .auth-error-msg {
    font-family: 'DM Sans', sans-serif;
    font-size: 0.7rem;
    color: #C17A7A;
    margin-top: 0.35rem;
    letter-spacing: 0.03em;
  }

  .auth-alert {
    border: 1px solid rgba(163,45,45,0.35);
    background: rgba(163,45,45,0.08);
    color: #C17A7A;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.8rem;
    padding: 0.75rem 1rem;
    letter-spacing: 0.02em;
    margin-bottom: 1.5rem;
  }
  .auth-success {
    border: 1px solid rgba(15,110,86,0.4);
    background: rgba(15,110,86,0.08);
    color: #5DCAA5;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.8rem;
    padding: 0.75rem 1rem;
    letter-spacing: 0.02em;
    margin-bottom: 1.5rem;
  }

  .auth-btn {
    width: 100%;
    background: linear-gradient(135deg, #9B7A42, #C9A96E, #E8D5B0);
    color: #0A0A0F;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.72rem;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    padding: 0.95rem;
    border: none;
    cursor: pointer;
    transition: opacity 0.3s ease;
    margin-top: 0.5rem;
  }
  .auth-btn:hover { opacity: 0.88; }
  .auth-btn:disabled { opacity: 0.45; cursor: not-allowed; }

  .auth-checkbox {
    width: 14px; height: 14px;
    accent-color: #C9A96E;
    cursor: pointer;
  }

  .auth-link {
    color: #C9A96E;
    text-decoration: none;
    font-size: 0.78rem;
    transition: color 0.25s;
  }
  .auth-link:hover { color: #E8D5B0; }
`;

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email address';
    if (!formData.password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setIsLoading(true);
    const result = await login(formData.email, formData.password);
    setIsLoading(false);
    if (result.success) navigate('/');
    else setErrors({ general: result.error });
  };

  return (
    <>
      <style>{authStyles}</style>

      <div className="auth-root">

        {/* Geometric accent lines */}
        <div style={{ position: 'absolute', top: 0, right: '8%', width: 1, height: '100%', background: 'linear-gradient(to bottom, transparent, rgba(201,169,110,0.12), transparent)', zIndex: 0 }} />

        <div className="auth-card">

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'baseline', gap: 1, marginBottom: '1.8rem' }}>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', fontWeight: 300, color: '#C9A96E', fontStyle: 'italic' }}>Estate</span>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.6rem', fontWeight: 300, color: '#fff' }}>Hub</span>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ flex: 1, maxWidth: 48, height: 1, background: 'linear-gradient(to right, transparent, rgba(201,169,110,0.4))' }} />
              <span style={{ color: '#C9A96E', fontSize: '0.5rem' }}>✦</span>
              <div style={{ flex: 1, maxWidth: 48, height: 1, background: 'linear-gradient(to left, transparent, rgba(201,169,110,0.4))' }} />
            </div>

            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.7rem', fontWeight: 300, color: '#fff', marginBottom: '0.4rem', lineHeight: 1.2 }}>
              Welcome Back
            </h1>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.04em' }}>
              Don't have an account?{' '}
              <Link to="/register" className="auth-link">Register</Link>
            </p>
          </div>

          {/* General error */}
          {errors.general && <div className="auth-alert">{errors.general}</div>}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>

            <div>
              <label htmlFor="email" className="auth-label">Email Address</label>
              <input
                id="email" name="email" type="email" autoComplete="email"
                value={formData.email} onChange={handleChange}
                className={`auth-input${errors.email ? ' error' : ''}`}
                placeholder="you@example.com"
              />
              {errors.email && <p className="auth-error-msg">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="password" className="auth-label">Password</label>
              <input
                id="password" name="password" type="password" autoComplete="current-password"
                value={formData.password} onChange={handleChange}
                className={`auth-input${errors.password ? ' error' : ''}`}
                placeholder="••••••••"
              />
              {errors.password && <p className="auth-error-msg">{errors.password}</p>}
            </div>

            {/* Remember / Forgot */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" className="auth-checkbox" />
                <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.03em' }}>Remember me</span>
              </label>
              <a href="#" className="auth-link" style={{ fontSize: '0.72rem' }}>Forgot password?</a>
            </div>

            <button type="submit" disabled={isLoading} className="auth-btn">
              {isLoading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;