import React from 'react';

const FLOAT_CARDS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" className="w-5 h-5">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    bg: 'bg-teal-pale',
    label: 'Appointments Today',
    value: '1,248 Bookings',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#ee9b00" strokeWidth="2" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
      </svg>
    ),
    bg: 'bg-accent-light',
    label: 'Response Time',
    value: 'Under 2 minutes',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" className="w-5 h-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    bg: 'bg-teal-pale',
    label: 'Verified Hospitals',
    value: '200+ Approved',
  },
];

const STATS = [
  { num: '200+',  label: 'Hospitals' },
  { num: '1,400+', label: 'Specialists' },
  { num: '50k+',  label: 'Patients Served' },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-[68px]"
    >
      {/* Blurred background photo */}
      <div className="hero-bg" />
      <div className="hero-overlay" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="animate-fadeUp1 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full mb-6 uppercase tracking-widest">
            <span className="pdot" />
            Trusted Healthcare Platform
          </div>

          {/* Headline */}
          <h1
            className="animate-fadeUp2 font-display font-bold text-white leading-[1.08] tracking-tight mb-6"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4rem)' }}
          >
            Your Health,<br />
            Our{' '}
            <span style={{ color: '#94d2bd', position: 'relative', display: 'inline-block' }}>
              Priority
            </span>{' '}
            —<br />
            Every Day
          </h1>

          {/* Subtext */}
          <p className="animate-fadeUp3 text-base sm:text-lg text-white/75 leading-relaxed mb-8 max-w-xl">
            OmniHealth connects patients with verified hospitals and specialist doctors across
            the country. Book appointments, access care, and manage your health — all in one place.
          </p>

          {/* CTAs */}
          <div className="animate-fadeUp4 flex flex-wrap gap-3">
            <a
              href="#services"
              className="btn-t bg-teal text-white no-underline px-7 py-3.5 rounded-full text-[0.95rem] font-semibold transition-all duration-200"
            >
              Explore Services
            </a>
            <a
              href="#hospitals"
              className="btn-o border-2 border-white/60 text-white no-underline px-7 py-3.5 rounded-full text-[0.95rem] font-semibold transition-all duration-200 hover:border-white"
            >
              Find a Hospital
            </a>
          </div>

          {/* Stats */}
          <div className="animate-fadeUp5 stat-divider mt-10 pt-8 grid grid-cols-3 gap-4 sm:gap-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {s.num}
                </div>
                <div className="text-xs sm:text-sm text-white/55 font-medium mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating info cards — desktop only */}
        <div className="hidden lg:flex flex-col gap-3 absolute right-8 xl:right-16 top-1/2 -translate-y-1/2">
          {FLOAT_CARDS.map((c) => (
            <div
              key={c.label}
              className="bg-white/95 backdrop-blur rounded-2xl px-5 py-4 shadow-card-lg flex items-center gap-3 w-60"
            >
              <div className={`w-10 h-10 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0`}>
                {c.icon}
              </div>
              <div>
                <div className="text-[0.7rem] text-textmuted">{c.label}</div>
                <div className="font-semibold text-navy text-sm">{c.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/50 hover:text-white/80 transition-colors no-underline"
        aria-label="Scroll down"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-5 h-5 animate-bounce2"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
