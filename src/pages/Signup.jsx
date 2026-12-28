import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/apple-auth.css';
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import logo from '../img/logo_techroxx.webp';

const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'USER',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const password = formData.password;
  const rules = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^a-zA-Z0-9]/.test(password),
  };

  const isPasswordValid = Object.values(rules).every(Boolean);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isPasswordValid) {
      setError('Please satisfy all password security criteria below.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);

    try {
      await register({
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        role: formData.role,
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="apple-auth-page">
      <div className="apple-ambient-glow apple-glow-1"></div>
      <div className="apple-ambient-glow apple-glow-2"></div>

      <div className="apple-auth-container apple-signup-card">
        {/* Header */}
        <div className="apple-auth-header">
          <Link to="/" className="apple-logo-badge">
            <img src={logo} alt="Tech Roxx" className="apple-logo-img" />
            <span className="apple-logo-title">TECH ROXX</span>
          </Link>

          <div className="apple-pill-tag">
            <Sparkles size={13} className="text-burgundy" />
            <span>MEMBER REGISTRATION</span>
          </div>

          <h1 className="apple-auth-heading">Create Account</h1>
          <p className="apple-auth-subheading">
            Join the developer ecosystem to access curriculum and live community.
          </p>
        </div>

        {error && (
          <div className="apple-error-banner">
            <span>{error}</span>
          </div>
        )}

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="apple-auth-form">
          <div className="apple-row-2">
            <div className="apple-field">
              <label className="apple-label">First Name</label>
              <div className="apple-input-box">
                <User className="apple-input-icon" size={17} />
                <input
                  type="text"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Hemanth"
                  className="apple-input"
                />
              </div>
            </div>

            <div className="apple-field">
              <label className="apple-label">Last Name</label>
              <div className="apple-input-box">
                <input
                  type="text"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Burra"
                  className="apple-input apple-input-clean"
                />
              </div>
            </div>
          </div>

          <div className="apple-field">
            <label className="apple-label">Email Address</label>
            <div className="apple-input-box">
              <Mail className="apple-input-icon" size={17} />
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="name@domain.com"
                className="apple-input"
              />
            </div>
          </div>

          <div className="apple-field">
            <label className="apple-label">Password</label>
            <div className="apple-input-box">
              <Lock className="apple-input-icon" size={17} />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="Create strong password"
                className="apple-input"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="apple-toggle-pw"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {/* Apple Style Criteria Box */}
            <div className="apple-rules-box">
              <span className="apple-rules-label">Password Requirements:</span>
              <div className="apple-rules-grid">
                <div className={`apple-rule-item ${rules.length ? 'rule-met' : ''}`}>
                  {rules.length ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                  <span>8+ characters</span>
                </div>
                <div className={`apple-rule-item ${rules.uppercase ? 'rule-met' : ''}`}>
                  {rules.uppercase ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                  <span>Uppercase (A-Z)</span>
                </div>
                <div className={`apple-rule-item ${rules.lowercase ? 'rule-met' : ''}`}>
                  {rules.lowercase ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                  <span>Lowercase (a-z)</span>
                </div>
                <div className={`apple-rule-item ${rules.number ? 'rule-met' : ''}`}>
                  {rules.number ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                  <span>Number (0-9)</span>
                </div>
                <div className={`apple-rule-item ${rules.special ? 'rule-met' : ''}`}>
                  {rules.special ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
                  <span>Special symbol (!@#$)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="apple-field">
            <label className="apple-label">Confirm Password</label>
            <div className="apple-input-box">
              <Lock className="apple-input-icon" size={17} />
              <input
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
                className="apple-input"
              />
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
                <span>Complete Registration</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <div className="apple-security-tag">
          <ShieldCheck size={15} className="apple-shield-icon" />
          <span>Secured via Argon2id cryptographic salt</span>
        </div>

        <div className="apple-auth-prompt">
          <span>Already registered?</span>
          <Link to="/login" className="apple-link-action">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
