import React from 'react';
import { Link } from 'react-router-dom';

const defaultHospital = {
  name: 'HeartBeat Medical Center',
  tagline: 'Compassionate care, modern systems, and trusted specialists for every patient.',
  region: 'Bamenda, North-West Region',
  phone: '+237 677 000 000',
  email: 'info@heartbeatmedical.cm',
  address: '12 Health Avenue, Bamenda, Cameroon',
  logoUrl: '',
  primaryColor: '#0FA89B',
  secondaryColor: '#1458B8',
  heroStat1: '50+',
  heroStat1Label: 'Specialist Doctors',
  heroStat2: '12K+',
  heroStat2Label: 'Patients Served',
  heroStat3: '98%',
  heroStat3Label: 'Satisfaction Rate',
};

const services = [
  {
    title: 'Instant Appointment Booking',
    text: 'Patients can schedule appointments quickly, choose departments, and select available time slots without waiting in long queues.',
    tint: 'teal',
    icon: 'calendar',
  },
  {
    title: 'Secure Patient Communication',
    text: 'Enable direct communication between patients and care teams through a secure and trackable messaging experience.',
    tint: 'blue',
    icon: 'chat',
  },
  {
    title: 'Digital Health Records',
    text: 'Keep patient records, prescriptions, lab results, and visit history organized in one secure system.',
    tint: 'orange',
    icon: 'record',
  },
  {
    title: 'Smart Reminders',
    text: 'Reduce missed appointments with automated reminders through SMS, email, and in-platform notifications.',
    tint: 'teal',
    icon: 'bell',
  },
  {
    title: 'Multiple Specialties',
    text: 'Showcase the hospital’s departments and specialist coverage so patients can easily find the right care.',
    tint: 'blue',
    icon: 'hospital',
  },
  {
    title: 'Private and Reliable',
    text: 'Protect patient data with secure access patterns and a modern healthcare experience that feels trustworthy.',
    tint: 'orange',
    icon: 'shield',
  },
];

const steps = [
  {
    number: '01',
    title: 'Create an Account',
    text: 'Patients sign up with their basic details and get immediate access to the hospital’s digital services.',
  },
  {
    number: '02',
    title: 'Choose a Service or Doctor',
    text: 'They browse specialists, departments, and available care options based on their needs.',
  },
  {
    number: '03',
    title: 'Book and Confirm',
    text: 'Patients select a time slot, receive confirmation, and get reminders before the visit.',
  },
  {
    number: '04',
    title: 'Follow Up Digitally',
    text: 'After the visit, they can review updates, messages, prescriptions, and future appointments.',
  },
];

const doctors = [
  {
    name: 'Dr. Emmanuel Fru',
    specialty: 'Cardiology',
    availability: 'Available Today',
    tint: 'blue',
  },
  {
    name: 'Dr. Grace Ngwa',
    specialty: 'Neurology',
    availability: 'Available Tomorrow',
    tint: 'teal',
  },
  {
    name: 'Dr. Victor Che',
    specialty: 'Pediatrics',
    availability: 'Next Thursday',
    tint: 'purple',
  },
  {
    name: 'Dr. Beatrice Nji',
    specialty: 'General Medicine',
    availability: 'Available Today',
    tint: 'orange',
  },
];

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

function ServiceIcon({ type }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (type) {
    case 'calendar':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="18" rx="3" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case 'chat':
      return (
        <svg {...common}>
          <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
        </svg>
      );
    case 'record':
      return (
        <svg {...common}>
          <path d="M14 2H7a2 2 0 0 0-2 2v16l4-3 4 3 4-3 4 3V8z" />
          <line x1="9" y1="9" x2="15" y2="9" />
          <line x1="9" y1="13" x2="15" y2="13" />
        </svg>
      );
    case 'bell':
      return (
        <svg {...common}>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
    case 'hospital':
      return (
        <svg {...common}>
          <path d="M3 21V7a2 2 0 0 1 2-2h6v16" />
          <path d="M11 21V3h8a2 2 0 0 1 2 2v16" />
          <path d="M8 10h.01" />
          <path d="M8 14h.01" />
          <path d="M16 10h.01" />
          <path d="M16 14h.01" />
          <path d="M13 7h2" />
          <path d="M14 6v2" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
  }
}

function DoctorAvatar({ tint, name }) {
  const initials = getInitials(name);

  return <div className={`doctor-avatar doctor-${tint}`}>{initials}</div>;
}

export default function TenantLandingPage() {
  const hospital = defaultHospital;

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
          --sky: #3a8fd6;
          --mint: #e6f7f5;
          --cream: #f7f9fc;
          --white: #ffffff;
          --text: #0b1e3d;
          --muted: #5a6b85;
          --border: #d6e2f0;
          --accent: #ff6b35;
          --purple-soft: #f0ecfb;
          --teal-soft: #e6f7f5;
          --blue-soft: #e8f0fb;
          --orange-soft: #fdf0e8;
          --shadow-md: 0 12px 40px rgba(11, 30, 61, 0.10);
          --shadow-lg: 0 18px 50px rgba(11, 30, 61, 0.16);
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: 'DM Sans', sans-serif;
          background: var(--cream);
          color: var(--text);
        }

        .tenant-page {
          min-height: 100vh;
          background: var(--cream);
          color: var(--text);
        }

        .tenant-page a {
          text-decoration: none;
        }

        .tenant-nav {
          position: sticky;
          top: 0;
          z-index: 40;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 48px;
          background: rgba(11, 30, 61, 0.96);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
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

        .tenant-brand-text {
          min-width: 0;
        }

        .tenant-brand-name {
          font-family: 'Syne', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          color: #fff;
          line-height: 1.1;
        }

        .tenant-brand-sub {
          font-size: 0.74rem;
          color: rgba(255, 255, 255, 0.55);
          margin-top: 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 260px;
        }

        .tenant-nav-links {
          display: flex;
          gap: 28px;
        }

        .tenant-nav-links a {
          color: rgba(255, 255, 255, 0.72);
          font-size: 0.9rem;
          transition: color 0.2s ease;
        }

        .tenant-nav-links a:hover {
          color: #fff;
        }

        .tenant-nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .btn-outline-sm,
        .btn-filled-sm,
        .btn-primary,
        .btn-secondary,
        .btn-white,
        .btn-ghost {
          border: none;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.25s ease;
        }

        .btn-outline-sm {
          padding: 9px 18px;
          border: 1px solid rgba(255,255,255,0.28);
          background: transparent;
          color: #fff;
          border-radius: 8px;
          font-size: 0.85rem;
        }

        .btn-outline-sm:hover {
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.55);
        }

        .btn-filled-sm {
          padding: 9px 18px;
          background: var(--tenant-primary);
          color: #fff;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .btn-filled-sm:hover {
          filter: brightness(0.95);
          transform: translateY(-1px);
        }

        .tenant-hero {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          align-items: center;
          gap: 32px;
          padding: 0 48px;
          background: var(--navy);
          position: relative;
          overflow: hidden;
        }

        .tenant-hero::before {
          content: '';
          position: absolute;
          right: -120px;
          top: -120px;
          width: 620px;
          height: 620px;
          border-radius: 50%;
          background: radial-gradient(circle, color-mix(in srgb, var(--tenant-primary) 22%, transparent) 0%, transparent 70%);
          pointer-events: none;
        }

        .tenant-hero-left {
          padding-top: 88px;
          position: relative;
          z-index: 1;
        }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: color-mix(in srgb, var(--tenant-primary) 16%, transparent);
          border: 1px solid color-mix(in srgb, var(--tenant-primary) 32%, transparent);
          color: var(--tenant-primary);
          border-radius: 999px;
          padding: 6px 15px;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          margin-bottom: 24px;
        }

        .hero-tag-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--tenant-primary);
        }

        .tenant-hero h1 {
          font-family: 'Syne', sans-serif;
          font-size: 3.7rem;
          line-height: 1.08;
          color: #fff;
          margin: 0 0 18px;
          max-width: 680px;
        }

        .tenant-hero h1 span {
          color: var(--tenant-primary);
        }

        .hero-sub {
          font-size: 1.03rem;
          color: rgba(255,255,255,0.68);
          line-height: 1.75;
          max-width: 520px;
          margin-bottom: 34px;
        }

        .hero-btns {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
        }

        .btn-primary {
          padding: 16px 28px;
          background: var(--tenant-primary);
          color: #fff;
          border-radius: 10px;
          font-size: 0.98rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 8px 24px color-mix(in srgb, var(--tenant-primary) 35%, transparent);
        }

        .btn-primary:hover {
          filter: brightness(0.96);
          transform: translateY(-2px);
        }

        .btn-secondary {
          padding: 16px 28px;
          background: transparent;
          border: 1.5px solid rgba(255,255,255,0.28);
          color: #fff;
          border-radius: 10px;
          font-size: 0.98rem;
          font-weight: 500;
        }

        .btn-secondary:hover {
          background: rgba(255,255,255,0.06);
          border-color: rgba(255,255,255,0.55);
        }

        .hero-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 30px;
          margin-top: 48px;
          padding-top: 28px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        .stat-item .number {
          font-family: 'Syne', sans-serif;
          font-size: 1.9rem;
          font-weight: 700;
          color: #fff;
        }

        .stat-item .label {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.5);
          margin-top: 4px;
        }

        .tenant-hero-right {
          padding-top: 110px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .card-float {
          width: 100%;
          max-width: 390px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 18px;
          padding: 22px 24px;
          backdrop-filter: blur(8px);
        }

        .card-float-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .card-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 0.82rem;
          font-weight: 700;
          background: linear-gradient(135deg, var(--tenant-secondary), var(--tenant-primary));
        }

        .card-name {
          color: #fff;
          font-size: 0.92rem;
          font-weight: 600;
        }

        .card-title {
          color: rgba(255,255,255,0.5);
          font-size: 0.75rem;
          margin-top: 2px;
        }

        .appt-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          background: rgba(255,255,255,0.05);
          border-radius: 10px;
          padding: 12px 14px;
          margin-bottom: 10px;
        }

        .appt-row:last-child {
          margin-bottom: 0;
        }

        .appt-info .time {
          color: #fff;
          font-size: 0.86rem;
          font-weight: 600;
        }

        .appt-info .dept {
          color: rgba(255,255,255,0.55);
          font-size: 0.75rem;
          margin-top: 3px;
        }

        .badge {
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 700;
          white-space: nowrap;
        }

        .badge-confirmed {
          background: rgba(10,168,155,0.18);
          color: #7df3e5;
        }

        .badge-pending {
          background: rgba(245,166,35,0.16);
          color: #ffd27a;
        }

        .badge-available {
          background: rgba(255,255,255,0.10);
          color: rgba(255,255,255,0.7);
        }

        .live-card {
          background: color-mix(in srgb, var(--tenant-primary) 12%, rgba(255,255,255,0.04));
          border-color: color-mix(in srgb, var(--tenant-primary) 30%, rgba(255,255,255,0.08));
        }

        .live-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .live-icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          background: linear-gradient(135deg, var(--tenant-primary), var(--tenant-secondary));
          font-size: 1.1rem;
          flex-shrink: 0;
        }

        .live-title {
          color: #fff;
          font-size: 0.88rem;
          font-weight: 600;
        }

        .live-sub {
          color: rgba(255,255,255,0.55);
          font-size: 0.75rem;
          margin-top: 3px;
        }

        .live-dot {
          margin-left: auto;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--tenant-primary);
        }

        .section {
          padding: 96px 48px;
        }

        .section-light {
          background: var(--cream);
        }

        .section-white {
          background: #fff;
        }

        .section-dark {
          background: var(--navy);
        }

        .section-label {
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--tenant-primary);
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: 2.5rem;
          line-height: 1.15;
          color: var(--navy);
          margin: 0 0 14px;
          max-width: 620px;
        }

        .section-sub {
          color: var(--muted);
          font-size: 1rem;
          line-height: 1.75;
          max-width: 560px;
          margin: 0 0 52px;
        }

        .section-dark .section-title {
          color: #fff;
        }

        .section-dark .section-sub {
          color: rgba(255,255,255,0.62);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .feature-card {
          background: #fff;
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 30px 26px;
          transition: all 0.25s ease;
        }

        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }

        .feature-icon {
          width: 50px;
          height: 50px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
        }

        .feature-icon.teal {
          background: var(--teal-soft);
          color: var(--tenant-primary);
        }

        .feature-icon.blue {
          background: var(--blue-soft);
          color: var(--tenant-secondary);
        }

        .feature-icon.orange {
          background: var(--orange-soft);
          color: var(--accent);
        }

        .feature-card h3 {
          font-size: 1.05rem;
          color: var(--navy);
          margin: 0 0 8px;
        }

        .feature-card p {
          font-size: 0.92rem;
          color: var(--muted);
          line-height: 1.7;
          margin: 0;
        }

        .steps {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0;
        }

        .step {
          padding: 28px 24px;
          position: relative;
        }

        .step:not(:last-child)::after {
          content: '→';
          position: absolute;
          right: -10px;
          top: 44px;
          color: rgba(255,255,255,0.18);
          font-size: 1.5rem;
        }

        .step-num {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: color-mix(in srgb, var(--tenant-primary) 18%, transparent);
          border: 1.5px solid color-mix(in srgb, var(--tenant-primary) 40%, transparent);
          color: var(--tenant-primary);
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 18px;
        }

        .step h3 {
          color: #fff;
          margin: 0 0 8px;
          font-size: 1rem;
        }

        .step p {
          color: rgba(255,255,255,0.56);
          font-size: 0.88rem;
          line-height: 1.65;
          margin: 0;
        }

        .doctors-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .doctor-card {
          border: 1px solid var(--border);
          border-radius: 18px;
          overflow: hidden;
          background: #fff;
          transition: all 0.25s ease;
        }

        .doctor-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
        }

        .doctor-head {
          height: 152px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .doctor-blue {
          background: linear-gradient(135deg, #e8f0fb, #c8d9f5);
          color: #1458b8;
        }

        .doctor-teal {
          background: linear-gradient(135deg, #e6f7f5, #b8ece8);
          color: #0fa89b;
        }

        .doctor-purple {
          background: linear-gradient(135deg, #f0ecfb, #d8c8f5);
          color: #6c3fc5;
        }

        .doctor-orange {
          background: linear-gradient(135deg, #fdf0e8, #f5d8be);
          color: #ff6b35;
        }

        .doctor-avatar {
          width: 74px;
          height: 74px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.05rem;
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.4);
          background: rgba(255,255,255,0.42);
        }

        .doctor-info {
          padding: 18px;
        }

        .doctor-info h4 {
          margin: 0 0 4px;
          font-size: 0.96rem;
          color: var(--navy);
        }

        .doctor-specialty {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--tenant-primary);
          margin-bottom: 10px;
        }

        .doctor-avail {
          font-size: 0.76rem;
          color: var(--muted);
        }

        .tenant-cta {
          padding: 96px 48px;
          background: linear-gradient(135deg, var(--tenant-primary), var(--tenant-secondary));
          text-align: center;
        }

        .tenant-cta h2 {
          font-family: 'Syne', sans-serif;
          font-size: 2.7rem;
          color: #fff;
          margin: 0 0 16px;
        }

        .tenant-cta p {
          color: rgba(255,255,255,0.84);
          font-size: 1.02rem;
          margin: 0 0 34px;
        }

        .cta-btns {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 14px;
        }

        .btn-white {
          padding: 16px 34px;
          background: #fff;
          color: var(--navy);
          border-radius: 10px;
          font-size: 0.98rem;
          font-weight: 700;
        }

        .btn-white:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.16);
        }

        .btn-ghost {
          padding: 16px 34px;
          background: transparent;
          border: 1.5px solid rgba(255,255,255,0.42);
          color: #fff;
          border-radius: 10px;
          font-size: 0.98rem;
          font-weight: 500;
        }

        .btn-ghost:hover {
          border-color: rgba(255,255,255,0.84);
          background: rgba(255,255,255,0.08);
        }

        .tenant-footer {
          background: var(--navy);
          padding: 58px 48px 28px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 42px;
          margin-bottom: 42px;
        }

        .footer-brand p {
          color: rgba(255,255,255,0.52);
          font-size: 0.88rem;
          line-height: 1.8;
          margin-top: 14px;
          max-width: 300px;
        }

        .footer-col h4 {
          color: #fff;
          font-size: 0.86rem;
          margin-bottom: 16px;
        }

        .footer-col a,
        .footer-col span {
          display: block;
          color: rgba(255,255,255,0.54);
          font-size: 0.84rem;
          margin-bottom: 11px;
        }

        .footer-col a:hover {
          color: var(--tenant-primary);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 24px;
          display: flex;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .footer-bottom p {
          color: rgba(255,255,255,0.35);
          font-size: 0.79rem;
          margin: 0;
        }

        @media (max-width: 1200px) {
          .features-grid,
          .doctors-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .steps {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px 8px;
          }

          .step:not(:last-child)::after {
            display: none;
          }
        }

        @media (max-width: 980px) {
          .tenant-nav {
            padding: 0 20px;
          }

          .tenant-nav-links {
            display: none;
          }

          .tenant-hero {
            grid-template-columns: 1fr;
            padding: 32px 20px 72px;
          }

          .tenant-hero-left,
          .tenant-hero-right {
            padding-top: 40px;
          }

          .tenant-hero h1 {
            font-size: 2.8rem;
          }

          .section,
          .tenant-cta,
          .tenant-footer {
            padding-left: 20px;
            padding-right: 20px;
          }

          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 640px) {
          .tenant-nav {
            height: auto;
            padding: 14px 16px;
            align-items: flex-start;
            flex-direction: column;
            gap: 14px;
          }

          .tenant-nav-actions {
            width: 100%;
            flex-wrap: wrap;
          }

          .btn-outline-sm,
          .btn-filled-sm {
            flex: 1;
            text-align: center;
          }

          .tenant-hero h1 {
            font-size: 2.25rem;
          }

          .hero-btns,
          .cta-btns {
            flex-direction: column;
          }

          .btn-primary,
          .btn-secondary,
          .btn-white,
          .btn-ghost {
            width: 100%;
            justify-content: center;
            text-align: center;
          }

          .hero-stats {
            gap: 18px;
          }

          .features-grid,
          .steps,
          .doctors-grid,
          .footer-grid {
            grid-template-columns: 1fr;
          }

          .section-title,
          .tenant-cta h2 {
            font-size: 2rem;
          }

          .tenant-brand-sub {
            max-width: 180px;
          }
        }
      `}</style>

      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <nav className="tenant-nav">
        <div className="tenant-brand">
          <TenantLogo hospital={hospital} />
          <div className="tenant-brand-text">
            <div className="tenant-brand-name">{hospital.name}</div>
            <div className="tenant-brand-sub">{hospital.region}</div>
          </div>
        </div>

        <div className="tenant-nav-links">
          <a href="#services">Services</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#doctors">Doctors</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="tenant-nav-actions">
          <Link to="/tenant/doctor-login" className="btn-outline-sm">
            Doctor Login
          </Link>
          <Link to="/tenant/admin-login" className="btn-outline-sm">
            Staff Login
          </Link>
          <Link to="/tenant/patient-login" className="btn-filled-sm">
            Patient Login
          </Link>
        </div>
      </nav>

      <section className="tenant-hero">
        <div className="tenant-hero-left">
          <div className="hero-tag">
            <span className="hero-tag-dot" />
            Trusted Hospital Care
          </div>

          <h1>
            Welcome to <span>{hospital.name}</span>
          </h1>

          <p className="hero-sub">
            {hospital.tagline} Book appointments, discover available specialists,
            and access modern digital healthcare services built for your hospital community.
          </p>

          <div className="hero-btns">
            <Link to="/tenant/book-appointment" className="btn-primary">
              Book Appointment
            </Link>
            <Link to="/tenant/patient-login" className="btn-secondary">
              Patient Portal
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="number">{hospital.heroStat1}</div>
              <div className="label">{hospital.heroStat1Label}</div>
            </div>
            <div className="stat-item">
              <div className="number">{hospital.heroStat2}</div>
              <div className="label">{hospital.heroStat2Label}</div>
            </div>
            <div className="stat-item">
              <div className="number">{hospital.heroStat3}</div>
              <div className="label">{hospital.heroStat3Label}</div>
            </div>
          </div>
        </div>

        <div className="tenant-hero-right">
          <div className="card-float">
            <div className="card-float-header">
              <div className="card-avatar">{getInitials(hospital.name)}</div>
              <div>
                <div className="card-name">Featured Appointments</div>
                <div className="card-title">{hospital.name}</div>
              </div>
            </div>

            <div className="appt-row">
              <div className="appt-info">
                <div className="time">09:00 AM Today</div>
                <div className="dept">Cardiology Consultation</div>
              </div>
              <span className="badge badge-confirmed">Confirmed</span>
            </div>

            <div className="appt-row">
              <div className="appt-info">
                <div className="time">11:30 AM Tomorrow</div>
                <div className="dept">General Medicine</div>
              </div>
              <span className="badge badge-pending">Pending</span>
            </div>

            <div className="appt-row">
              <div className="appt-info">
                <div className="time">02:00 PM Friday</div>
                <div className="dept">Neurology</div>
              </div>
              <span className="badge badge-available">Available</span>
            </div>
          </div>

          <div className="card-float live-card">
            <div className="live-row">
              <div className="live-icon">✚</div>
              <div>
                <div className="live-title">Hospital Contact Ready</div>
                <div className="live-sub">Reach the care team quickly through the tenant portal.</div>
              </div>
              <div className="live-dot" />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section section-light">
        <div className="section-label">Why Choose Us</div>
        <h2 className="section-title">Healthcare made simpler for every patient and every visit.</h2>
        <p className="section-sub">
          This landing page is designed to reflect the tenant hospital’s own brand while keeping
          the modern OmniHealth experience consistent across all hospitals.
        </p>

        <div className="features-grid">
          {services.map((service) => (
            <div key={service.title} className="feature-card">
              <div className={`feature-icon ${service.tint}`}>
                <ServiceIcon type={service.icon} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="section section-dark">
        <div className="section-label">How It Works</div>
        <h2 className="section-title">A smooth patient journey from first click to follow-up care.</h2>
        <p className="section-sub">
          Patients should be able to access care without friction, while the hospital keeps its
          own branded public presence inside the OmniHealth tenant ecosystem.
        </p>

        <div className="steps">
          {steps.map((step) => (
            <div key={step.number} className="step">
              <div className="step-num">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="doctors" className="section section-white">
        <div className="section-label">Meet Our Team</div>
        <h2 className="section-title">Specialist doctors presented in the hospital’s own identity.</h2>
        <p className="section-sub">
          These can later be loaded dynamically from each tenant hospital’s approved doctor records.
        </p>

        <div className="doctors-grid">
          {doctors.map((doctor) => (
            <div key={doctor.name} className="doctor-card">
              <div className={`doctor-head doctor-${doctor.tint}`}>
                <DoctorAvatar tint={doctor.tint} name={doctor.name} />
              </div>
              <div className="doctor-info">
                <h4>{doctor.name}</h4>
                <div className="doctor-specialty">{doctor.specialty}</div>
                <div className="doctor-avail">{doctor.availability}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="tenant-cta">
        <h2>Ready to access care with {hospital.name}?</h2>
        <p>
          Start with appointment booking, patient login, or reach the hospital directly for support.
        </p>

        <div className="cta-btns">
          <Link to="/tenant/book-appointment" className="btn-white">
            Book Appointment
          </Link>
          <Link to="/tenant/patient-login" className="btn-ghost">
            Patient Login
          </Link>
        </div>
      </section>

      <footer id="contact" className="tenant-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="tenant-brand">
              <TenantLogo hospital={hospital} />
              <div className="tenant-brand-text">
                <div className="tenant-brand-name">{hospital.name}</div>
                <div className="tenant-brand-sub">{hospital.region}</div>
              </div>
            </div>

            <p>
              {hospital.name} uses OmniHealth to deliver a modern, branded, and accessible care
              experience for patients, doctors, and hospital staff.
            </p>
          </div>

          <div className="footer-col">
            <h4>Patient Access</h4>
            <Link to="/tenant/book-appointment">Book Appointment</Link>
            <Link to="/tenant/patient-login">Patient Login</Link>
            <Link to="/tenant/services">Hospital Services</Link>
            <Link to="/tenant/doctors">Doctors</Link>
          </div>

          <div className="footer-col">
            <h4>Hospital Portal</h4>
            <Link to="/tenant/doctor-login">Doctor Login</Link>
            <Link to="/tenant/admin-login">Staff Login</Link>
            <Link to="/tenant/support">Support</Link>
            <Link to="/tenant/privacy">Privacy</Link>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <span>{hospital.phone}</span>
            <span>{hospital.email}</span>
            <span>{hospital.address}</span>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {hospital.name}. Powered by OmniHealth.</p>
          <p>Tenant hospital portal · Secure patient access · Branded healthcare experience</p>
        </div>
      </footer>
    </div>
  );
}