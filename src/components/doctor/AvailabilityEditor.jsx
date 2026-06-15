import React from 'react';

export default function AvailabilityEditor({ availability = {} }) {
  return (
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
  );
}