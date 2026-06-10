import React from 'react';

export default function CTABanner() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28">
      <div
        className="relative overflow-hidden rounded-3xl px-6 sm:px-10 lg:px-16 py-12 sm:py-16 flex flex-col md:flex-row items-center justify-between gap-8"
        style={{ background: 'linear-gradient(135deg, #005f73 0%, #0a9396 100%)' }}
      >
        {/* Decorative blobs */}
        <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/[0.06] pointer-events-none" />
        <div className="absolute -bottom-20 left-[30%] w-52 h-52 rounded-full bg-white/[0.05] pointer-events-none" />

        {/* Text */}
        <div className="relative z-10 text-center md:text-left">
          <div
            className="font-display font-bold text-white tracking-tight mb-3 leading-tight"
            style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)' }}
          >
            Ready to Join the OmniHealth Network?
          </div>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
            Register your hospital today and give your patients access to seamless digital
            booking, real-time notifications, and a dedicated admin dashboard.
          </p>
        </div>

        {/* Button */}
        <a
          href="/create-hospital"
          className="btn-w relative z-10 flex-shrink-0 bg-white text-teal-dark no-underline px-8 py-3.5 rounded-full text-[0.95rem] font-semibold transition-all duration-200 whitespace-nowrap"
        >
          Create Hospital Account
        </a>
      </div>
    </div>
  );
}
