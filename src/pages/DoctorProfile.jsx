import React from 'react';
import DoctorLayout from '../components/doctor/DoctorLayout';
import { useDoctorPortal } from '../context/DoctorPortalContext';

export default function DoctorProfile() {
  const { doctorProfile } = useDoctorPortal();

  return (
    <DoctorLayout
      title="Profile"
      subtitle="Manage your account details, professional identity, and communication preferences."
    >
      <div className="grid xl:grid-cols-[0.8fr_1.2fr] gap-6">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
          <div className="flex flex-col items-center text-center">
            <div className="h-20 w-20 rounded-full bg-teal text-white flex items-center justify-center font-display text-2xl font-bold">
              {doctorProfile.name[0]}
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-navy">
              {doctorProfile.name}
            </h2>
            <p className="mt-1 text-sm text-textmuted">
              {doctorProfile.specialty} · {doctorProfile.department}
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {[
              ['Worker ID', doctorProfile.workerId],
              ['Email', doctorProfile.email],
              ['Phone', doctorProfile.phone],
              ['Hospital', doctorProfile.hospitalName],
              ['Availability', doctorProfile.availabilityStatus],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-offwhite px-4 py-3">
                <div className="text-[0.68rem] uppercase tracking-wider text-textmuted mb-1">
                  {label}
                </div>
                <div className="text-sm font-medium text-navy">{value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-display text-xl font-bold text-navy">Professional details</h2>

          <div className="mt-5 grid md:grid-cols-2 gap-4">
            {[
              ['Full name', doctorProfile.name],
              ['Specialty', doctorProfile.specialty],
              ['Department', doctorProfile.department],
              ['Email', doctorProfile.email],
              ['Phone', doctorProfile.phone],
              ['Signature name', doctorProfile.name],
            ].map(([label, value]) => (
              <div key={label}>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                  {label}
                </label>
                <input
                  defaultValue={value}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
                />
              </div>
            ))}
          </div>

          <button className="mt-6 rounded-2xl bg-teal px-5 py-3 text-sm font-semibold text-white hover:bg-teal-dark">
            Save profile
          </button>
        </div>
      </div>
    </DoctorLayout>
  );
}