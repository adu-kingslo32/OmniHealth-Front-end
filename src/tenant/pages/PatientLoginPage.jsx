import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const defaultHospital = {
  name: 'HeartBeat Medical Center',
  region: 'Bamenda, North-West Region',
  primaryColor: '#0FA89B',
  secondaryColor: '#1458B8',
};

function getInitials(name = '') {
  return name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
}

function TenantLogo({ hospital }) {
  if (hospital.logoUrl) {
    return <img src={hospital.logoUrl} alt={`${hospital.name} logo`} className="tenant-logo-image" />;
  }
  return <div className="tenant-logo-fallback">{getInitials(hospital.name)}</div>;
}

export default function PatientLoginPage() {
  const hospital = defaultHospital;
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/portal/dashboard';

  // ✅ Use AuthContext instead of raw axios + localStorage
  const { login } = useAuth();

  const [formData, setFormData] = useState({ emailOrPhone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError('');
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.emailOrPhone || !formData.password) {
      setError('Please enter your email or phone number and your password.');
      return;
    }

    setLoading(true);
    try {
      // TODO: swap this block with real API call when backend is ready:
      // const res = await axios.post('http://localhost:5000/api/patients/login', {
      //   emailOrPhone: formData.emailOrPhone,
      //   password: formData.password,
      // });
      // login({ ...res.data.patient, role: 'patient' }, res.data.token);

      // ✅ Demo login — goes through AuthContext properly
      await new Promise((r) => setTimeout(r, 800));
      login(
        {
          id: 1,
          name: 'Jean-Paul Mbarga',
          email: formData.emailOrPhone,
          phone: '+237 677 000 000',
          hospitalName: hospital.name,
          role: 'patient',   // ← required for ProtectedRoute to pass
        },
        'demo_patient_token'
      );

      navigate(from, { replace: true });

    } catch (err) {
      if (err.response) {
        setError(err.response.data?.message || 'Incorrect email/phone or password.');
      } else if (err.request) {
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
          --shadow-md: 0 12px 40px rgba(11, 30, 61, 0.10);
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
          max-width: 1080px;
          border-radius: 28px;
          background: linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02));
          border: 1px solid rgba(255,255,255,0.12);
          box-shadow: 0 26px 80px rgba(0,0,0,0.55);
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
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
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.08);
        }
        .tenant-brand-text { min-width: 0; }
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
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 260px;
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
          color: rgba(226,232,240,0.8);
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
          background: rgba(247,249,252,0.98);
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 24px;
        }
        .tenant-auth-form-header { margin-bottom: 12px; }
        .tenant-auth-form-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--navy);
          margin: 0 0 4px;
        }
        .tenant-auth-form-sub {
          font-size: 0.9rem;
          color: var(--muted);
          margin: 0;
        }
        form { display: flex; flex-direction: column; gap: 18px; }
        .field { display: flex; flex-direction: column; gap: 6px; }
        .field label { font-size: 0.82rem; font-weight: 600; color: #1f2937; }
        .field-input {
          height: 46px;
          border-radius: 12px;
          border: 1px solid var(--border);
          padding: 0 12px;
          font-size: 0.9rem;
          outline: none;
          background: #f9fbff;
          transition: all 0.2s ease;
          font-family: 'DM Sans', sans-serif;
        }
        .field-input:focus {
          border-color: var(--tenant-primary);
          box-shadow: 0 0 0 1px rgba(15,168,155,0.28);
          background: #ffffff;
        }
        .auth-error {
          font-size: 0.82rem;
          color: #b91c1c;
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 10px;
          padding: 8px 10px;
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
          font-family: 'DM Sans', sans-serif;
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
        .auth-footer-links {
          font-size: 0.8rem;
          color: var(--muted);
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        @media (max-width: 920px) {
          .tenant-auth-shell { grid-template-columns: 1fr; }
          .tenant-auth-left { display: none; }
          .tenant-auth-right { padding: 28px 22px; }
        }
        @media (max-width: 640px) {
          .tenant-auth-shell { border-radius: 0; border: none; box-shadow: none; }
          .tenant-page { padding: 0; background: var(--navy); }
          .tenant-auth-right { min-height: 100vh; }
        }
      `}</style>

      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <div className="tenant-auth-shell">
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
                Patient portal
              </span>
            </div>
            <div className="tenant-auth-main">
              <h1 className="tenant-auth-title">
                Sign in to <span>your care</span>
              </h1>
              <p className="tenant-auth-sub">
                Access appointments, visit history, and follow-up notes securely, inside the
                branded hospital tenant portal powered by OmniHealth.
              </p>
              <div className="tenant-auth-highlight">
                Your account is specific to this hospital. You will see only your visits and
                information linked to this hospital's care team.
              </div>
            </div>
          </div>
          <div className="tenant-auth-footer">
            Secure patient access · Encrypted data · Powered by OmniHealth
          </div>
        </div>

        <div className="tenant-auth-right">
          <div className="tenant-auth-form-header">
            <h2 className="tenant-auth-form-title">Patient Login</h2>
            <p className="tenant-auth-form-sub">
              Enter the email or phone number you used to create your account.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>Email address or phone number</label>
              <input
                type="text"
                name="emailOrPhone"
                value={formData.emailOrPhone}
                onChange={handleChange}
                className="field-input"
                placeholder="you@example.com or +237 6XX XXX XXX"
                autoComplete="username"
              />
            </div>

            <div className="field">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="field-input"
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </div>

            {error && <div className="auth-error">⚠️ {error}</div>}

            <button type="submit" className="auth-primary-btn" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign in →'}
            </button>

            <div className="auth-secondary-row">
              <span>
                New patient?{' '}
                <Link to="/tenant/patient-register" className="auth-link">
                  Create an account
                </Link>
              </span>
              <span>
                <Link to="/tenant" className="auth-link">
                  Back to hospital site
                </Link>
              </span>
            </div>

            <div className="auth-footer-links">
              <span>Need help signing in?</span>
              <Link to="/tenant/support" className="auth-link">Contact hospital support</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}