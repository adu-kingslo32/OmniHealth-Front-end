import React from 'react';
import { NavLink } from 'react-router-dom';
import { doctorProfile } from './doctorData';

const items = [
  ['Overview', '/tenant/doctor/dashboard', 'overview'],
  ['My Schedule', '/tenant/doctor/schedule', 'schedule'],
  ['Appointments', '/tenant/doctor/appointments', 'appointments'],
  ['Messages', '/tenant/doctor/messages', 'messages'],
  ['Availability', '/tenant/doctor/availability', 'availability'],
  ['Profile', '/tenant/doctor/profile', 'profile'],
];

function getHospitalInitials(name) {
  return (name || 'Hospital Portal')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

function SidebarIcon({ type, active }) {
  const cls = active ? 'text-teal-700' : 'text-slate-400 group-hover:text-slate-700';

  switch (type) {
    case 'overview':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-4 w-4 ${cls}`}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case 'schedule':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-4 w-4 ${cls}`}>
          <rect x="3" y="4" width="18" height="17" rx="2.5" />
          <line x1="8" y1="2.5" x2="8" y2="6" />
          <line x1="16" y1="2.5" x2="16" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case 'appointments':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-4 w-4 ${cls}`}>
          <path d="M8 6h13" />
          <path d="M8 12h13" />
          <path d="M8 18h13" />
          <circle cx="4" cy="6" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="4" cy="12" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="4" cy="18" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'messages':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-4 w-4 ${cls}`}>
          <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case 'availability':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-4 w-4 ${cls}`}>
          <path d="M12 2v20" />
          <path d="M2 12h20" />
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
    case 'profile':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-4 w-4 ${cls}`}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20a8 8 0 0 1 16 0" />
        </svg>
      );
    default:
      return null;
  }
}

export default function DoctorSidebar() {
  return (
    <aside className="hidden min-h-screen flex-col border-r border-slate-200/80 bg-[#fbfcfb] lg:flex lg:w-[280px]">
      <div className="flex h-[84px] items-center gap-3 border-b border-slate-200/80 px-5">
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white text-sm font-bold text-slate-700 shadow-sm">
          {doctorProfile.hospitalLogoUrl ? (
            <img
              src={doctorProfile.hospitalLogoUrl}
              alt={`${doctorProfile.hospitalName} logo`}
              className="h-full w-full object-cover"
            />
          ) : (
            <span>{getHospitalInitials(doctorProfile.hospitalName)}</span>
          )}
        </div>

        <div className="min-w-0">
          <div className="truncate text-[0.96rem] font-semibold tracking-tight text-slate-900">
            {doctorProfile.hospitalName}
          </div>
          <div className="mt-0.5 text-[0.68rem] uppercase tracking-[0.18em] text-teal-700/80">
            Doctor Workspace
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5">
        <div className="mb-5 rounded-3xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
            Clinical Access
          </p>
          <p className="mt-2 text-sm font-medium text-slate-800">{doctorProfile.specialty}</p>
          <p className="mt-1 text-xs text-slate-500">{doctorProfile.department}</p>
        </div>

        <ul className="space-y-1.5">
          {items.map(([label, to, type]) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/tenant/doctor/dashboard'}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-teal-50 text-teal-800 ring-1 ring-teal-100'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-sm'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <SidebarIcon type={type} active={isActive} />
                    <span>{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-slate-200/80 p-4">
        <div className="rounded-3xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-700 text-xs font-bold text-white">
              {doctorProfile.name?.[0] ?? 'D'}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-slate-900">{doctorProfile.name}</div>
              <div className="truncate text-[0.7rem] text-slate-500">{doctorProfile.workerId}</div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}