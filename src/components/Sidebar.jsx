import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';

const SUPER_ADMIN_ITEMS = [
  {
    label: 'Overview',
    to: '/admin/dashboard',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    label: 'Hospitals',
    to: '/admin/hospitals',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: 'Approvals',
    to: '/admin/approvals',
    badge: 4,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M9 12l2 2 4-4" />
        <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" />
      </svg>
    ),
  },
  {
    label: 'Reports',
    to: '/admin/reports',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <rect x="1" y="4" width="22" height="16" rx="2" />
        <line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
  {
    label: 'Support',
    to: '/admin/support',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    label: 'Users',
    to: '/admin/users',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'Analytics',
    to: '/admin/analytics',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    label: 'Settings',
    to: '/admin/settings',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

const TENANT_ADMIN_ITEMS = [
  {
    label: 'Overview',
    to: '/tenant/admin/dashboard',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    label: 'Appointments',
    to: '/tenant/admin/appointments',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    label: 'Doctors',
    to: '/tenant/admin/doctors',
    badge: 2,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'Departments',
    to: '/tenant/admin/departments',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M9 9h.01" />
        <path d="M9 13h.01" />
        <path d="M9 17h.01" />
        <path d="M15 9h.01" />
        <path d="M15 13h.01" />
        <path d="M15 17h.01" />
      </svg>
    ),
  },
  {
    label: 'Patients',
    to: '/tenant/admin/patients',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
      </svg>
    ),
  },
  {
    label: 'Reports',
    to: '/tenant/admin/reports',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 17V9" />
        <path d="M12 17V5" />
        <path d="M15 17v-3" />
      </svg>
    ),
  },
  {
    label: 'Support',
    to: '/tenant/support',
    badge: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

function getHospitalInitials(name) {
  if (!name) return 'HP';
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export default function Sidebar({ collapsed, onToggle }) {
  const { admin, role, logout } = useAuth();
  const navigate = useNavigate();

  const isTenantAdmin = role === 'tenant-admin';
  const navItems = isTenantAdmin ? TENANT_ADMIN_ITEMS : SUPER_ADMIN_ITEMS;
  const loginRoute = isTenantAdmin ? '/tenant/admin-login' : '/admin/login';
  const roleLabel = isTenantAdmin ? 'Tenant Admin' : 'Super Admin';
  const defaultName = isTenantAdmin ? 'Tenant Admin' : 'Super Admin';
  const hospitalName = admin?.hospitalName || 'Hospital Portal';
  const hospitalInitials = getHospitalInitials(admin?.hospitalName);

  return (
    <aside
      className={`flex h-screen flex-col border-r border-white/[0.07] bg-navy transition-all duration-300 flex-shrink-0 ${
        collapsed ? 'w-[76px]' : 'w-[260px]'
      }`}
    >
      <div className="flex h-[76px] items-center gap-3 border-b border-white/[0.07] px-4 flex-shrink-0">
        {isTenantAdmin ? (
          <>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-sm font-bold text-white shadow-inner shadow-white/5">
              {hospitalInitials}
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <div className="truncate font-display text-[0.95rem] font-bold tracking-tight text-white">
                  {hospitalName}
                </div>
                <div className="mt-0.5 text-[0.65rem] uppercase tracking-[0.18em] text-teal-light/80">
                  Hospital Workspace
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <Logo size={36} />
            {!collapsed && (
              <span className="font-display text-lg font-bold text-white tracking-tight whitespace-nowrap">
                Omni<span className="text-teal-light">Health</span>
              </span>
            )}
          </>
        )}

        <button
          onClick={onToggle}
          className="ml-auto rounded-lg p-1 text-white/40 transition-colors hover:text-white hover:bg-white/[0.06]"
          aria-label="Toggle sidebar"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            {collapsed ? (
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            ) : (
              <>
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </>
            )}
          </svg>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {!collapsed && (
          <div className="mb-4 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-3 py-3">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/30">
              {isTenantAdmin ? 'Hospital Portal' : 'Platform Admin'}
            </p>
            <p className="mt-1 truncate text-[0.74rem] text-white/60">
              {isTenantAdmin ? hospitalName : roleLabel}
            </p>
          </div>
        )}

        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {navItems.map((item) => (
            <li key={`${roleLabel}-${item.label}-${item.to}`}>
              <NavLink
                to={item.to}
                end={item.to === '/admin/dashboard' || item.to === '/tenant/admin/dashboard'}
                className={({ isActive }) =>
                  `group relative flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium no-underline transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-teal to-teal-dark text-white shadow-lg shadow-teal/20'
                      : 'text-white/60 hover:bg-white/[0.06] hover:text-white'
                  }`
                }
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}

                {!collapsed && item.badge && (
                  <span className="ml-auto min-w-[20px] rounded-full bg-accent px-1.5 py-0.5 text-center text-[0.62rem] font-bold text-white">
                    {item.badge}
                  </span>
                )}

                {collapsed && item.badge && (
                  <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-accent" />
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="border-t border-white/[0.07] p-3 flex-shrink-0">
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal text-xs font-bold text-white flex-shrink-0">
            {admin?.name?.[0] ?? 'A'}
          </div>

          {!collapsed && (
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-semibold text-white">
                {admin?.name ?? defaultName}
              </div>
              <div className="truncate text-[0.65rem] text-white/40">
                {isTenantAdmin ? admin?.workerId || admin?.email || roleLabel : admin?.email || roleLabel}
              </div>
            </div>
          )}

          {!collapsed && (
            <button
              onClick={() => {
                logout();
                navigate(loginRoute);
              }}
              className="flex-shrink-0 rounded-lg p-1 text-white/35 transition-colors hover:bg-white/[0.06] hover:text-red-400"
              title="Logout"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          )}
        </div>

        {collapsed && (
          <button
            onClick={() => {
              logout();
              navigate(loginRoute);
            }}
            className="mt-2 flex w-full justify-center rounded-lg p-1 text-white/35 transition-colors hover:bg-white/[0.06] hover:text-red-400"
            title="Logout"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        )}
      </div>
    </aside>
  );
}