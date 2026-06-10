import React from 'react';
import Logo from './Logo';

const PLATFORM_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Hospitals', href: '#hospitals' },
];

const HOSPITAL_LINKS = [
  { label: 'Register', href: '/create-hospital' },
  { label: 'Pricing Plans', href: '/pricing' },
  { label: 'Documentation', href: '/documentation' },
];

const SUPPORT_LINKS = [
  { label: 'Contact Us', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-of-service' },
];

function LinkList({ links }) {
  return (
    <ul className="list-none flex flex-col gap-2.5 p-0 m-0">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            className="text-white/55 no-underline text-sm hover:text-teal-light transition-colors duration-200"
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy text-white/60 px-4 sm:px-6 lg:px-8 pt-14 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-10 border-b border-white/[0.08] mb-6">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <Logo size={32} />
              <span className="font-display text-xl font-bold text-white">OmniHealth</span>
            </div>
            <p className="text-sm leading-relaxed text-white/50 max-w-[260px]">
              Connecting patients with verified hospitals across Cameroon. Built with care,
              powered by technology.
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="text-[0.72rem] font-semibold uppercase tracking-widest text-white/35 mb-4">
              Platform
            </div>
            <LinkList links={PLATFORM_LINKS} />
          </div>

          <div>
            <div className="text-[0.72rem] font-semibold uppercase tracking-widest text-white/35 mb-4">
              For Hospitals
            </div>
            <LinkList links={HOSPITAL_LINKS} />
          </div>

          <div>
            <div className="text-[0.72rem] font-semibold uppercase tracking-widest text-white/35 mb-4">
              Support
            </div>
            <LinkList links={SUPPORT_LINKS} />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/30">
          <span>© {new Date().getFullYear()} OmniHealth. All rights reserved.</span>
          <span>Built with ❤️ for better healthcare</span>
        </div>
      </div>
    </footer>
  );
}