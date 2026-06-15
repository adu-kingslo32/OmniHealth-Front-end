import React from 'react';
import DoctorLayout from '../components/doctor/DoctorLayout';
import { useDoctorPortal } from '../context/DoctorPortalContext';

export default function DoctorAvailability() {
  const { availability } = useDoctorPortal();

  return (
    <DoctorLayout
      title="Availability"
      subtitle="Set your working hours, consultation windows, and off-duty periods so bookings stay accurate."
    >
      <div className="grid xl:grid-cols-[1fr_0.8fr] gap-6">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-display text-xl font-bold text-navy">Weekly schedule</h2>

          <div className="mt-5 space-y-3">
            {Object.entries(availability).map(([day, value]) => (
              <div
                key={day}
                className="grid grid-cols-[120px_1fr] gap-4 rounded-2xl border border-gray-100 px-4 py-3 items-center"
              >
                <div className="text-sm font-semibold capitalize text-navy">{day}</div>
                <input
                  defaultValue={value}
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-display text-xl font-bold text-navy">Availability rules</h2>

          <div className="mt-5 space-y-4">
            {[
              'Default slot length: 30 mins',
              'Virtual consults: enabled',
              'Buffer time between visits: 10 mins',
              'Emergency-only coverage on Saturday',
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-offwhite px-4 py-3 text-sm font-medium text-navy"
              >
                {item}
              </div>
            ))}

            <button className="w-full rounded-2xl bg-teal px-4 py-3 text-sm font-semibold text-white hover:bg-teal-dark">
              Save availability
            </button>
          </div>
        </div>
      </div>
    </DoctorLayout>
  );
}