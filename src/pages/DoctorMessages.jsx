import React from 'react';
import DoctorLayout from '../components/doctor/DoctorLayout';
import { useDoctorPortal } from '../context/DoctorPortalContext';

export default function DoctorMessages() {
  const { messages } = useDoctorPortal();
  const active = messages[0];

  return (
    <DoctorLayout
      title="Messages"
      subtitle="Keep patient communication separate from hospital operational conversations and respond quickly."
    >
      <div className="grid xl:grid-cols-[0.85fr_1.15fr] gap-6">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4">
          <div className="mb-4">
            <input
              placeholder="Search conversations…"
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </div>

          <div className="space-y-3">
            {messages.map((thread, index) => (
              <div
                key={thread.id}
                className={`rounded-2xl border px-4 py-3 ${
                  index === 0 ? 'border-teal bg-teal-pale/50' : 'border-gray-100'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-medium text-navy">{thread.name}</div>
                    <div className="text-xs uppercase tracking-wide text-textmuted mt-1">
                      {thread.type}
                    </div>
                  </div>

                  {thread.unread > 0 ? (
                    <span className="rounded-full bg-accent px-2 py-1 text-[0.65rem] font-bold text-white">
                      {thread.unread}
                    </span>
                  ) : null}
                </div>

                <p className="mt-2 text-sm text-textmuted">{thread.lastMessage}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 flex flex-col min-h-[560px]">
          <div className="border-b border-gray-100 pb-4 mb-4">
            <h2 className="font-display text-xl font-bold text-navy">{active.name}</h2>
            <p className="text-sm text-textmuted mt-1">{active.context}</p>
          </div>

          <div className="flex-1 space-y-4">
            <div className="max-w-[80%] rounded-2xl bg-offwhite px-4 py-3 text-sm text-navy">
              Hello doctor, I have uploaded my latest blood pressure log.
            </div>
            <div className="ml-auto max-w-[80%] rounded-2xl bg-teal px-4 py-3 text-sm text-white">
              I’ve reviewed it. Please keep the same medication and come in for the 08:30 review.
            </div>
            <div className="max-w-[80%] rounded-2xl bg-offwhite px-4 py-3 text-sm text-navy">
              Thank you doctor, I will be there.
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <div className="flex gap-3">
              <input
                placeholder="Write a secure message…"
                className="flex-1 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
              />
              <button className="rounded-2xl bg-teal px-5 py-3 text-sm font-semibold text-white hover:bg-teal-dark">
                Send
              </button>
            </div>
          </div>
        </div>
      </div>
    </DoctorLayout>
  );
}