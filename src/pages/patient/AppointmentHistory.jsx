import React, { useState } from 'react';
import PatientLayout from '../../components/PatientLayout';
import { useNavigate } from 'react-router-dom';

const ALL_APPOINTMENTS = [
  { id: 1, doctor: 'Dr. Amina Fouda',    specialty: 'Cardiologist',         date: '2026-06-16', time: '10:00 AM', reason: 'General Consultation', status: 'confirmed', avatar: 'AF' },
  { id: 2, doctor: 'Dr. Cyrille Nkeng',  specialty: 'General Practitioner', date: '2026-06-18', time: '2:30 PM',  reason: 'Follow-up Visit',      status: 'pending',   avatar: 'CN' },
  { id: 3, doctor: 'Dr. Solange Biya',   specialty: 'Paediatrician',        date: '2026-06-25', time: '9:00 AM',  reason: 'Lab Results Review',   status: 'confirmed', avatar: 'SB' },
  { id: 4, doctor: 'Dr. Emmanuel Tabi',  specialty: 'Dermatologist',        date: '2026-05-10', time: '11:00 AM', reason: 'Specialist Referral',  status: 'completed', avatar: 'ET' },
  { id: 5, doctor: 'Dr. Célestine Mba',  specialty: 'Gynaecologist',        date: '2026-04-22', time: '3:00 PM',  reason: 'General Consultation', status: 'completed', avatar: 'CM' },
  { id: 6, doctor: 'Dr. Roland Essomba', specialty: 'Orthopaedist',         date: '2026-03-05', time: '11:00 AM', reason: 'Follow-up Visit',      status: 'cancelled', avatar: 'RE' },
  { id: 7, doctor: 'Dr. Amina Fouda',    specialty: 'Cardiologist',         date: '2026-06-30', time: '8:00 AM',  reason: 'Routine Checkup',      status: 'pending',   avatar: 'AF' },
];

const STATUS_STYLES = {
  confirmed: { pill: 'bg-green-50 text-green-700 border-green-200', dot: 'bg-green-500' },
  pending:   { pill: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-400' },
  completed: { pill: 'bg-teal-50 text-teal-700 border-teal-200',   dot: 'bg-teal-400'  },
  cancelled: { pill: 'bg-red-50 text-red-600 border-red-200',      dot: 'bg-red-400'   },
};

const STATUS_COLORS_CAL = {
  confirmed: 'bg-green-100 text-green-800 border-l-2 border-green-500',
  pending:   'bg-amber-100 text-amber-800 border-l-2 border-amber-400',
  completed: 'bg-teal-100 text-teal-800 border-l-2 border-teal-500',
  cancelled: 'bg-red-100 text-red-700 border-l-2 border-red-400 opacity-60',
};

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const FILTERS = ['All', 'Upcoming', 'Completed', 'Cancelled'];

function CalendarView({ appointments, onSelectDate, selectedDate }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  // ✅ Parse date string directly to avoid timezone shifting
  const apptMap = {};
  appointments.forEach((a) => {
    const [year, month, day] = a.date.split('-').map(Number);
    if (year === viewYear && month - 1 === viewMonth) {
      if (!apptMap[day]) apptMap[day] = [];
      apptMap[day].push(a);
    }
  });

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };
  const goToday = () => {
    setViewMonth(today.getMonth());
    setViewYear(today.getFullYear());
  };

  // Build grid — always 6 rows × 7 cols = 42 cells
  const cells = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: daysInPrevMonth - i, current: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, current: true });
  }
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push({ day: d, current: false });
  }

  const isToday = (day) =>
    day === today.getDate() &&
    viewMonth === today.getMonth() &&
    viewYear === today.getFullYear();

  // ✅ Parse selectedDate string directly
  const isSelected = (day) => {
    if (!selectedDate) return false;
    const [y, m, d] = selectedDate.split('-').map(Number);
    return day === d && viewMonth === m - 1 && viewYear === y;
  };

  return (
    <div className="bg-white rounded-2xl shadow-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <h2 className="font-display font-bold text-navy text-base">
            {MONTHS[viewMonth]} {viewYear}
          </h2>
          <button
            onClick={goToday}
            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-teal-pale text-teal-dark hover:bg-teal/20 transition-all"
          >
            Today
          </button>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-textmuted hover:text-navy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-textmuted hover:text-navy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 border-b border-gray-100">
        {DAYS_OF_WEEK.map((d) => (
          <div key={d} className="py-2.5 text-center text-[0.7rem] font-bold text-textmuted uppercase tracking-wide">
            {d}
          </div>
        ))}
      </div>

      {/* Date grid */}
      <div className="grid grid-cols-7">
        {cells.map((cell, i) => {
          const appts = cell.current ? (apptMap[cell.day] || []) : [];
          const dateStr = cell.current
            ? `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(cell.day).padStart(2, '0')}`
            : null;

          return (
            <div
              key={i}
              onClick={() => cell.current && onSelectDate(isSelected(cell.day) ? null : dateStr)}
              className={`min-h-[80px] p-1.5 border-b border-r border-gray-100 transition-all
                ${cell.current ? 'cursor-pointer hover:bg-teal-pale/30' : 'bg-gray-50/50'}
                ${isSelected(cell.day) && cell.current ? 'bg-teal-pale/60' : ''}
              `}
            >
              <div className="flex justify-end mb-1">
                <span className={`text-xs font-semibold w-6 h-6 flex items-center justify-center rounded-full
                  ${isToday(cell.day) && cell.current ? 'bg-teal text-white' : ''}
                  ${isSelected(cell.day) && cell.current && !isToday(cell.day) ? 'bg-navy text-white' : ''}
                  ${!cell.current ? 'text-gray-300' : (!isToday(cell.day) && !isSelected(cell.day) ? 'text-navy' : '')}
                `}>
                  {cell.day}
                </span>
              </div>

              <div className="space-y-0.5">
                {appts.slice(0, 2).map((a) => (
                  <div
                    key={a.id}
                    className={`text-[0.6rem] font-semibold px-1.5 py-0.5 rounded truncate ${STATUS_COLORS_CAL[a.status]}`}
                    title={`${a.time} — ${a.doctor}`}
                  >
                    {a.time} {a.doctor.split(' ')[1]}
                  </div>
                ))}
                {appts.length > 2 && (
                  <div className="text-[0.6rem] text-textmuted font-semibold px-1">
                    +{appts.length - 2} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 px-5 py-3 border-t border-gray-100 flex-wrap">
        {Object.entries(STATUS_STYLES).map(([status, style]) => (
          <div key={status} className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${style.dot}`} />
            <span className="text-[0.7rem] text-textmuted capitalize font-medium">{status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AppointmentHistory() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [cancelId, setCancelId] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [view, setView] = useState('list');

  const filtered = ALL_APPOINTMENTS.filter((a) => {
    const matchFilter =
      filter === 'All' ||
      (filter === 'Upcoming'  && ['confirmed', 'pending'].includes(a.status)) ||
      (filter === 'Completed' && a.status === 'completed') ||
      (filter === 'Cancelled' && a.status === 'cancelled');
    const matchSearch =
      a.doctor.toLowerCase().includes(search.toLowerCase()) ||
      a.specialty.toLowerCase().includes(search.toLowerCase());
    const matchDate = !selectedDate || a.date === selectedDate;
    return matchFilter && matchSearch && matchDate;
  });

  const sorted = [...filtered].sort((a, b) => {
    const upcoming = ['confirmed', 'pending'];
    if (upcoming.includes(a.status) && !upcoming.includes(b.status)) return -1;
    if (!upcoming.includes(a.status) && upcoming.includes(b.status)) return 1;
    return new Date(a.date) - new Date(b.date);
  });

  return (
    <PatientLayout title="My Appointments" subtitle="Track and manage your appointment history">

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex gap-2 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => { setFilter(f); setSelectedDate(null); }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all
                ${filter === f
                  ? 'bg-teal text-white shadow-md'
                  : 'bg-white text-textmuted border border-gray-200 hover:border-teal hover:text-teal'
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:ml-auto">
          <div className="relative">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textmuted">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              type="text"
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm text-navy placeholder-textmuted focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all w-40 sm:w-48"
            />
          </div>

          {/* List / Calendar toggle */}
          <div className="flex bg-white border border-gray-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setView('list')}
              className={`px-3 py-2 text-xs font-semibold transition-all flex items-center gap-1.5
                ${view === 'list' ? 'bg-teal text-white' : 'text-textmuted hover:text-navy'}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
                <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
                <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
              </svg>
              List
            </button>
            <button
              onClick={() => setView('calendar')}
              className={`px-3 py-2 text-xs font-semibold transition-all flex items-center gap-1.5
                ${view === 'calendar' ? 'bg-teal text-white' : 'text-textmuted hover:text-navy'}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Calendar
            </button>
          </div>
        </div>
      </div>

      {/* Calendar */}
      {view === 'calendar' && (
        <div className="mb-6">
          <CalendarView
            appointments={ALL_APPOINTMENTS}
            onSelectDate={setSelectedDate}
            selectedDate={selectedDate}
          />
          {selectedDate && (
            <div className="mt-3 flex items-center gap-2">
              <span className="text-sm font-semibold text-navy">
                Showing: {new Date(selectedDate + 'T12:00:00').toLocaleDateString('en-GB', {
                  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
                })}
              </span>
              <button
                onClick={() => setSelectedDate(null)}
                className="text-xs text-teal font-semibold hover:text-teal-dark transition-colors"
              >
                Clear ×
              </button>
            </div>
          )}
        </div>
      )}

      {/* Appointment list */}
      {sorted.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl shadow-card">
          <div className="text-5xl mb-4">📭</div>
          <p className="text-textmuted text-sm">
            {selectedDate ? 'No appointments on this date.' : 'No appointments found.'}
          </p>
          <button
            onClick={() => navigate('/portal/book')}
            className="mt-4 px-5 py-2.5 rounded-xl bg-teal text-white text-sm font-semibold hover:bg-teal-dark transition-all"
          >
            Book Appointment
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {sorted.map((appt) => {
            const style = STATUS_STYLES[appt.status];
            const isUpcoming = ['confirmed', 'pending'].includes(appt.status);
            return (
              <div key={appt.id} className="bg-white rounded-2xl shadow-card p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-card-lg transition-all">
                <div className="w-11 h-11 rounded-full bg-teal flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {appt.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-navy">{appt.doctor}</p>
                  <p className="text-xs text-textmuted">{appt.specialty}</p>
                  <p className="text-xs text-teal font-medium mt-1">{appt.reason}</p>
                </div>
                <div className="sm:text-right flex-shrink-0">
                  <p className="font-semibold text-navy text-sm">
                    {new Date(appt.date + 'T12:00:00').toLocaleDateString('en-GB', {
                      weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
                    })}
                  </p>
                  <p className="text-xs text-textmuted mt-0.5">{appt.time}</p>
                </div>
                <span className={`text-[0.65rem] font-semibold px-3 py-1 rounded-full border capitalize flex-shrink-0 ${style.pill}`}>
                  {appt.status}
                </span>
                {isUpcoming && (
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => navigate('/portal/book')}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-pale text-teal-dark hover:bg-teal hover:text-white transition-all"
                    >
                      Reschedule
                    </button>
                    <button
                      onClick={() => setCancelId(appt.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50 text-red-600 hover:bg-red-100 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Cancel modal */}
      {cancelId && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-card p-6 max-w-sm w-full">
            <h3 className="font-display font-bold text-navy text-base mb-2">Cancel Appointment?</h3>
            <p className="text-sm text-textmuted mb-6">This action cannot be undone. The time slot will be released.</p>
            <div className="flex gap-3">
              <button
                onClick={() => setCancelId(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-navy hover:bg-gray-50 transition-all"
              >
                Keep it
              </button>
              <button
                onClick={() => setCancelId(null)}
                className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition-all"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </PatientLayout>
  );
}