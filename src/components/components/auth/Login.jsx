import React, { useState } from 'react';
import './Auth.css';

export default function Login({ onLoginSuccess, onSwitchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setInfo('');

    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      setError('Please enter your registered email address');
      return;
    }

    if (!password || password.length < 4) {
      setError('Please enter your password');
      return;
    }

    const apiBase =
      typeof window !== 'undefined' && window.location.port === '3005'
        ? '/AdminSart/api'
        : 'http://localhost:3005/AdminSart/api';

    setLoading(true);
    try {
      const res = await fetch(`${apiBase}/business/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.success || !data?.user) {
        setError(data?.message || 'Login failed. Please verify your email, password, and Admin approval.');
        return;
      }

      try {
        localStorage.setItem('sart_business_token', data.token || '');
        localStorage.setItem('sart_business_authorization', data.authorization || '');
        localStorage.setItem('sart_captain_session', JSON.stringify(data.user));
      } catch { }

      setInfo('Verified! Entering Business Dashboard...');
      onLoginSuccess({
        ...data.user,
        token: data.token,
        authorization: data.authorization,
      });
    } catch {
      setError('Unable to reach Admin verification server on port 3005.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="b2auth-container">
      <div className="b2auth-card">
        {/* SART Business Brand Logo Image */}
        <div className="b2auth-logo-wrap">
          <img
            src="/images/sart_business_logo_badge.png"
            alt="SART BUSINESS"
            className="b2auth-brand-badge"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/images/sart_business_logo.png';
            }}
          />
        </div>

        <h1 className="b2auth-title">SART Business</h1>
        <p className="b2auth-subtitle">Sign in to your Enterprise Mobility Portal</p>

        {error && (
          <div className="b2auth-error-banner">
            <i className="fa-solid fa-circle-exclamation"></i>
            <span>{error}</span>
          </div>
        )}

        {info && (
          <div className="b2auth-info-banner">
            <i className="fa-solid fa-circle-check"></i>
            <span>{info}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="b2auth-form">
          <div className="b2auth-field-group">
            <label className="b2auth-label">Email:</label>
            <div className="b2auth-input-wrapper">
              <input
                type="email"
                className="b2auth-input"
                placeholder="Enter email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                autoFocus
              />
            </div>
          </div>

          <div className="b2auth-field-group">
            <label className="b2auth-label">Password:</label>
            <div className="b2auth-input-wrapper" style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                className="b2auth-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#64748b',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'center', margin: '8px 0 12px' }}>
            <a
              href="#saved-account"
              onClick={(e) => {
                e.preventDefault();
                setInfo('Select a saved account or enter your email and password.');
              }}
              style={{ fontSize: '14px', fontWeight: 600, color: '#2563eb', textDecoration: 'none' }}
            >
              Sign in with a saved account
            </a>
          </div>

          <button type="submit" className="b2auth-submit-btn" disabled={loading}>
            {loading ? 'Verifying...' : 'Login'}
          </button>

          <div className="b2auth-card-footer">
            <div className="b2auth-links-left">
              <a href="#help">Help</a>
              <a href="#privacy">Privacy</a>
              <a href="#terms">Terms</a>
              <a href="#report">Report Issue</a>
            </div>
            <a
              href="#create"
              className="b2auth-create-link"
              onClick={(e) => {
                e.preventDefault();
                onSwitchToRegister();
              }}
            >
              Create Account
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
