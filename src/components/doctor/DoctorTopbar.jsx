import React from 'react';

function formatToday() {
  return new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export default function DoctorTopbar({ title, subtitle }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-[#f6f8f7]/95 backdrop-blur">
      <div className="px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div className="min-w-0">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              On duty today
            </div>

            <h1 className="text-[1.75rem] font-semibold tracking-tight text-slate-900">{title}</h1>
            {subtitle ? <p className="mt-1 max-w-3xl text-sm text-slate-500">{subtitle}</p> : null}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <div className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
                Today
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-800">{formatToday()}</div>
            </div>

            <div className="hidden min-w-[250px] items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-400 shadow-sm md:flex">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <span>Search patients, reports, or notes</span>
            </div>

            <button className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-500 shadow-sm transition-colors hover:text-slate-900">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>

              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-rose-500 px-1 text-[0.62rem] font-bold text-white">
                6
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}