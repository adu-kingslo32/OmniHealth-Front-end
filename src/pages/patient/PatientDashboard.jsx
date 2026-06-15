import React from 'react';
import { Link } from 'react-router-dom';
import PatientLayout from '../../components/PatientLayout';
import { usePatientAuth } from '../../context/AuthContext';

const UPCOMING = [
  { id: 1, doctor: 'Dr. Amina Fouda', specialty: 'Cardiologist', date: 'Mon, 16 Jun 2026', time: '10:00 AM', status: 'confirmed', avatar: 'AF' },
  { id: 2, doctor: 'Dr. Cyrille Nkeng', specialty: 'General Practitioner', date: 'Wed, 18 Jun 2026', time: '2:30 PM', status: 'pending', avatar: 'CN' },
];

const STATS = [
  { label: 'Total Appointments', value: '12', icon: '📋', color: 'bg-teal-pale text-teal-dark' },
  { label: 'Upcoming', value: '2', icon: '📅', color: 'bg-accent-light text-amber-700' },
  { label: 'Completed', value: '9', icon: '✅', color: 'bg-green-50 text-green-700' },
  { label: 'Cancelled', value: '1', icon: '❌', color: 'bg-red-50 text-red-600' },
];

const STATUS_STYLES = {
  confirmed: 'bg-green-50 text-green-700 border-green-200',
  pending:   'bg-accent-light text-amber-700 border-amber-200',
  cancelled: 'bg-red-50 text-red-600 border-red-200',
};

export default function PatientDashboard() {
  const { patient } = usePatientAuth();
  const firstName = patient?.name?.split(' ')[0] ?? 'Patient';

  return (
    <PatientLayout
      title={`Welcome back, ${firstName}`}
      subtitle="Here's an overview of your health appointments"
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map((s) => (
          <div key={s.label} className={`rounded-2xl p-5 flex items-center gap-4 ${s.color} border border-current/10`}>
            <span className="text-2xl">{s.icon}</span>
            <div>
              <div className="font-display text-2xl font-bold">{s.value}</div>
              <div className="text-xs font-medium opacity-70 mt-0.5">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming appointments */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-bold text-navy text-base">Upcoming Appointments</h2>
            <Link to="/portal/appointments" className="text-xs text-teal font-semibold hover:text-teal-dark no-underline transition-colors">
              View all →
            </Link>
          </div>

          {UPCOMING.length === 0 ? (
            <div className="text-center py-10">
              <div className="text-4xl mb-3">📭</div>
              <p className="text-sm text-textmuted">No upcoming appointments.</p>
              <Link to="/portal/book" className="mt-3 inline-block text-sm text-teal font-semibold hover:text-teal-dark no-underline">
                Book one now →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {UPCOMING.map((appt) => (
                <div key={appt.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-teal/30 hover:bg-teal-pale/40 transition-all">
                  <div className="w-10 h-10 rounded-full bg-teal flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {appt.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-navy truncate">{appt.doctor}</p>
                    <p className="text-xs text-textmuted">{appt.specialty}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs font-semibold text-navy">{appt.date}</p>
                    <p className="text-xs text-textmuted">{appt.time}</p>
                  </div>
                  <span className={`text-[0.65rem] font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_STYLES[appt.status]}`}>
                    {appt.status}
                  </span>
                </div>
              ))}
            </div>
          )}

          <Link
            to="/portal/book"
            className="mt-5 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border-2 border-dashed border-teal/30 text-sm text-teal font-semibold hover:bg-teal-pale transition-all no-underline"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
            </svg>
            Book New Appointment
          </Link>
        </div>

        {/* Quick actions + notifications */}
        <div className="flex flex-col gap-6">
          {/* Quick actions */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <h2 className="font-display font-bold text-navy text-base mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {[
                { label: 'Book Appointment', to: '/portal/book', icon: '📅', color: 'bg-teal text-white' },
                { label: 'Find a Doctor', to: '/portal/doctors', icon: '🔍', color: 'bg-teal-pale text-teal-dark' },
                { label: 'View History', to: '/portal/appointments', icon: '📋', color: 'bg-teal-pale text-teal-dark' },
                { label: 'Update Profile', to: '/portal/profile', icon: '👤', color: 'bg-teal-pale text-teal-dark' },
              ].map((action) => (
                <Link
                  key={action.to}
                  to={action.to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all no-underline hover:opacity-90 hover:-translate-y-0.5 ${action.color}`}
                >
                  <span>{action.icon}</span>
                  {action.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Recent notifications */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-navy text-base">Notifications</h2>
              <Link to="/portal/notifications" className="text-xs text-teal font-semibold hover:text-teal-dark no-underline">View all</Link>
            </div>
            <div className="space-y-3">
              {[
                { msg: 'Appointment confirmed with Dr. Fouda', time: '2 hrs ago', dot: 'bg-green-400' },
                { msg: 'Reminder: Appointment tomorrow at 10AM', time: '5 hrs ago', dot: 'bg-accent' },
                { msg: 'Your account was successfully created', time: '1 day ago', dot: 'bg-teal' },
              ].map((n, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.dot}`} />
                  <div>
                    <p className="text-xs text-navy font-medium leading-relaxed">{n.msg}</p>
                    <p className="text-[0.65rem] text-textmuted mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PatientLayout>
  );
}