import React, { useState, useEffect } from 'react';
import Logo from './Logo';

const NAV_LINKS = [
  { label: 'Home',      href: '#home' },
  { label: 'About',     href: '#about' },
  { label: 'Services',  href: '#services' },
  { label: 'Hospitals', href: '#hospitals' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-teal-DEFAULT/10 transition-shadow duration-300 ${
        scrolled ? 'shadow-card' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2.5 no-underline flex-shrink-0">
          <Logo />
          <span className="font-display text-xl font-bold text-teal-dark tracking-tight">
            Omni<span className="text-accent">Health</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-0.5 list-none m-0 p-0">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="nlink block px-4 py-2 text-sm font-medium text-textsec no-underline rounded-lg transition-colors duration-200"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="/create-hospital"
            className="btn-t hidden sm:inline-block bg-teal text-white no-underline px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap"
          >
            Create Hospital
          </a>
          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg hover:bg-teal-pale transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" className="w-5 h-5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" className="w-5 h-5">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="flex flex-col md:hidden bg-white border-t border-teal-DEFAULT/10 px-4 pb-4 pt-2 gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={handleNavClick}
              className="block px-4 py-3 text-sm font-medium text-textsec no-underline rounded-lg hover:bg-teal-pale transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/create-hospital"
            onClick={handleNavClick}
            className="btn-t mt-2 block text-center bg-teal text-white no-underline px-5 py-3 rounded-full text-sm font-semibold transition-all duration-200"
          >
            Create Hospital
          </a>
        </div>
      )}
    </nav>
  );
}
