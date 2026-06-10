import React from 'react';

const SERVICES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" strokeLinecap="round" className="w-6 h-6">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    title: 'Smart Appointment Booking',
    desc: 'Patients browse doctor availability and book slots in real-time, with automatic conflict detection and instant SMS confirmation.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" strokeLinecap="round" className="w-6 h-6">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: 'Doctor Management',
    desc: 'Hospital admins manage doctor profiles, specializations, and weekly schedules. Doctors log in to their own portal to view their queue.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" strokeLinecap="round" className="w-6 h-6">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8m-4-4v4" />
      </svg>
    ),
    title: 'Hospital Dashboard',
    desc: 'A powerful admin dashboard for each hospital to manage staff, services, track appointments, and generate performance reports.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" strokeLinecap="round" className="w-6 h-6">
        <path d="M22 16.92v3a2 2 0 01-2.18 2A19.8 19.8 0 013.08 4.18 2 2 0 015 2h3a2 2 0 012 1.72 12.05 12.05 0 00.7 2.81 2 2 0 01-.45 2.11L9.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.34 1.85.573 2.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
    title: 'SMS Notifications',
    desc: "Powered by Africa's Talking API, patients receive instant SMS reminders for upcoming appointments, confirmations, and updates.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" strokeLinecap="round" className="w-6 h-6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Verified Registration',
    desc: 'Hospitals submit MINSANTE documentation for verification. Our super admin reviews and approves registrations to ensure quality.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" strokeLinecap="round" className="w-6 h-6">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'Analytics & Reports',
    desc: 'Super admins and hospital admins access real-time analytics — appointment volumes, doctor performance, and subscription stats.',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-offwhite">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-teal bg-teal-pale px-4 py-1.5 rounded-full mb-4">
            What We Offer
          </span>
          <h2
            className="font-display font-bold tracking-tight text-navy leading-tight mb-4"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
          >
            Services Designed for Modern Healthcare
          </h2>
          <p className="text-base text-textsec leading-relaxed max-w-xl mx-auto">
            From appointment management to real-time notifications, OmniHealth covers every
            touchpoint in the patient journey.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="scard bg-white rounded-2xl p-6 sm:p-8 border border-teal-DEFAULT/[0.08] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-lg hover:border-teal-light cursor-default"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-teal-pale flex items-center justify-center mb-5">
                {s.icon}
              </div>
              <div className="font-display text-base sm:text-lg font-semibold text-navy mb-2">
                {s.title}
              </div>
              <div className="text-sm text-textsec leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
