import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PatientLayout from '../../components/PatientLayout';
import api from '../../api/api';

const DOCTORS = [
  { id: 1, name: 'Dr. Amina Fouda', specialty: 'Cardiologist', avatar: 'AF' },
  { id: 2, name: 'Dr. Cyrille Nkeng', specialty: 'General Practitioner', avatar: 'CN' },
  { id: 4, name: 'Dr. Emmanuel Tabi', specialty: 'Dermatologist', avatar: 'ET' },
  { id: 5, name: 'Dr. Célestine Mba', specialty: 'Gynaecologist', avatar: 'CM' },
];

const TIME_SLOTS = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];
const REASONS = ['General Consultation', 'Follow-up Visit', 'Lab Results Review', 'Specialist Referral', 'Vaccination', 'Chronic Disease Management', 'Other'];

const STEPS = ['Select Doctor', 'Choose Date & Time', 'Details', 'Confirm'];

export default function BookAppointment() {
  const navigate = useNavigate();
  const location = useLocation();
  const preselectedDoctor = location.state?.doctor ?? null;

  const [step, setStep] = useState(preselectedDoctor ? 1 : 0);
  const [selectedDoctor, setSelectedDoctor] = useState(preselectedDoctor);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const today = new Date().toISOString().split('T')[0];

  const canNext = () => {
    if (step === 0) return !!selectedDoctor;
    if (step === 1) return !!selectedDate && !!selectedTime;
    if (step === 2) return !!reason;
    return true;
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // TODO: swap with real API call
      // await api.post('/appointments', { doctorId: selectedDoctor.id, date: selectedDate, time: selectedTime, reason, notes });
      await new Promise((r) => setTimeout(r, 1200));
      setSuccess(true);
    } catch (err) {
      alert('Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <PatientLayout title="Appointment Booked">
        <div className="max-w-md mx-auto text-center py-16">
          <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
            <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" className="w-10 h-10">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <h2 className="font-display text-2xl font-bold text-navy mb-2">Booking Confirmed!</h2>
          <p className="text-textmuted text-sm mb-1">Your appointment with <strong>{selectedDoctor?.name}</strong></p>
          <p className="text-textmuted text-sm mb-6">is scheduled for <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>.</p>
          <p className="text-xs text-textmuted bg-teal-pale rounded-xl px-4 py-3 mb-8">
            You will receive an SMS and in-app notification as a reminder before your appointment.
          </p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate('/portal/appointments')} className="px-6 py-2.5 rounded-xl bg-teal text-white text-sm font-semibold hover:bg-teal-dark transition-all">
              View Appointments
            </button>
            <button onClick={() => { setSuccess(false); setStep(0); setSelectedDoctor(null); setSelectedDate(''); setSelectedTime(''); setReason(''); setNotes(''); }} className="px-6 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-navy hover:bg-gray-50 transition-all">
              Book Another
            </button>
          </div>
        </div>
      </PatientLayout>
    );
  }

  return (
    <PatientLayout title="Book Appointment" subtitle="Schedule a visit with a doctor">
      <div className="max-w-2xl mx-auto">
        {/* Stepper */}
        <div className="flex items-center mb-8">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i < step ? 'bg-green-500 text-white' : i === step ? 'bg-teal text-white shadow-md' : 'bg-gray-100 text-textmuted'}`}>
                  {i < step ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-4 h-4"><polyline points="20 6 9 17 4 12"/></svg>
                  ) : i + 1}
                </div>
                <span className={`text-[0.65rem] mt-1.5 font-medium whitespace-nowrap hidden sm:block ${i === step ? 'text-teal' : 'text-textmuted'}`}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 transition-all ${i < step ? 'bg-green-400' : 'bg-gray-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8">
          {/* Step 0 — Select doctor */}
          {step === 0 && (
            <div>
              <h3 className="font-display font-bold text-navy mb-5">Select a Doctor</h3>
              <div className="space-y-3">
                {DOCTORS.map((doc) => (
                  <button
                    key={doc.id}
                    onClick={() => setSelectedDoctor(doc)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${selectedDoctor?.id === doc.id ? 'border-teal bg-teal-pale' : 'border-gray-100 hover:border-teal/30 hover:bg-gray-50'}`}
                  >
                    <div className="w-10 h-10 rounded-full bg-teal flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{doc.avatar}</div>
                    <div>
                      <p className="text-sm font-semibold text-navy">{doc.name}</p>
                      <p className="text-xs text-textmuted">{doc.specialty}</p>
                    </div>
                    {selectedDoctor?.id === doc.id && (
                      <div className="ml-auto w-5 h-5 rounded-full bg-teal flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" className="w-3 h-3"><polyline points="20 6 9 17 4 12"/></svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1 — Date & Time */}
          {step === 1 && (
            <div>
              <h3 className="font-display font-bold text-navy mb-5">Choose Date & Time</h3>
              <div className="mb-5">
                <label className="block text-sm font-semibold text-navy mb-2">Select Date</label>
                <input
                  type="date"
                  min={today}
                  value={selectedDate}
                  onChange={(e) => { setSelectedDate(e.target.value); setSelectedTime(''); }}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all"
                />
              </div>
              {selectedDate && (
                <div>
                  <label className="block text-sm font-semibold text-navy mb-3">Available Time Slots</label>
                  <div className="grid grid-cols-4 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        onClick={() => setSelectedTime(slot)}
                        className={`py-2.5 rounded-xl text-xs font-semibold transition-all ${selectedTime === slot ? 'bg-teal text-white shadow-md' : 'bg-gray-50 text-navy border border-gray-200 hover:border-teal hover:bg-teal-pale'}`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2 — Details */}
          {step === 2 && (
            <div>
              <h3 className="font-display font-bold text-navy mb-5">Appointment Details</h3>
              <div className="mb-5">
                <label className="block text-sm font-semibold text-navy mb-2">Reason for Visit <span className="text-red-400">*</span></label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all bg-white"
                >
                  <option value="">Select a reason…</option>
                  {REASONS.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-navy mb-2">Additional Notes <span className="text-xs text-textmuted font-normal">(optional)</span></label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                  placeholder="Describe your symptoms or any relevant information…"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-textmuted focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all resize-none"
                />
              </div>
            </div>
          )}

          {/* Step 3 — Confirm */}
          {step === 3 && (
            <div>
              <h3 className="font-display font-bold text-navy mb-5">Confirm Booking</h3>
              <div className="space-y-3 mb-6">
                {[
                  { label: 'Doctor', value: `${selectedDoctor?.name} — ${selectedDoctor?.specialty}` },
                  { label: 'Date', value: selectedDate },
                  { label: 'Time', value: selectedTime },
                  { label: 'Reason', value: reason },
                  ...(notes ? [{ label: 'Notes', value: notes }] : []),
                ].map((row) => (
                  <div key={row.label} className="flex items-start gap-4 p-3 rounded-xl bg-offwhite border border-gray-100">
                    <span className="text-xs font-semibold text-textmuted w-16 flex-shrink-0 pt-0.5">{row.label}</span>
                    <span className="text-sm text-navy font-medium">{row.value}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-teal-pale border border-teal/20">
                <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" className="w-4 h-4 mt-0.5 flex-shrink-0">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <p className="text-xs text-teal-dark leading-relaxed">
                  You'll receive an SMS reminder and an in-app notification before your appointment. You can cancel or reschedule up to 2 hours before.
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 0}
              className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-navy hover:bg-gray-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={!canNext()}
                className="px-6 py-2.5 rounded-xl bg-teal hover:bg-teal-dark text-white text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="px-6 py-2.5 rounded-xl bg-teal hover:bg-teal-dark text-white text-sm font-semibold transition-all disabled:opacity-60 flex items-center gap-2"
              >
                {loading ? (
                  <><svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>Confirming…</>
                ) : '✓ Confirm Booking'}
              </button>
            )}
          </div>
        </div>
      </div>
    </PatientLayout>
  );
}