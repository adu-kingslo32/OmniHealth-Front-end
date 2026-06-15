import React, { useState } from 'react';
import PatientLayout from '../../components/PatientLayout';

const INITIAL_NOTIFICATIONS = [
  { id: 1, type: 'confirmation', title: 'Appointment Confirmed', message: 'Your appointment with Dr. Amina Fouda on June 16, 2026 at 10:00 AM has been confirmed.', time: '2 hours ago', read: false },
  { id: 2, type: 'reminder', title: 'Appointment Reminder', message: 'Reminder: You have an appointment with Dr. Cyrille Nkeng tomorrow at 2:30 PM.', time: '5 hours ago', read: false },
  { id: 3, type: 'sms', title: 'SMS Sent', message: 'An SMS reminder was sent to your registered phone number +237 677 000 000.', time: '5 hours ago', read: false },
  { id: 4, type: 'info', title: 'Welcome to OmniHealth!', message: 'Your patient account has been successfully created. You can now book appointments.', time: '1 day ago', read: true },
  { id: 5, type: 'cancellation', title: 'Appointment Cancelled', message: 'Your appointment on March 5 with Dr. Célestine Mba was cancelled per your request.', time: '3 months ago', read: true },
];

const TYPE_STYLES = {
  confirmation: { bg: 'bg-green-50', border: 'border-green-200', dot: 'bg-green-500', icon: '✅' },
  reminder:     { bg: 'bg-accent-light', border: 'border-amber-200', dot: 'bg-accent', icon: '🔔' },
  sms:          { bg: 'bg-teal-pale', border: 'border-teal/20', dot: 'bg-teal', icon: '📱' },
  info:         { bg: 'bg-blue-50', border: 'border-blue-200', dot: 'bg-blue-400', icon: 'ℹ️' },
  cancellation: { bg: 'bg-red-50', border: 'border-red-200', dot: 'bg-red-400', icon: '❌' },
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const markRead = (id) => setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  const deleteNotif = (id) => setNotifications((prev) => prev.filter((n) => n.id !== id));

  return (
    <PatientLayout title="Notifications" subtitle="Your appointment alerts and system messages">
      <div className="max-w-2xl">
        {/* Header actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-navy">{notifications.length} notifications</span>
            {unreadCount > 0 && (
              <span className="bg-accent text-white text-[0.6rem] font-bold px-2 py-0.5 rounded-full">{unreadCount} new</span>
            )}
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-xs text-teal font-semibold hover:text-teal-dark transition-colors">
              Mark all as read
            </button>
          )}
        </div>

        {/* Notification list */}
        {notifications.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-card">
            <div className="text-5xl mb-4">🔕</div>
            <p className="text-textmuted text-sm">No notifications yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((n) => {
              const style = TYPE_STYLES[n.type];
              return (
                <div
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  className={`flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all hover:shadow-card ${style.bg} ${style.border} ${!n.read ? 'shadow-sm' : 'opacity-70'}`}
                >
                  <span className="text-xl flex-shrink-0 mt-0.5">{style.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-navy">{n.title}</p>
                      {!n.read && <span className={`w-2 h-2 rounded-full flex-shrink-0 ${style.dot}`} />}
                    </div>
                    <p className="text-xs text-textmuted leading-relaxed">{n.message}</p>
                    <p className="text-[0.65rem] text-textmuted mt-2">{n.time}</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); deleteNotif(n.id); }}
                    className="text-textmuted hover:text-red-400 transition-colors flex-shrink-0 mt-0.5"
                    title="Dismiss"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </PatientLayout>
  );
}