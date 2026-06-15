import React from 'react';
import { useNavigate } from 'react-router-dom';
import DoctorLayout from '../components/doctor/DoctorLayout';
import DoctorStatCard from '../components/doctor/DoctorStatCard';
import StatusBadge from '../components/doctor/StatusBadge';
import { useDoctorPortal } from '../context/DoctorPortalContext';

function formatCount(count, singular, plural) {
  return `${count} ${count === 1 ? singular : plural}`;
}

export default function DoctorOverview() {
  const navigate = useNavigate();
  const { todayStats, appointments, messages, draftReports, doctorProfile } = useDoctorPortal();

  const activeAppointments = appointments.filter(
    (item) => String(item.status).toLowerCase() !== 'completed'
  );

  const nextPatient = activeAppointments[0] || null;
  const queue = activeAppointments.slice(1, 5);

  const priorityAppointments = appointments.filter(
    (item) => String(item.priority).toLowerCase() === 'high'
  );

  const totalUnread = messages.reduce((sum, thread) => sum + Number(thread.unread || 0), 0);

  const quickActions = [
    {
      label: 'Start next consultation',
      action: () => navigate('/tenant/doctor/appointments'),
    },
    {
      label: 'Open full schedule',
      action: () => navigate('/tenant/doctor/schedule'),
    },
    {
      label: 'Review draft reports',
      action: () => navigate('/tenant/doctor/appointments'),
    },
    {
      label: 'Reply to unread messages',
      action: () => navigate('/tenant/doctor/messages'),
    },
  ];

  const openAppointments = () => navigate('/tenant/doctor/appointments');
  const openSchedule = () => navigate('/tenant/doctor/schedule');
  const openMessages = () => navigate('/tenant/doctor/messages');
  const openAvailability = () => navigate('/tenant/doctor/availability');
  const openProfile = () => navigate('/tenant/doctor/profile');

  return (
    <DoctorLayout
      title={`Good morning, ${doctorProfile.name}`}
      subtitle="Your clinical workspace for consultations, patient communication, and pending documentation."
    >
      <div className="space-y-6">
        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_340px]">
          <div className="overflow-hidden rounded-[30px] border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03),0_16px_36px_rgba(15,23,42,0.05)]">
            <div className="border-b border-slate-100 bg-[linear-gradient(135deg,#fcfcfa_0%,#f4f8f6_100%)] px-6 py-6">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0">
                  <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-teal-800 ring-1 ring-teal-100">
                    <span className="h-2 w-2 rounded-full bg-teal-600" />
                    Next consultation
                  </div>

                  <h2 className="mt-4 text-[2rem] font-semibold leading-tight tracking-[-0.04em] text-slate-950">
                    {nextPatient ? nextPatient.patientName : 'No pending consultation'}
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                    {nextPatient
                      ? `${nextPatient.time} · ${nextPatient.visitType} · ${nextPatient.reason}`
                      : 'Your queue is currently clear. This is a good time to complete notes, review reports, and answer messages.'}
                  </p>
                </div>

                {nextPatient ? (
                  <div className="flex flex-wrap gap-2">
                    <StatusBadge value={nextPatient.status} />
                    <StatusBadge value={nextPatient.priority} />
                  </div>
                ) : null}
              </div>
            </div>

            <div className="grid gap-5 px-6 py-6 lg:grid-cols-[minmax(0,1fr)_280px]">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-[24px] bg-[#f6f4ef] px-4 py-4 ring-1 ring-slate-200/60">
                  <div className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Visit reason
                  </div>
                  <div className="mt-3 text-sm font-semibold leading-6 text-slate-900">
                    {nextPatient ? nextPatient.reason : 'No active patient'}
                  </div>
                </div>

                <div className="rounded-[24px] bg-[#f6f4ef] px-4 py-4 ring-1 ring-slate-200/60">
                  <div className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Consultation type
                  </div>
                  <div className="mt-3 text-sm font-semibold leading-6 text-slate-900">
                    {nextPatient ? nextPatient.visitType : '—'}
                  </div>
                </div>

                <div className="rounded-[24px] bg-[#f6f4ef] px-4 py-4 ring-1 ring-slate-200/60">
                  <div className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Hospital
                  </div>
                  <div className="mt-3 text-sm font-semibold leading-6 text-slate-900">
                    {doctorProfile.hospitalName}
                  </div>
                </div>
              </div>

              <div className="rounded-[26px] border border-slate-200/80 bg-[#fbfbf9] p-4">
                <div className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Immediate actions
                </div>

                <div className="mt-4 space-y-2.5">
                  <button
                    onClick={openAppointments}
                    className="w-full rounded-2xl bg-teal-700 px-4 py-3 text-left text-sm font-semibold text-white transition-colors hover:bg-teal-800"
                  >
                    Start consultation
                  </button>

                  <button
                    onClick={openAppointments}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    Open patient file
                  </button>

                  <button
                    onClick={openAppointments}
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    Write consultation note
                  </button>
                </div>

                <div className="mt-4 rounded-2xl bg-amber-50 px-4 py-3 ring-1 ring-amber-100">
                  <div className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-amber-700">
                    Attention needed
                  </div>
                  <p className="mt-1 text-sm leading-6 text-amber-900">
                    {formatCount(priorityAppointments.length, 'high-priority appointment', 'high-priority appointments')} in your queue today.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            {todayStats.map((item) => (
              <button
                key={item.label}
                onClick={
                  item.label === 'Unread messages'
                    ? openMessages
                    : item.label === 'Appointments today' || item.label === 'Upcoming'
                    ? openSchedule
                    : openAppointments
                }
                className="text-left"
              >
                <DoctorStatCard {...item} />
              </button>
            ))}
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
          <div className="space-y-6">
            <div className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_10px_28px_rgba(15,23,42,0.04)]">
              <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-slate-950">Patient queue</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Open visits in order to keep today’s consultations moving smoothly.
                  </p>
                </div>

                <button
                  onClick={openSchedule}
                  className="rounded-2xl border border-slate-200 bg-[#f7f6f2] px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-white"
                >
                  View full schedule
                </button>
              </div>

              <div className="space-y-3">
                {queue.length > 0 ? (
                  queue.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-4 rounded-[24px] border border-slate-200/80 bg-[#fcfcfa] px-4 py-4 lg:flex-row lg:items-center lg:justify-between"
                    >
                      <div
                        className="flex min-w-0 cursor-pointer items-start gap-4"
                        onClick={openAppointments}
                      >
                        <div className="min-w-[68px] rounded-2xl bg-slate-50 px-3 py-3 text-center ring-1 ring-slate-200/70">
                          <div className="text-sm font-semibold text-slate-900">{item.time}</div>
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-base font-semibold text-slate-950">{item.patientName}</h3>
                            <StatusBadge value={item.status} />
                            <StatusBadge value={item.priority} />
                          </div>

                          <p className="mt-1.5 text-sm text-slate-500">
                            {item.visitType} · {item.reason}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={openAppointments}
                          className="rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                        >
                          Open file
                        </button>

                        <button
                          onClick={openAppointments}
                          className="rounded-2xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
                        >
                          Start visit
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-[24px] border border-dashed border-slate-200 bg-[#fbfcfb] px-4 py-8 text-center text-sm text-slate-500">
                    No additional patients are waiting after your next consultation.
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_10px_28px_rgba(15,23,42,0.04)]">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-slate-950">Draft reports</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Resume documentation that still needs review or submission.
                  </p>
                </div>

                <button
                  onClick={openAppointments}
                  className="rounded-2xl border border-slate-200 bg-[#f7f6f2] px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-white"
                >
                  View reports
                </button>
              </div>

              <div className="space-y-3">
                {draftReports.length > 0 ? (
                  draftReports.map((report) => (
                    <button
                      key={report.id}
                      onClick={openAppointments}
                      className="flex w-full items-center justify-between gap-4 rounded-[22px] bg-[#f8f7f4] px-4 py-3 text-left ring-1 ring-slate-200/70 transition-colors hover:bg-white"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-slate-900">{report.patient}</div>
                        <div className="mt-1 text-xs text-slate-500">
                          {report.type} · {report.updatedAt}
                        </div>
                      </div>

                      <StatusBadge value={report.status} />
                    </button>
                  ))
                ) : (
                  <div className="rounded-[22px] border border-dashed border-slate-200 bg-[#fbfcfb] px-4 py-6 text-sm text-slate-500">
                    No draft reports waiting for review.
                  </div>
                )}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_10px_28px_rgba(15,23,42,0.04)]">
              <div className="mb-4">
                <h2 className="text-xl font-semibold tracking-tight text-slate-950">Quick actions</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Use these shortcuts to move faster through today’s workflow.
                </p>
              </div>

              <div className="grid gap-3">
                {quickActions.map((item) => (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className="flex items-center justify-between rounded-[22px] border border-slate-200 bg-[#f8f7f4] px-4 py-3 text-left text-sm font-semibold text-slate-800 transition-colors hover:bg-white"
                  >
                    <span>{item.label}</span>
                    <span className="text-slate-300">→</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_10px_28px_rgba(15,23,42,0.04)]">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-slate-950">Unread messages</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Review patient and team communication that still needs a response.
                  </p>
                </div>

                {totalUnread > 0 ? (
                  <span className="inline-flex min-w-[28px] items-center justify-center rounded-full bg-rose-500 px-2 py-1 text-[0.68rem] font-bold text-white">
                    {totalUnread}
                  </span>
                ) : null}
              </div>

              <div className="space-y-3">
                {messages.length > 0 ? (
                  messages.map((thread) => (
                    <button
                      key={thread.id}
                      onClick={openMessages}
                      className={`w-full rounded-[22px] px-4 py-3 text-left ring-1 transition-colors hover:bg-white ${
                        thread.unread > 0
                          ? 'bg-rose-50/40 ring-rose-100'
                          : 'bg-[#f8f7f4] ring-slate-200/70'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">{thread.name}</div>
                          <div className="mt-0.5 truncate text-xs text-slate-500">{thread.context}</div>
                        </div>

                        {thread.unread > 0 ? (
                          <span className="inline-flex min-w-[24px] items-center justify-center rounded-full bg-rose-500 px-2 py-1 text-[0.62rem] font-bold text-white">
                            {thread.unread}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-2 text-sm leading-6 text-slate-500">{thread.lastMessage}</p>
                    </button>
                  ))
                ) : (
                  <div className="rounded-[22px] border border-dashed border-slate-200 bg-[#fbfcfb] px-4 py-6 text-sm text-slate-500">
                    No unread messages right now.
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03),0_10px_28px_rgba(15,23,42,0.04)]">
              <div className="mb-4">
                <h2 className="text-xl font-semibold tracking-tight text-slate-950">Doctor tools</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Manage settings, availability, and profile information.
                </p>
              </div>

              <div className="grid gap-3">
                <button
                  onClick={openAvailability}
                  className="rounded-[22px] border border-slate-200 bg-[#f8f7f4] px-4 py-3 text-left text-sm font-semibold text-slate-800 transition-colors hover:bg-white"
                >
                  Update availability
                </button>

                <button
                  onClick={openProfile}
                  className="rounded-[22px] border border-slate-200 bg-[#f8f7f4] px-4 py-3 text-left text-sm font-semibold text-slate-800 transition-colors hover:bg-white"
                >
                  Open doctor profile
                </button>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </DoctorLayout>
  );
}