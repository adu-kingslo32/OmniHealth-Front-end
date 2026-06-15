import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout({ children, title, subtitle }) {
  const [collapsed, setCollapsed] = useState(false);
  const { admin } = useAuth();

  return (
    <div className="flex h-screen overflow-hidden bg-offwhite font-body">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top bar */}
        <header className="h-[68px] bg-white border-b border-gray-100 px-6 flex items-center justify-between flex-shrink-0 shadow-sm">
          <div>
            {title && (
              <h1 className="font-display text-lg font-bold text-navy tracking-tight">{title}</h1>
            )}
            {subtitle && (
              <p className="text-xs text-textmuted mt-0.5">{subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            {/* Notification bell */}
            <button className="relative text-textmuted hover:text-navy transition-colors p-1.5 rounded-lg hover:bg-teal-pale">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>
              </svg>
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
            </button>

            {/* Admin badge */}
            <div className="flex items-center gap-2.5 bg-teal-pale px-3 py-1.5 rounded-full">
              <div className="w-6 h-6 rounded-full bg-teal flex items-center justify-center text-white text-[0.6rem] font-bold flex-shrink-0">
                {admin?.name?.[0] ?? 'A'}
              </div>
              <span className="text-xs font-semibold text-teal-dark hidden sm:block whitespace-nowrap">
                {admin?.name ?? 'Hospital Admin'}
              </span>
            </div>
          </div>
        </header>

        {/* Scrollable page content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
