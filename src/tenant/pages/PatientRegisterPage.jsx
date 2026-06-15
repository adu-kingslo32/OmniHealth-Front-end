import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const defaultHospital = {
  name: 'HeartBeat Medical Center',
  region: 'Bamenda, North-West Region',
  primaryColor: '#0FA89B',
  secondaryColor: '#1458B8',
};

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

function TenantLogo({ hospital }) {
  if (hospital.logoUrl) {
    return (
      <img
        src={hospital.logoUrl}
        alt={`${hospital.name} logo`}
        className="tenant-logo-image"
      />
    );
  }
  return <div className="tenant-logo-fallback">{getInitials(hospital.name)}</div>;
}

export default function PatientRegisterPage() {
  const hospital = defaultHospital;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setError('');
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // --- Validation ---
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      setError('Please fill in all required fields.');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!formData.agreeToTerms) {
      setError('You must agree to the terms and privacy policy.');
      return;
    }

    // --- API Call ---
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/patients/register', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        password: formData.password,
      });

      setSuccess(true);

      // Redirect to login after 2 seconds
      setTimeout(() => {
        navigate('/tenant/patient-login');
      }, 2000);

    } catch (err) {
      if (err.response) {
        // Server responded with an error (e.g. 400, 409, 500)
        setError(err.response.data?.message || 'Registration failed. Please try again.');
      } else if (err.request) {
        // Request was made but no response (backend not running)
        setError('Cannot reach the server. Make sure your backend is running.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="tenant-page"
      style={{
        '--tenant-primary': hospital.primaryColor,
        '--tenant-secondary': hospital.secondaryColor,
      }}
    >
      <style>{`
        :root {
          --navy: #0b1e3d;
          --teal: #0fa89b;
          --blue: #1458b8;
          --cream: #f7f9fc;
          --white: #ffffff;
          --text: #0b1e3d;
          --muted: #5a6b85;
          --border: #d6e2f0;
        }
        * { box-sizing: border-box; }
        body {
          margin: 0;
          font-family: 'DM Sans', sans-serif;
          background: var(--cream);
          color: var(--text);
        }
        .tenant-page {
          min-height: 100vh;
          background: radial-gradient(circle at top left, rgba(15,168,155,0.12), transparent 55%),
                      radial-gradient(circle at bottom right, rgba(20,88,184,0.16), var(--navy) 68%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 16px;
        }
        .tenant-auth-shell {
          width: 100%;
          max-width: 1120px;
          border-radius: 28px;
          background: #ffffff;
          box-shadow: 0 26px 80px rgba(0,0,0,0.55);
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          overflow: hidden;
        }
        .tenant-auth-left {
          padding: 32px 40px;
          background: linear-gradient(135deg, #0b1e3d, #08152e);
          color: #fff;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 32px;
        }
        .tenant-auth-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .tenant-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
        }
        .tenant-logo-image,
        .tenant-logo-fallback {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          flex-shrink: 0;
        }
        .tenant-logo-image {
          object-fit: cover;
          background: #fff;
          border: 1px solid rgba(255,255,255,0.15);
        }
        .tenant-logo-fallback {
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          color: #fff;
          background: linear-gradient(135deg, var(--tenant-primary), var(--tenant-secondary));
        }
        .tenant-brand-name {
          font-family: 'Syne', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: #fff;
        }
        .tenant-brand-sub {
          font-size: 0.76rem;
          color: rgba(255,255,255,0.55);
          margin-top: 2px;
        }
        .tenant-auth-tag {
          padding: 4px 12px;
          border-radius: 999px;
          border: 1px solid rgba(148,163,184,0.5);
          font-size: 0.75rem;
          color: rgba(226,232,240,0.9);
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .tenant-auth-tag-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #22c55e;
        }
        .tenant-auth-main { margin-top: 40px; }
        .tenant-auth-title {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          margin: 0 0 10px;
        }
        .tenant-auth-title span { color: var(--tenant-primary); }
        .tenant-auth-sub {
          font-size: 0.96rem;
          color: rgba(226,232,240,0.84);
          max-width: 360px;
          line-height: 1.7;
        }
        .tenant-auth-highlight {
          margin-top: 28px;
          padding: 14px 16px;
          border-radius: 14px;
          background: rgba(15,168,155,0.12);
          border: 1px solid rgba(15,168,155,0.4);
          font-size: 0.8rem;
          color: rgba(226,232,240,0.9);
        }
        .tenant-auth-footer {
          font-size: 0.78rem;
          color: rgba(148,163,184,0.9);
        }
        .tenant-auth-right {
          padding: 32px 40px;
          background: #f9fbff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 24px;
        }
        .tenant-auth-form-title {
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--navy);
          margin: 0 0 4px;
        }
        .tenant-auth-form-sub {
          font-size: 0.9rem;
          color: var(--muted);
          margin: 0;
        }
        form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .form-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
        }
        .field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .field label {
          font-size: 0.82rem;
          font-weight: 600;
          color: #1f2937;
        }
        .field-input {
          height: 46px;
          border-radius: 12px;
          border: 1px solid var(--border);
          padding: 0 12px;
          font-size: 0.9rem;
          outline: none;
          background: #ffffff;
          transition: all 0.2s ease;
        }
        .field-input:focus {
          border-color: var(--tenant-primary);
          box-shadow: 0 0 0 1px rgba(15,168,155,0.26);
        }
        .select-input {
          appearance: none;
          background-image: linear-gradient(45deg, transparent 50%, #94a3b8 50%),
                            linear-gradient(135deg, #94a3b8 50%, transparent 50%);
          background-position: calc(100% - 15px) 18px, calc(100% - 10px) 18px;
          background-size: 6px 6px, 6px 6px;
          background-repeat: no-repeat;
        }
        .checkbox-row {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.84rem;
          color: var(--muted);
        }
        .checkbox-row input { width: 16px; height: 16px; }
        .auth-error {
          font-size: 0.82rem;
          color: #b91c1c;
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 10px;
          padding: 8px 10px;
        }
        .auth-success {
          font-size: 0.82rem;
          color: #15803d;
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          border-radius: 10px;
          padding: 10px 12px;
          text-align: center;
          font-weight: 600;
        }
        .auth-primary-btn {
          height: 48px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, var(--tenant-primary), var(--tenant-secondary));
          color: #fff;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 12px 26px rgba(15,168,155,0.35);
          transition: all 0.22s ease;
        }
        .auth-primary-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }
        .auth-primary-btn:hover:not(:disabled) {
          transform: translateY(-1px);
          filter: brightness(0.98);
        }
        .auth-secondary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.82rem;
          color: var(--muted);
          flex-wrap: wrap;
          gap: 8px;
        }
        .auth-link {
          color: var(--tenant-secondary);
          font-weight: 600;
          text-decoration: none;
        }
        .auth-link:hover { text-decoration: underline; }
        @media (max-width: 920px) {
          .tenant-auth-shell { grid-template-columns: 1fr; }
          .tenant-auth-left { display: none; }
          .tenant-auth-right { padding: 28px 22px; }
        }
        @media (max-width: 640px) {
          .tenant-auth-shell { border-radius: 0; box-shadow: none; }
          .tenant-page { padding: 0; background: var(--navy); }
          .tenant-auth-right { min-height: 100vh; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>

      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <div className="tenant-auth-shell">
        {/* LEFT PANEL */}
        <div className="tenant-auth-left">
          <div>
            <div className="tenant-auth-header">
              <div className="tenant-brand">
                <TenantLogo hospital={hospital} />
                <div className="tenant-brand-text">
                  <div className="tenant-brand-name">{hospital.name}</div>
                  <div className="tenant-brand-sub">{hospital.region}</div>
                </div>
              </div>
              <span className="tenant-auth-tag">
                <span className="tenant-auth-tag-dot" />
                New patient
              </span>
            </div>
            <div className="tenant-auth-main">
              <h1 className="tenant-auth-title">
                Create your <span>patient account</span>
              </h1>
              <p className="tenant-auth-sub">
                Register once to book visits, receive reminders, and keep your health
                information organised with {hospital.name}.
              </p>
              <div className="tenant-auth-highlight">
                Your details are encrypted and accessible only to authorised care teams at
                this hospital, inside the OmniHealth platform.
              </div>
            </div>
          </div>
          <div className="tenant-auth-footer">
            Patient registration · Appointment booking · Digital health records
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="tenant-auth-right">
          <div>
            <h2 className="tenant-auth-form-title">Create patient account</h2>
            <p className="tenant-auth-form-sub">
              Basic details help the hospital identify you correctly during your visits.
            </p>
          </div>

          {success ? (
            <div className="auth-success">
              ✅ Account created successfully! Redirecting you to login...
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <label>First name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="field-input"
                    placeholder="Enter your first name"
                  />
                </div>
                <div className="field">
                  <label>Last name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="field-input"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label>Email address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="field-input"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="field">
                  <label>Phone number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="field-input"
                    placeholder="+237 6XX XXX XXX"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label>Date of birth</label>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
                <div className="field">
                  <label>Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="field-input select-input"
                  >
                    <option value="">Select gender</option>
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                    <option value="other">Other</option>
                    <option value="prefer-not">Prefer not to say</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label>Create password *</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="field-input"
                    placeholder="At least 8 characters"
                  />
                </div>
                <div className="field">
                  <label>Confirm password *</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="field-input"
                    placeholder="Repeat password"
                  />
                </div>
              </div>

              <label className="checkbox-row">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                />
                <span>
                  I agree to the hospital&apos;s{' '}
                  <Link to="/tenant/privacy" className="auth-link">
                    privacy policy
                  </Link>{' '}
                  and understand that my data will be stored securely within OmniHealth.
                </span>
              </label>

              {error && <div className="auth-error">⚠️ {error}</div>}

              <button type="submit" className="auth-primary-btn" disabled={loading}>
                {loading ? 'Creating account...' : 'Create account →'}
              </button>

              <div className="auth-secondary-row">
                <span>
                  Already registered?{' '}
                  <Link to="/tenant/patient-login" className="auth-link">
                    Sign in
                  </Link>
                </span>
                <span>
                  <Link to="/tenant" className="auth-link">
                    Back to hospital site
                  </Link>
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}