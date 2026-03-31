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
    background: radial-gradient(ellipse at 40% 60%, rgba(201,169,110,0.06) 0%, transparent 65%);
  }

  .auth-card {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 460px;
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

  .auth-link {
    color: #C9A96E;
    text-decoration: none;
    font-size: 0.78rem;
    transition: color 0.25s;
  }
  .auth-link:hover { color: #E8D5B0; }

  /* Two-column grid for name + phone */
  .auth-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }
  @media (max-width: 480px) {
    .auth-grid-2 { grid-template-columns: 1fr; }
    .auth-card { padding: 2.5rem 1.5rem; }
  }
`;

const Field = ({ id, label, type = 'text', name, value, onChange, error, placeholder, autoComplete }) => (
  <div>
    <label htmlFor={id} className="auth-label">{label}</label>
    <input
      id={id} name={name} type={type}
      autoComplete={autoComplete}
      value={value} onChange={onChange}
      className={`auth-input${error ? ' error' : ''}`}
      placeholder={placeholder}
    />
    {error && <p className="auth-error-msg">{error}</p>}
  </div>
);

const Register = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '', phone: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const e = {};
    if (!formData.name) e.name = 'Name is required';
    if (!formData.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Invalid email address';
    if (!formData.password) e.password = 'Password is required';
    else if (formData.password.length < 6) e.password = 'Minimum 6 characters';
    if (!formData.confirmPassword) e.confirmPassword = 'Please confirm your password';
    else if (formData.password !== formData.confirmPassword) e.confirmPassword = 'Passwords do not match';
    if (!formData.phone) e.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(formData.phone)) e.phone = 'Must be 10 digits';
    return e;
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
    setSuccessMessage('');
    const { confirmPassword, ...registerData } = formData;
    const result = await register(registerData);
    setIsLoading(false);
    if (result.success) {
      setSuccessMessage('Account created! Redirecting…');
      setTimeout(() => navigate('/'), 2000);
    } else {
      setErrors({ general: result.error });
    }
  };

  return (
    <>
      <style>{authStyles}</style>

      <div className="auth-root">
        <div style={{ position: 'absolute', top: 0, left: '8%', width: 1, height: '100%', background: 'linear-gradient(to bottom, transparent, rgba(201,169,110,0.12), transparent)', zIndex: 0 }} />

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
              Create Account
            </h1>
            <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.04em' }}>
              Already have an account?{' '}
              <Link to="/login" className="auth-link">Sign in</Link>
            </p>
          </div>

          {/* Alerts */}
          {errors.general && <div className="auth-alert">{errors.general}</div>}
          {successMessage && <div className="auth-success">{successMessage}</div>}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>

            {/* Name + Phone side by side */}
            <div className="auth-grid-2">
              <Field id="name" label="Full Name" name="name" value={formData.name}
                onChange={handleChange} error={errors.name} placeholder="John Doe" autoComplete="name" />
              <Field id="phone" label="Phone" type="tel" name="phone" value={formData.phone}
                onChange={handleChange} error={errors.phone} placeholder="9876543210" autoComplete="tel" />
            </div>

            <Field id="email" label="Email Address" type="email" name="email" value={formData.email}
              onChange={handleChange} error={errors.email} placeholder="you@example.com" autoComplete="email" />

            {/* Password + Confirm side by side */}
            <div className="auth-grid-2">
              <Field id="password" label="Password" type="password" name="password" value={formData.password}
                onChange={handleChange} error={errors.password} placeholder="••••••••" autoComplete="new-password" />
              <Field id="confirmPassword" label="Confirm" type="password" name="confirmPassword" value={formData.confirmPassword}
                onChange={handleChange} error={errors.confirmPassword} placeholder="••••••••" autoComplete="new-password" />
            </div>

            <button type="submit" disabled={isLoading} className="auth-btn">
              {isLoading ? 'Creating Account…' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;