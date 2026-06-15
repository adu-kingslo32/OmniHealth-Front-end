import React from 'react';

export default function ChatWindow({ activeThread }) {
  if (!activeThread) {
    return (
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 min-h-[560px] flex items-center justify-center text-textmuted">
        Select a conversation to begin.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 flex flex-col min-h-[560px]">
      <div className="border-b border-gray-100 pb-4 mb-4">
        <h2 className="font-display text-xl font-bold text-navy">{activeThread.name}</h2>
        <p className="text-sm text-textmuted mt-1">{activeThread.context}</p>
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
  );
}