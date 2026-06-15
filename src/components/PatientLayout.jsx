import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { usePatientAuth } from '../context/AuthContext';
import Logo from './Logo';

const NAV_ITEMS = [
  {
    label: 'Dashboard',
    to: '/portal/dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
  {
    label: 'Find Doctors',
    to: '/portal/doctors',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87"/>
        <path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
  },
  {
    label: 'Book Appointment',
    to: '/portal/book',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <rect x="3" y="4" width="18" height="18" rx="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
        <line x1="12" y1="15" x2="12" y2="15" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Appointments & Calendar',
    to: '/portal/appointments',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
  },
  
 {
    label: 'Notifications',
    to: '/portal/notifications',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 01-3.46 0"/>
      </svg>
    ),
    badge: 3,
  },
  {
    label: 'Profile',
    to: '/portal/profile',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
];

export default function PatientLayout({ children, title, subtitle }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { patient, logout } = usePatientAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/tenant/patient-login');
  };

  const initials = patient?.name
    ? patient.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'P';

  return (
    <div className="flex h-screen overflow-hidden bg-offwhite font-body">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:relative z-40 flex flex-col h-screen bg-navy border-r border-white/[0.07] transition-all duration-300 flex-shrink-0
          ${collapsed ? 'w-[72px]' : 'w-[240px]'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        Logo
        <div className="flex items-center gap-3 px-4 h-[68px] border-b border-white/[0.07] flex-shrink-0">
          {/* Hospital badge */}
          {!collapsed && (
            <div className="mx-3 mt-3 mb-1 px-3 py-2 rounded-xl bg-teal-dark/60 border border-teal/30">
              <p className="text-[0.6rem] text-teal-light/60 uppercase tracking-widest font-semibold">Hospital</p>
              <p className="text-white text-xs font-semibold truncate mt-0.5">
                {patient?.hospitalName ?? 'OmniHealth Portal'}
              </p>
            </div>
          )}
          {/* <Logo size={36} />
          {!collapsed && (
            <span className="font-display text-lg font-bold text-white tracking-tight whitespace-nowrap">
              Omni<span className="text-teal-light">Health</span>
            </span>
          )} */}
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="ml-auto text-white/40 hover:text-white transition-colors hidden md:block"
            aria-label="Toggle sidebar"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              {collapsed
                ? <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>
                : <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>
              }
            </svg>
          </button>
        </div>

        xx

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          <ul className="flex flex-col gap-0.5 list-none p-0 m-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/portal/dashboard'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 no-underline group relative
                    ${isActive
                      ? 'bg-teal text-white shadow-md'
                      : 'text-white/55 hover:text-white hover:bg-white/[0.07]'
                    }`
                  }
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
                  {!collapsed && item.badge && (
                    <span className="ml-auto bg-accent text-white text-[0.6rem] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                      {item.badge}
                    </span>
                  )}
                  {collapsed && item.badge && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* User footer */}
        <div className="border-t border-white/[0.07] p-3 flex-shrink-0">
          <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
            <div className="w-8 h-8 rounded-full bg-teal flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
              {initials}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <div className="text-white text-xs font-semibold truncate">{patient?.name ?? 'Patient'}</div>
                <div className="text-white/35 text-[0.65rem] truncate">{patient?.email ?? ''}</div>
              </div>
            )}
            {!collapsed && (
              <button
                onClick={handleLogout}
                className="text-white/35 hover:text-red-400 transition-colors flex-shrink-0"
                title="Logout"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
              </button>
            )}
          </div>
          {collapsed && (
            <button
              onClick={handleLogout}
              className="mt-2 w-full flex justify-center text-white/35 hover:text-red-400 transition-colors"
              title="Logout"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </button>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Top bar */}
        <header className="h-[68px] bg-white border-b border-gray-100 px-4 sm:px-6 flex items-center justify-between flex-shrink-0 shadow-sm">
          <div className="flex items-center gap-3">
            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 rounded-lg hover:bg-teal-pale transition-colors text-textmuted"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
            <div>
              {title && <h1 className="font-display text-lg font-bold text-navy tracking-tight">{title}</h1>}
              {subtitle && <p className="text-xs text-textmuted mt-0.5">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notification bell */}
            <NavLink
              to="/portal/notifications"
              className="relative text-textmuted hover:text-navy transition-colors p-1.5 rounded-lg hover:bg-teal-pale"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 01-3.46 0"/>
              </svg>
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
            </NavLink>

            {/* Patient badge */}
            <NavLink
              to="/portal/profile"
              className="flex items-center gap-2.5 bg-teal-pale px-3 py-1.5 rounded-full no-underline hover:bg-teal-light/30 transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-teal flex items-center justify-center text-white text-[0.6rem] font-bold flex-shrink-0">
                {initials}
              </div>
              <span className="text-xs font-semibold text-teal-dark hidden sm:block whitespace-nowrap">
                {patient?.name?.split(' ')[0] ?? 'Patient'}
              </span>
            </NavLink>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}