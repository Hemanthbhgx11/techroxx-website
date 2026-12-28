import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/apple-auth.css';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  Shield,
  User,
  Sparkles,
} from 'lucide-react';
import logo from '../img/logo_techroxx.webp';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath =
    location.state?.from?.pathname ||
    (typeof location.state?.from === 'string' ? location.state.from : null) ||
    '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login(email, password);
      navigate(redirectPath, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid email or password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickDemo = (type) => {
    if (type === 'admin') {
      setEmail('admin@techroxx.com');
      setPassword('Admin@Tech Roxx2026!');
    } else {
      setEmail('student@techroxx.com');
      setPassword('Student@Tech2026!');
    }
  };

  return (
    <div className="apple-auth-page">
      <div className="apple-ambient-glow apple-glow-1"></div>
      <div className="apple-ambient-glow apple-glow-2"></div>

      <div className="apple-auth-container">
        {/* Header with Logo */}
        <div className="apple-auth-header">
          <Link to="/" className="apple-logo-badge">
            <img src={logo} alt="Tech Roxx" className="apple-logo-img" />
            <span className="apple-logo-title">TECH ROXX</span>
          </Link>

          <div className="apple-pill-tag">
            <Sparkles size={13} className="text-burgundy" />
            <span>SECURE IDENTITY GATEWAY</span>
          </div>

          <h1 className="apple-auth-heading">Sign In</h1>
          <p className="apple-auth-subheading">
            Access your courses, dashboard, and the Tech Roxx community.
          </p>
        </div>

        {/* Quick Demo Credentials Chips */}
        <div className="apple-demo-box">
          <span className="apple-demo-label">Demo Presets:</span>
          <div className="apple-demo-chips">
            <button
              type="button"
              onClick={() => handleQuickDemo('admin')}
              className="apple-chip chip-admin"
            >
              <Shield size={13} />
              <span>Super Admin</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('user')}
              className="apple-chip chip-user"
            >
              <User size={13} />
              <span>Student / Member</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="apple-error-banner">
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="apple-auth-form">
          <div className="apple-field">
            <label className="apple-label">Email Address</label>
            <div className="apple-input-box">
              <Mail className="apple-input-icon" size={17} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="apple-input"
              />
            </div>
          </div>

          <div className="apple-field">
            <div className="apple-label-split">
              <label className="apple-label">Password</label>
              <Link to="/contact" className="apple-forgot-link">
                Forgot password?
              </Link>
            </div>
            <div className="apple-input-box">
              <Lock className="apple-input-icon" size={17} />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="apple-input"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="apple-toggle-pw"
                aria-label="Toggle password"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="apple-btn-primary"
          >
            {isSubmitting ? (
              <span className="apple-spinner"></span>
            ) : (
              <>
                <span>Continue to Dashboard</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        {/* Security Tag */}
        <div className="apple-security-tag">
          <ShieldCheck size={15} className="apple-shield-icon" />
          <span>Argon2id encryption & same-site session protection</span>
        </div>

        <div className="apple-auth-prompt">
          <span>New to Tech Roxx?</span>
          <Link to="/signup" className="apple-link-action">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
