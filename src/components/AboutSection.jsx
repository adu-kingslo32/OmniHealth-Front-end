import React from 'react';

const VALUES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" strokeLinecap="round" className="w-5 h-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Verified Hospitals Only',
    desc: 'Every hospital is reviewed and approved by our super admins before going live on the platform.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" strokeLinecap="round" className="w-5 h-5">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
      </svg>
    ),
    title: 'Multi-Tenant Architecture',
    desc: 'Each hospital gets its own secure, isolated workspace with custom subdomains and branding.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" strokeLinecap="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    title: 'Real-Time Booking',
    desc: 'Patients book appointments instantly with live conflict detection and SMS confirmations.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* ── Images ── */}
          <div className="relative h-[360px] sm:h-[420px] lg:h-[480px]">
            {/* Main photo */}
            <div className="absolute left-0 top-0 w-[58%] sm:w-[55%] h-[90%] rounded-2xl overflow-hidden shadow-card-lg">
              <img
                src="https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=600&q=90&fit=crop&crop=top"
                alt="Female doctor in white coat"
                className="w-full h-full object-cover object-top"
              />
            </div>
            {/* Secondary photo */}
            <div className="absolute right-0 bottom-0 w-[46%] sm:w-[44%] h-[68%] rounded-2xl overflow-hidden shadow-card border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&q=90&fit=crop&crop=center"
                alt="Doctor consulting patient"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Badge */}
            <div className="absolute top-1/2 right-[-10px] sm:right-[-20px] -translate-y-1/2 bg-teal text-white rounded-2xl px-4 sm:px-5 py-4 text-center shadow-card z-10">
              <div className="font-display text-2xl sm:text-3xl font-bold">98%</div>
              <div className="text-[0.7rem] sm:text-xs opacity-85 mt-1 leading-tight">Patient<br />Satisfaction</div>
            </div>
          </div>

          {/* ── Text ── */}
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-teal bg-teal-pale px-4 py-1.5 rounded-full mb-4">
              About OmniHealth
            </span>
            <h2
              className="font-display font-bold tracking-tight text-navy leading-tight mb-4"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
            >
              Healthcare That Puts People First
            </h2>
            <p className="text-base text-textsec leading-relaxed mb-8">
              OmniHealth is a multi-tenant digital health platform built to transform how hospitals,
              doctors, and patients connect. We empower healthcare facilities to manage their
              operations digitally while giving patients seamless access to quality care.
            </p>

            <div className="flex flex-col gap-4">
              {VALUES.map((v) => (
                <div
                  key={v.title}
                  className="vitem flex gap-4 items-start p-4 sm:p-5 rounded-xl border border-teal-DEFAULT/10 transition-all duration-200 cursor-default"
                >
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-teal-pale flex items-center justify-center flex-shrink-0">
                    {v.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-sm sm:text-base text-navy mb-1">{v.title}</div>
                    <div className="text-sm text-textmuted leading-relaxed">{v.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
