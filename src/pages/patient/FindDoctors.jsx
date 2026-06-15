import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PatientLayout from '../../components/PatientLayout';

const SPECIALTIES = ['All', 'General Practitioner', 'Cardiologist', 'Paediatrician', 'Gynaecologist', 'Dermatologist', 'Orthopaedist', 'Ophthalmologist'];

const DOCTORS = [
  { id: 1, name: 'Dr. Amina Fouda', specialty: 'Cardiologist', experience: '12 yrs', rating: 4.9, reviews: 124, available: true, avatar: 'AF', nextSlot: 'Today, 3:00 PM' },
  { id: 2, name: 'Dr. Cyrille Nkeng', specialty: 'General Practitioner', experience: '8 yrs', rating: 4.7, reviews: 89, available: true, avatar: 'CN', nextSlot: 'Tomorrow, 9:00 AM' },
  { id: 3, name: 'Dr. Solange Biya', specialty: 'Paediatrician', experience: '15 yrs', rating: 4.8, reviews: 201, available: false, avatar: 'SB', nextSlot: 'Thu, 11:00 AM' },
  { id: 4, name: 'Dr. Emmanuel Tabi', specialty: 'Dermatologist', experience: '6 yrs', rating: 4.6, reviews: 55, available: true, avatar: 'ET', nextSlot: 'Today, 5:00 PM' },
  { id: 5, name: 'Dr. Célestine Mba', specialty: 'Gynaecologist', experience: '20 yrs', rating: 5.0, reviews: 312, available: true, avatar: 'CM', nextSlot: 'Wed, 10:00 AM' },
  { id: 6, name: 'Dr. Roland Essomba', specialty: 'Orthopaedist', experience: '10 yrs', rating: 4.5, reviews: 76, available: false, avatar: 'RE', nextSlot: 'Fri, 2:00 PM' },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map((s) => (
        <svg key={s} viewBox="0 0 24 24" fill={s <= Math.round(rating) ? '#ee9b00' : 'none'} stroke="#ee9b00" strokeWidth="2" className="w-3.5 h-3.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
      <span className="text-xs text-textmuted ml-1">{rating} ({DOCTORS.find(d=>d.rating===rating)?.reviews ?? '–'})</span>
    </div>
  );
}

export default function FindDoctors() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [specialty, setSpecialty] = useState('All');
  const [availableOnly, setAvailableOnly] = useState(false);

  const filtered = DOCTORS.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase());
    const matchSpec = specialty === 'All' || d.specialty === specialty;
    const matchAvail = !availableOnly || d.available;
    return matchSearch && matchSpec && matchAvail;
  });

  return (
    <PatientLayout title="Find Doctors" subtitle="Browse available doctors at your hospital">
      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-card p-5 mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textmuted">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search by name or specialty…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm text-navy placeholder-textmuted focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
          />
        </div>
        <select
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all bg-white min-w-[180px]"
        >
          {SPECIALTIES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <label className="flex items-center gap-2 cursor-pointer whitespace-nowrap px-2">
          <div
            onClick={() => setAvailableOnly((v) => !v)}
            className={`w-10 h-5 rounded-full transition-colors relative cursor-pointer ${availableOnly ? 'bg-teal' : 'bg-gray-200'}`}
          >
            <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${availableOnly ? 'left-5' : 'left-0.5'}`} />
          </div>
          <span className="text-sm font-medium text-navy">Available only</span>
        </label>
      </div>

      {/* Results count */}
      <p className="text-sm text-textmuted mb-4">{filtered.length} doctor{filtered.length !== 1 ? 's' : ''} found</p>

      {/* Doctor cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((doc) => (
          <div key={doc.id} className="bg-white rounded-2xl shadow-card p-5 hover:shadow-card-lg transition-all group">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-teal flex items-center justify-center text-white font-bold text-sm flex-shrink-0 group-hover:bg-teal-dark transition-colors">
                {doc.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-navy text-sm truncate">{doc.name}</h3>
                <p className="text-xs text-teal font-medium">{doc.specialty}</p>
                <p className="text-xs text-textmuted mt-0.5">{doc.experience} experience</p>
              </div>
              <span className={`text-[0.6rem] font-bold px-2 py-1 rounded-full flex-shrink-0 ${doc.available ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-textmuted'}`}>
                {doc.available ? '● Available' : '○ Busy'}
              </span>
            </div>

            <div className="mb-4">
              <StarRating rating={doc.rating} />
            </div>

            <div className="flex items-center gap-2 p-3 rounded-xl bg-teal-pale mb-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-teal flex-shrink-0">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span className="text-xs font-semibold text-teal-dark">Next slot: {doc.nextSlot}</span>
            </div>

            <button
              onClick={() => navigate('/portal/book', { state: { doctor: doc } })}
              className="w-full py-2.5 rounded-xl bg-teal hover:bg-teal-dark text-white text-sm font-semibold transition-all"
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-textmuted text-sm">No doctors match your search.</p>
          <button onClick={() => { setSearch(''); setSpecialty('All'); setAvailableOnly(false); }} className="mt-3 text-sm text-teal font-semibold hover:text-teal-dark">
            Clear filters
          </button>
        </div>
      )}
    </PatientLayout>
  );
}