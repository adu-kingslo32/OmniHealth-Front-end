import React from 'react';
import { useParams } from 'react-router-dom';
import DoctorLayout from '../components/doctor/DoctorLayout';
import DoctorActionPanel from '../components/doctor/DoctorActionPanel';
import StatusBadge from '../components/doctor/StatusBadge';
import { useDoctorPortal } from '../context/DoctorPortalContext';

export default function DoctorAppointmentDetail() {
  const { id } = useParams();
  const { appointments } = useDoctorPortal();
  const appointment = appointments.find((item) => String(item.id) === id) || appointments[0];

  return (
    <DoctorLayout
      title={`Consultation · ${appointment.patientName}`}
      subtitle="Review patient context, document care, manage the appointment state, and close the visit properly."
    >
      <div className="grid xl:grid-cols-[0.85fr_1.4fr_0.75fr] gap-6">
        <aside className="space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-teal-pale text-teal flex items-center justify-center font-display font-bold text-lg">
                {appointment.patientName[0]}
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-navy">
                  {appointment.patientName}
                </h2>
                <p className="text-sm text-textmuted">
                  {appointment.age} years · {appointment.gender}
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-3">
              <div className="rounded-2xl bg-offwhite p-3">
                <div className="text-[0.68rem] uppercase tracking-wider text-textmuted mb-1">
                  Patient ID
                </div>
                <div className="font-medium text-navy">{appointment.patientId}</div>
              </div>

              <div className="rounded-2xl bg-offwhite p-3">
                <div className="text-[0.68rem] uppercase tracking-wider text-textmuted mb-1">
                  Allergies
                </div>
                <div className="font-medium text-navy">
                  {appointment.allergies.length
                    ? appointment.allergies.join(', ')
                    : 'No known allergies'}
                </div>
              </div>

              <div className="rounded-2xl bg-offwhite p-3">
                <div className="text-[0.68rem] uppercase tracking-wider text-textmuted mb-1">
                  Conditions
                </div>
                <div className="font-medium text-navy">
                  {appointment.conditions.join(', ')}
                </div>
              </div>

              <div className="rounded-2xl bg-offwhite p-3">
                <div className="text-[0.68rem] uppercase tracking-wider text-textmuted mb-1">
                  Current medications
                </div>
                <div className="font-medium text-navy">
                  {appointment.medications.join(', ')}
                </div>
              </div>

              <div className="rounded-2xl bg-offwhite p-3">
                <div className="text-[0.68rem] uppercase tracking-wider text-textmuted mb-1">
                  Last visit
                </div>
                <div className="font-medium text-navy">{appointment.lastVisit}</div>
              </div>
            </div>
          </div>
        </aside>

        <section className="space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 flex-wrap mb-4">
              <StatusBadge value={appointment.status} />
              <StatusBadge value={appointment.priority} />
              <span className="text-sm text-textmuted">
                {appointment.time} · {appointment.visitType} · {appointment.room}
              </span>
            </div>

            <div className="grid gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                  Reason for visit
                </label>
                <div className="rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy">
                  {appointment.reason}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                  Consultation notes
                </label>
                <textarea
                  rows="5"
                  defaultValue={appointment.notes}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                    Diagnosis
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Primary assessment and working diagnosis"
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                    Prescription
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Drug, dose, route, duration"
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                    Investigations / tests
                  </label>
                  <textarea
                    rows="4"
                    placeholder="ECG, CBC, lipid panel, imaging…"
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                    Follow-up recommendation
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Review in 2 weeks, emergency warning signs, lifestyle guidance…"
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <DoctorActionPanel
            onMarkCompleted={() => console.log('Mark completed')}
            onApprove={() => console.log('Approve appointment')}
            onReschedule={() => console.log('Reschedule visit')}
            onMessagePatient={() => console.log('Message patient')}
            onNotifyAdmin={() => console.log('Notify admin')}
          />
        </aside>
      </div>
    </DoctorLayout>
  );
}