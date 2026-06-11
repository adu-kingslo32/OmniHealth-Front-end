import React, { useMemo, useRef, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const STATUS_COLORS = {
  open: 'bg-amber-50 text-amber-700 border-amber-200',
  in_progress: 'bg-blue-50 text-blue-700 border-blue-200',
  escalated: 'bg-rose-50 text-rose-700 border-rose-200',
  resolved: 'bg-green-50 text-green-700 border-green-200',
};

const PRIORITY_COLORS = {
  low: 'bg-gray-100 text-gray-600 border-gray-200',
  medium: 'bg-teal-pale text-teal border-teal-light/40',
  high: 'bg-orange-50 text-orange-700 border-orange-200',
  critical: 'bg-rose-50 text-rose-700 border-rose-200',
};

const CATEGORY_COLORS = {
  Billing: 'bg-accent-light text-amber-700 border-accent/30',
  Technical: 'bg-blue-50 text-blue-700 border-blue-200',
  Onboarding: 'bg-teal-pale text-teal border-teal-light/40',
  Compliance: 'bg-purple-50 text-purple-700 border-purple-200',
};

const INITIAL_TICKETS = [
  {
    id: 1,
    subject: 'Unable to activate tenant subscription',
    category: 'Billing',
    hospital: 'Central General Hospital',
    region: 'Centre',
    requester: 'Dr. Alain Mvondo',
    email: 'admin@centralgeneral.cm',
    createdAt: 'Jun 11, 2026 · 08:10',
    updatedAt: 'Jun 11, 2026 · 09:30',
    status: 'open',
    priority: 'high',
    channel: 'Email',
    assignedTo: 'Unassigned',
    notes: 'Hospital submitted payment proof but activation is still pending.',
    internalNote: 'Needs billing confirmation against latest invoice.',
    conversation: [
      { id: 'm1', sender: 'Requester', text: 'We paid but the hospital still cannot access premium features.', time: '08:10' },
      { id: 'm2', sender: 'System', text: 'Ticket created and waiting for super admin review.', time: '08:11' },
    ],
  },
  {
    id: 2,
    subject: 'Need help verifying uploaded documents',
    category: 'Compliance',
    hospital: 'St. Mary Women’s Hospital',
    region: 'West',
    requester: 'Dr. Esther Kamto',
    email: 'director@stmarywomen.cm',
    createdAt: 'Jun 11, 2026 · 09:05',
    updatedAt: 'Jun 11, 2026 · 09:42',
    status: 'in_progress',
    priority: 'medium',
    channel: 'Portal',
    assignedTo: 'Compliance Desk',
    notes: 'Applicant needs guidance on what document is still missing from the onboarding review.',
    internalNote: 'Waiting for updated tax clearance copy.',
    conversation: [
      { id: 'm1', sender: 'Requester', text: 'Please clarify why our approval is still pending.', time: '09:05' },
      { id: 'm2', sender: 'Support', text: 'We are reviewing the tax clearance document now.', time: '09:42' },
    ],
  },
  {
    id: 3,
    subject: 'Doctors cannot see lab results',
    category: 'Technical',
    hospital: 'Douala Specialist Clinic',
    region: 'Littoral',
    requester: 'Clarisse Etame',
    email: 'ceo@doualaspecialist.cm',
    createdAt: 'Jun 10, 2026 · 16:20',
    updatedAt: 'Jun 11, 2026 · 10:12',
    status: 'escalated',
    priority: 'critical',
    channel: 'WhatsApp',
    assignedTo: 'Engineering',
    notes: 'Tenant reports lab results are missing for some doctor accounts.',
    internalNote: 'Requires engineering review of permissions sync.',
    conversation: [
      { id: 'm1', sender: 'Requester', text: 'Our specialists cannot access new lab results.', time: '16:20' },
      { id: 'm2', sender: 'Support', text: 'We have escalated this to engineering for immediate review.', time: '10:12' },
    ],
  },
  {
    id: 4,
    subject: 'How to upload hospital logo during setup',
    category: 'Onboarding',
    hospital: 'Hope Diagnostic Centre',
    region: 'South',
    requester: 'Roland Mba',
    email: 'admin@hopediagnostic.cm',
    createdAt: 'Jun 10, 2026 · 14:00',
    updatedAt: 'Jun 10, 2026 · 15:15',
    status: 'resolved',
    priority: 'low',
    channel: 'Portal',
    assignedTo: 'Onboarding Team',
    notes: 'User needed help finding logo upload step during account setup.',
    internalNote: 'Resolved with screenshot guidance.',
    conversation: [
      { id: 'm1', sender: 'Requester', text: 'Where do I upload the hospital logo?', time: '14:00' },
      { id: 'm2', sender: 'Support', text: 'You can upload it from the branding section in tenant setup.', time: '15:15' },
    ],
  },
  {
    id: 5,
    subject: 'Approval request not moving forward',
    category: 'Compliance',
    hospital: 'Mile 4 Community Clinic',
    region: 'South-West',
    requester: 'Sister Linda Besong',
    email: 'clinic@mile4community.cm',
    createdAt: 'Jun 11, 2026 · 07:48',
    updatedAt: 'Jun 11, 2026 · 08:22',
    status: 'open',
    priority: 'medium',
    channel: 'Email',
    assignedTo: 'Unassigned',
    notes: 'The clinic wants to know which compliance item is blocking approval.',
    internalNote: 'Need to request updated tax clearance and visible ministry stamp.',
    conversation: [
      { id: 'm1', sender: 'Requester', text: 'Please tell us what is missing in our application.', time: '07:48' },
      { id: 'm2', sender: 'System', text: 'Ticket created successfully.', time: '07:49' },
    ],
  },
];

function formatLabel(value) {
  return value.replace(/_/g, ' ');
}

function downloadCSV(filename, rows) {
  const escape = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const csv = rows.map((row) => row.map(escape).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function MiniStat({ label, value }) {
  return (
    <div className="bg-offwhite rounded-2xl p-4 border border-gray-100">
      <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1.5">
        {label}
      </div>
      <div className="font-display font-bold text-navy text-base">{value}</div>
    </div>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div className="bg-offwhite rounded-xl p-4 border border-gray-100">
      <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1.5">
        {label}
      </div>
      <div className="text-sm font-semibold text-navy break-words">{value}</div>
    </div>
  );
}

function QuickActionCard({ title, description, buttonLabel, onClick }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
      <div className="font-display text-lg font-bold text-navy">{title}</div>
      <p className="text-sm text-textmuted mt-2 leading-6">{description}</p>
      <button
        onClick={onClick}
        className="mt-4 w-full bg-teal text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-teal-dark transition-colors"
      >
        {buttonLabel}
      </button>
    </div>
  );
}

function TicketPanel({
  ticket,
  replyText,
  internalText,
  onClose,
  onReplyChange,
  onInternalChange,
  onSendReply,
  onSaveInternal,
  onResolve,
  onReopen,
  onEscalate,
  onSetPriority,
}) {
  if (!ticket) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/35 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-100 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal mb-2">
              Support Ticket
            </p>
            <h2 className="font-display text-2xl font-bold text-navy">{ticket.subject}</h2>
            <p className="text-sm text-textmuted mt-1">
              {ticket.hospital} · {ticket.region}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-textmuted hover:text-navy transition-colors p-2 rounded-xl hover:bg-offwhite"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <MiniStat label="Category" value={ticket.category} />
            <MiniStat label="Status" value={formatLabel(ticket.status)} />
            <MiniStat label="Priority" value={ticket.priority} />
            <MiniStat label="Channel" value={ticket.channel} />
          </div>

          <div className="flex flex-wrap gap-3">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${CATEGORY_COLORS[ticket.category]}`}>
              {ticket.category}
            </span>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize ${STATUS_COLORS[ticket.status]}`}>
              {formatLabel(ticket.status)}
            </span>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize ${PRIORITY_COLORS[ticket.priority]}`}>
              {ticket.priority}
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Ticket Details</h3>
            </div>
            <div className="p-5 grid sm:grid-cols-2 gap-4">
              <InfoBlock label="Requester" value={ticket.requester} />
              <InfoBlock label="Email" value={ticket.email} />
              <InfoBlock label="Assigned To" value={ticket.assignedTo} />
              <InfoBlock label="Updated At" value={ticket.updatedAt} />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Conversation</h3>
            </div>
            <div className="p-5 space-y-3">
              {ticket.conversation.map((message) => (
                <div key={message.id} className="rounded-2xl border border-gray-100 bg-offwhite p-4">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="text-sm font-semibold text-navy">{message.sender}</div>
                    <div className="text-xs text-textmuted">{message.time}</div>
                  </div>
                  <p className="text-sm text-textmuted leading-6">{message.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Reply to Requester</h3>
            </div>
            <div className="p-5">
              <textarea
                value={replyText}
                onChange={(e) => onReplyChange(e.target.value)}
                rows={5}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy placeholder-textmuted focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal resize-none transition-all"
                placeholder="Write a reply to the hospital or requester..."
              />
              <button
                onClick={onSendReply}
                className="mt-3 px-4 py-2.5 rounded-xl bg-teal text-white text-sm font-semibold hover:bg-teal-dark transition-colors"
              >
                Send Reply
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Internal Note</h3>
            </div>
            <div className="p-5">
              <textarea
                value={internalText}
                onChange={(e) => onInternalChange(e.target.value)}
                rows={4}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy placeholder-textmuted focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal resize-none transition-all"
                placeholder="Internal admin note..."
              />
              <button
                onClick={onSaveInternal}
                className="mt-3 px-4 py-2.5 rounded-xl bg-navy text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Save Internal Note
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              onClick={onResolve}
              className="bg-green-600 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-green-700 transition-colors shadow-sm"
            >
              Resolve Ticket
            </button>
            <button
              onClick={onReopen}
              className="border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              Reopen Ticket
            </button>
            <button
              onClick={onEscalate}
              className="bg-rose-500 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-rose-600 transition-colors shadow-sm"
            >
              Escalate
            </button>
            <button
              onClick={() => onSetPriority(ticket.priority === 'critical' ? 'medium' : 'critical')}
              className="border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              {ticket.priority === 'critical' ? 'Set Medium Priority' : 'Set Critical Priority'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminSupport() {
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [internalText, setInternalText] = useState('');

  const tableSectionRef = useRef(null);

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const q = search.toLowerCase();
      const matchQ =
        ticket.subject.toLowerCase().includes(q) ||
        ticket.hospital.toLowerCase().includes(q) ||
        ticket.requester.toLowerCase().includes(q) ||
        ticket.region.toLowerCase().includes(q);

      const matchStatus = filterStatus === 'all' || ticket.status === filterStatus;
      const matchCategory = filterCategory === 'all' || ticket.category === filterCategory;

      return matchQ && matchStatus && matchCategory;
    });
  }, [tickets, search, filterStatus, filterCategory]);

  const stats = useMemo(() => {
    return {
      total: tickets.length,
      open: tickets.filter((t) => t.status === 'open').length,
      inProgress: tickets.filter((t) => t.status === 'in_progress').length,
      escalated: tickets.filter((t) => t.status === 'escalated').length,
      resolved: tickets.filter((t) => t.status === 'resolved').length,
      critical: tickets.filter((t) => t.priority === 'critical').length,
    };
  }, [tickets]);

  const scrollToTable = () => {
    tableSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openTicket = (ticket) => {
    setSelectedTicket(ticket);
    setReplyText('');
    setInternalText(ticket.internalNote || '');
  };

  const updateTicket = (id, updater) => {
    setTickets((prev) => {
      const updated = prev.map((ticket) => (ticket.id === id ? updater(ticket) : ticket));
      const nextSelected = updated.find((ticket) => ticket.id === selectedTicket?.id);
      if (nextSelected) {
        setSelectedTicket(nextSelected);
        setInternalText(nextSelected.internalNote || '');
      }
      return updated;
    });
  };

  const appendConversation = (ticket, sender, text) => ({
    ...ticket,
    updatedAt: 'Jun 11, 2026 · 12:30',
    conversation: [
      ...ticket.conversation,
      {
        id: `${ticket.id}-${ticket.conversation.length + 1}-${Date.now()}`,
        sender,
        text,
        time: '12:30',
      },
    ],
  });

  const handleSendReply = () => {
    if (!selectedTicket || !replyText.trim()) return;

    updateTicket(selectedTicket.id, (ticket) => ({
      ...appendConversation(ticket, 'Support', replyText.trim()),
      status: ticket.status === 'open' ? 'in_progress' : ticket.status,
      assignedTo: ticket.assignedTo === 'Unassigned' ? 'Support Desk' : ticket.assignedTo,
    }));

    setReplyText('');
  };

  const handleSaveInternal = () => {
    if (!selectedTicket) return;

    updateTicket(selectedTicket.id, (ticket) => ({
      ...ticket,
      updatedAt: 'Jun 11, 2026 · 12:30',
      internalNote: internalText.trim() || ticket.internalNote,
    }));
  };

  const handleResolve = () => {
    if (!selectedTicket) return;

    updateTicket(selectedTicket.id, (ticket) => ({
      ...appendConversation(ticket, 'System', 'Ticket marked as resolved by super admin.'),
      status: 'resolved',
      assignedTo: ticket.assignedTo === 'Unassigned' ? 'Support Desk' : ticket.assignedTo,
    }));
  };

  const handleReopen = () => {
    if (!selectedTicket) return;

    updateTicket(selectedTicket.id, (ticket) => ({
      ...appendConversation(ticket, 'System', 'Ticket reopened for additional follow-up.'),
      status: 'open',
    }));
  };

  const handleEscalate = () => {
    if (!selectedTicket) return;

    updateTicket(selectedTicket.id, (ticket) => ({
      ...appendConversation(ticket, 'System', 'Ticket escalated for higher-priority handling.'),
      status: 'escalated',
      priority: ticket.priority === 'critical' ? 'critical' : 'high',
      assignedTo: 'Engineering / Senior Ops',
    }));
  };

  const handleSetPriority = (priority) => {
    if (!selectedTicket) return;

    updateTicket(selectedTicket.id, (ticket) => ({
      ...ticket,
      updatedAt: 'Jun 11, 2026 · 12:30',
      priority,
    }));
  };

  const handleExport = () => {
    downloadCSV('omnihealth-support-tickets.csv', [
      ['Subject', 'Category', 'Hospital', 'Region', 'Requester', 'Status', 'Priority', 'Assigned To', 'Created At', 'Updated At'],
      ...filteredTickets.map((ticket) => [
        ticket.subject,
        ticket.category,
        ticket.hospital,
        ticket.region,
        ticket.requester,
        ticket.status,
        ticket.priority,
        ticket.assignedTo,
        ticket.createdAt,
        ticket.updatedAt,
      ]),
    ]);
  };

  const statCards = [
    {
      label: 'All Tickets',
      value: stats.total,
      color: '#0a9396',
      bg: 'bg-teal-pale',
      onClick: () => {
        setFilterStatus('all');
        scrollToTable();
      },
    },
    {
      label: 'Open',
      value: stats.open,
      color: '#d97706',
      bg: 'bg-amber-50',
      onClick: () => {
        setFilterStatus('open');
        scrollToTable();
      },
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      color: '#2563eb',
      bg: 'bg-blue-50',
      onClick: () => {
        setFilterStatus('in_progress');
        scrollToTable();
      },
    },
    {
      label: 'Escalated',
      value: stats.escalated,
      color: '#e11d48',
      bg: 'bg-rose-50',
      onClick: () => {
        setFilterStatus('escalated');
        scrollToTable();
      },
    },
    {
      label: 'Resolved',
      value: stats.resolved,
      color: '#16a34a',
      bg: 'bg-green-50',
      onClick: () => {
        setFilterStatus('resolved');
        scrollToTable();
      },
    },
    {
      label: 'Critical',
      value: stats.critical,
      color: '#be123c',
      bg: 'bg-rose-50',
      onClick: () => {
        setFilterStatus('all');
        scrollToTable();
      },
    },
  ];

  return (
    <DashboardLayout
      title="Support Desk"
      subtitle="Manage tenant support tickets, respond to hospitals, and track escalations across OmniHealth"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 xl:grid-cols-6 gap-4">
          {statCards.map((item) => (
            <button
              key={item.label}
              onClick={item.onClick}
              className={`text-left bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all ${item.bg}`}
            >
              <div className="font-display text-2xl font-bold mb-1" style={{ color: item.color }}>
                {item.value}
              </div>
              <div className="text-xs text-textmuted font-medium">{item.label}</div>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h3 className="font-display text-lg font-bold text-navy">Quick Actions</h3>
              <p className="text-sm text-textmuted mt-1">
                Jump directly into common support views for faster review.
              </p>
            </div>
            <button
              onClick={handleExport}
              className="px-4 py-2.5 rounded-2xl bg-navy text-white text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              Export Tickets
            </button>
          </div>

          <div className="p-5 grid grid-cols-1 xl:grid-cols-3 gap-5">
            <QuickActionCard
              title="Open Billing Issues"
              description="Focus on unresolved billing-related tickets from hospitals."
              buttonLabel="View Billing Tickets"
              onClick={() => {
                setFilterCategory('Billing');
                setFilterStatus('open');
                scrollToTable();
              }}
            />
            <QuickActionCard
              title="Escalated Technical Cases"
              description="Review urgent technical problems that need engineering attention."
              buttonLabel="View Escalations"
              onClick={() => {
                setFilterCategory('Technical');
                setFilterStatus('escalated');
                scrollToTable();
              }}
            />
            <QuickActionCard
              title="Onboarding Help Requests"
              description="Track new tenant setup questions and onboarding blockers."
              buttonLabel="View Onboarding"
              onClick={() => {
                setFilterCategory('Onboarding');
                setFilterStatus('all');
                scrollToTable();
              }}
            />
          </div>
        </div>

        <div ref={tableSectionRef} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-gray-100 space-y-4">
            <div className="flex flex-col xl:flex-row xl:items-center gap-4">
              <div className="relative flex-1">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-textmuted"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  className="w-full pl-9 pr-4 py-3 rounded-2xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all bg-offwhite"
                  placeholder="Search by subject, hospital, requester, or region…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                onClick={handleExport}
                className="px-4 py-3 rounded-2xl bg-navy text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Export Current View
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {['all', 'open', 'in_progress', 'escalated', 'resolved'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold capitalize transition-colors ${
                    filterStatus === status
                      ? 'bg-navy text-white'
                      : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'
                  }`}
                >
                  {status === 'all' ? 'All Status' : formatLabel(status)}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {['all', 'Billing', 'Technical', 'Onboarding', 'Compliance'].map((category) => (
                <button
                  key={category}
                  onClick={() => setFilterCategory(category)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    filterCategory === category
                      ? 'bg-navy text-white'
                      : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'
                  }`}
                >
                  {category === 'all' ? 'All Categories' : category}
                </button>
              ))}
            </div>
          </div>

          <div className="px-4 sm:px-5 py-4 border-b border-gray-100 bg-offwhite/70">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-navy">Support Tickets</h3>
                <p className="text-sm text-textmuted mt-1">
                  Open any ticket to reply, escalate, resolve, or update internal notes.
                </p>
              </div>
              <div className="text-xs text-textmuted">
                Showing {filteredTickets.length} of {tickets.length} tickets
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1120px]">
              <thead>
                <tr className="border-b border-gray-100 bg-white">
                  {[
                    'Subject',
                    'Category',
                    'Hospital',
                    'Requester',
                    'Status',
                    'Priority',
                    'Assigned To',
                    'Updated At',
                    '',
                  ].map((header) => (
                    <th
                      key={header}
                      className="text-left text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted px-4 py-3 whitespace-nowrap"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredTickets.map((ticket) => (
                  <tr
                    key={ticket.id}
                    className="border-b border-gray-50 hover:bg-teal-pale/40 cursor-pointer transition-colors group"
                    onClick={() => openTicket(ticket)}
                  >
                    <td className="px-4 py-4">
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-navy group-hover:text-teal transition-colors truncate">
                          {ticket.subject}
                        </div>
                        <div className="text-xs text-textmuted truncate">{ticket.region}</div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${CATEGORY_COLORS[ticket.category]}`}>
                        {ticket.category}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{ticket.hospital}</td>
                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{ticket.requester}</td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_COLORS[ticket.status]}`}>
                        {formatLabel(ticket.status)}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${PRIORITY_COLORS[ticket.priority]}`}>
                        {ticket.priority}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{ticket.assignedTo}</td>
                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{ticket.updatedAt}</td>

                    <td className="px-4 py-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openTicket(ticket);
                        }}
                        className="p-1 rounded-lg hover:bg-white/70"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="w-4 h-4 text-textmuted group-hover:text-teal transition-colors"
                        >
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredTickets.length === 0 && (
              <div className="text-center py-20">
                <div className="w-14 h-14 rounded-2xl bg-offwhite border border-gray-100 mx-auto flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#7a9ea5" strokeWidth="2" className="w-6 h-6">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <div className="font-display text-lg font-bold text-navy mb-1">No tickets found</div>
                <p className="text-sm text-textmuted">
                  Try changing your filters or search terms.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <TicketPanel
        ticket={selectedTicket}
        replyText={replyText}
        internalText={internalText}
        onClose={() => setSelectedTicket(null)}
        onReplyChange={setReplyText}
        onInternalChange={setInternalText}
        onSendReply={handleSendReply}
        onSaveInternal={handleSaveInternal}
        onResolve={handleResolve}
        onReopen={handleReopen}
        onEscalate={handleEscalate}
        onSetPriority={handleSetPriority}
      />
    </DashboardLayout>
  );
}