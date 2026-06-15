import React from 'react';
import DoctorSidebar from './DoctorSidebar';
import DoctorTopbar from './DoctorTopbar';

export default function DoctorLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen bg-[#f3f1ec] font-body text-slate-900">
      <DoctorSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <DoctorTopbar title={title} subtitle={subtitle} />

        <main className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">
          <div className="mx-auto w-full max-w-[1380px]">
            <div className="rounded-[32px] border border-slate-200/80 bg-[#faf9f6] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_12px_32px_rgba(15,23,42,0.04)] sm:p-5 lg:p-6">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}