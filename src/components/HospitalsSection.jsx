import React, { useMemo, useState } from 'react';

const HOSPITALS = [
  {
    image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=90&fit=crop',
    alt:   'Central General Hospital',
    tag:   'General',
    name:  'Central General Hospital',
    location: 'Yaoundé, Centre Region',
    doctors: 42,
  },
  {
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=90&fit=crop',
    alt:   'Douala Specialist Clinic',
    tag:   'Specialist',
    name:  'Douala Specialist Clinic',
    location: 'Douala, Littoral Region',
    doctors: 67,
  },
  {
    image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=600&q=90&fit=crop',
    alt:   "Bamenda Children's Hospital",
    tag:   'Paediatric',
    name:  "Bamenda Children's Hospital",
    location: 'Bamenda, North West',
    doctors: 28,
  },
];

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 flex-shrink-0">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function HospitalsSection() {
  const [search, setSearch] = useState('');

  const filteredHospitals = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    if (!normalized) return HOSPITALS;

    return HOSPITALS.filter((hospital) =>
      hospital.name.toLowerCase().includes(normalized) ||
      hospital.location.toLowerCase().includes(normalized) ||
      hospital.tag.toLowerCase().includes(normalized)
    );
  }, [search]);

  return (
    <section id="hospitals" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-teal bg-teal-pale px-4 py-1.5 rounded-full mb-4">
            Our Network
          </span>
          <h2
            className="font-display font-bold tracking-tight text-navy leading-tight mb-4"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
          >
            Hospitals on the Platform
          </h2>
          <p className="text-base text-textsec leading-relaxed max-w-xl mx-auto">
            Browse verified hospitals across the country, each with their own dedicated portal
            and specialist team.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-3xl mx-auto mb-10">
          <label htmlFor="hospital-search" className="sr-only">
            Find hospital
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-textmuted">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </span>
            <input
              id="hospital-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Find hospital"
              className="w-full rounded-full border border-slate-200 bg-slate-50 px-12 py-3 text-sm text-slate-900 shadow-sm focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
            />
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-10">
          {filteredHospitals.map((h) => (
            <div
              key={h.name}
              className="hcard rounded-2xl overflow-hidden border border-teal-DEFAULT/10 bg-white transition-all duration-300"
            >
              {/* Photo */}
              <div className="h-48 sm:h-52 overflow-hidden">
                <img
                  src={h.image}
                  alt={h.alt}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Body */}
              <div className="px-5 py-4 sm:px-6 sm:py-5">
                <span className="inline-block text-[0.68rem] font-semibold uppercase tracking-wider text-teal bg-teal-pale px-2.5 py-0.5 rounded-full mb-2">
                  {h.tag}
                </span>
                <div className="font-display text-base sm:text-lg font-semibold text-navy mb-1.5">
                  {h.name}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-textmuted">
                  <LocationIcon />
                  {h.location}
                </div>
              </div>

              {/* Footer */}
              <div className="px-5 sm:px-6 py-3 border-t border-teal-DEFAULT/[0.08] flex items-center justify-between text-xs text-textmuted">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
                  Active
                </div>
                <span>{h.doctors} doctors</span>
              </div>
            </div>
          ))}
        </div>

        {filteredHospitals.length === 0 && (
          <div className="text-center mb-8">
            <p className="text-sm text-textmuted">
              No hospitals matched your search. Try a different name, location, or specialty.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
