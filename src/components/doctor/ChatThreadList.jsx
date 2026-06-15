import React from 'react';

export default function ChatThreadList({ messages = [], activeId, onSelect }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4">
      <div className="mb-4">
        <input
          placeholder="Search conversations…"
          className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
        />
      </div>

      <div className="space-y-3">
        {messages.map((thread) => (
          <button
            key={thread.id}
            onClick={() => onSelect?.(thread)}
            className={`w-full text-left rounded-2xl border px-4 py-3 transition-colors ${
              activeId === thread.id
                ? 'border-teal bg-teal-pale/50'
                : 'border-gray-100 hover:bg-offwhite'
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
          </button>
        ))}
      </div>
    </div>
  );
}