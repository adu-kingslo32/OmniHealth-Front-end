import React, { useMemo, useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';

const REPORT_TYPES = [
  {
    id: 'appointments',
    title: 'Appointments Report',
    description: 'Review booking volume, completion rate, cancellations, and department scheduling trends.',
    iconBg: 'bg-blue-50 text-blue-700',
  },
  {
    id: 'patients',
    title: 'Patients Report',
    description: 'Track active patients, waiting cases, follow-up load, and front desk payment state.',
    iconBg: 'bg-teal-50 text-teal-700',
  },
  {
    id: 'departments',
    title: 'Departments Report',
    description: 'Measure department performance, staffing pressure, patient flow, and operational risk.',
    iconBg: 'bg-amber-50 text-amber-700',
  },
  {
    id: 'doctors',
    title: 'Doctors Report',
    description: 'See staffing status, shift load, availability, and pending doctor approvals.',
    iconBg: 'bg-rose-50 text-rose-700',
  },
];

const INITIAL_REPORTS = [
  {
    id: 'RPT-001',
    name: 'Weekly Appointments Summary',
    type: 'appointments',
    period: 'Last 7 days',
    createdAt: '2026-06-11 08:10',
    status: 'ready',
    summary: 'Appointments remained strong with Cardiology and Outpatient driving the highest booking volume.',
  },
  {
    id: 'RPT-002',
    name: 'Patient Front Desk Payment Review',
    type: 'patients',
    period: 'Today',
    createdAt: '2026-06-11 09:25',
    status: 'ready',
    summary: 'Most patient checkup payments were collected at the front desk, with a smaller pending balance still open.',
  },
  {
    id: 'RPT-003',
    name: 'Department Operations Monitor',
    type: 'departments',
    period: 'This Week',
    createdAt: '2026-06-11 10:05',
    status: 'processing',
    summary: 'Emergency and Maternity showed the highest operational pressure during the current review cycle.',
  },
  {
    id: 'RPT-004',
    name: 'Doctor Workload Snapshot',
    type: 'doctors',
    period: 'Today',
    createdAt: '2026-06-11 10:40',
    status: 'ready',
    summary: 'Doctor workload remains highest in Pediatrics and Cardiology, with some pending staffing action required.',
  },
];

const STATUS_STYLES = {
  ready: 'bg-green-50 text-green-700 border-green-200',
  processing: 'bg-amber-50 text-amber-700 border-amber-200',
};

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

function StatCard({ label, value, note, accent }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className={`absolute inset-x-0 top-0 h-1 ${accent}`} />
      <div className="text-[0.78rem] font-medium text-textmuted">{label}</div>
      <div className="mt-2 font-display text-3xl font-bold text-navy">{value}</div>
      <div className="mt-2 text-xs text-textmuted">{note}</div>
    </div>
  );
}

function GenerateReportDrawer({
  open,
  selectedType,
  period,
  onClose,
  onTypeChange,
  onPeriodChange,
  onGenerate,
}) {
  if (!open) return null;

  const activeType = REPORT_TYPES.find((item) => item.id === selectedType);

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-xl overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-gray-100 bg-white/95 px-6 py-5 backdrop-blur">
          <div>
            <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal">
              Generate Report
            </p>
            <h2 className="font-display text-2xl font-bold text-navy">Tenant Hospital Report</h2>
            <p className="mt-1 text-sm text-textmuted">
              Create a quick operational report for your hospital admin team.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-navy">Report Type</label>
            <div className="grid gap-3">
              {REPORT_TYPES.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onTypeChange(item.id)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    selectedType === item.id
                      ? 'border-teal bg-teal-pale/50 shadow-sm'
                      : 'border-gray-200 bg-white hover:bg-offwhite'
                  }`}
                >
                  <div className="text-sm font-semibold text-navy">{item.title}</div>
                  <div className="mt-1 text-xs leading-6 text-textmuted">{item.description}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-navy">Period</label>
            <select
              value={period}
              onChange={(e) => onPeriodChange(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            >
              <option>Today</option>
              <option>Last 7 days</option>
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>

          {activeType && (
            <div className="rounded-2xl border border-gray-100 bg-offwhite p-4">
              <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted">
                Selected Summary
              </div>
              <div className="mt-2 text-sm font-semibold text-navy">{activeType.title}</div>
              <p className="mt-2 text-sm leading-6 text-textmuted">{activeType.description}</p>
            </div>
          )}

          <button
            onClick={onGenerate}
            className="w-full rounded-2xl bg-teal py-3 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
          >
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
}

function ReportPreviewDrawer({ report, open, onClose, onExport }) {
  if (!open || !report) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-2xl overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-gray-100 bg-white/95 px-6 py-5 backdrop-blur">
          <div>
            <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal">
              Report Preview
            </p>
            <h2 className="font-display text-2xl font-bold text-navy">{report.name}</h2>
            <p className="mt-1 text-sm text-textmuted">
              {report.period} · {report.createdAt}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="flex flex-wrap gap-3">
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[report.status]}`}>
              {report.status}
            </span>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
              {report.type}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-100 bg-offwhite p-4">
              <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted">Report ID</div>
              <div className="mt-1.5 text-sm font-semibold text-navy">{report.id}</div>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-offwhite p-4">
              <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted">Period</div>
              <div className="mt-1.5 text-sm font-semibold text-navy">{report.period}</div>
            </div>
            <div className="rounded-2xl border border-gray-100 bg-offwhite p-4">
              <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted">Created</div>
              <div className="mt-1.5 text-sm font-semibold text-navy">{report.createdAt}</div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <h3 className="font-display text-lg font-bold text-navy">Summary</h3>
            <p className="mt-3 text-sm leading-7 text-textmuted">{report.summary}</p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-offwhite p-5">
            <h3 className="font-display text-lg font-bold text-navy">Operational Notes</h3>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-textmuted">
              <li>- Review high-load departments and coordinate staffing where queues are growing.</li>
              <li>- Check front desk payment status for pending patient checkups before closing daily operations.</li>
              <li>- Use this report to brief hospital leadership during daily or weekly operational meetings.</li>
            </ul>
          </div>

          <button
            onClick={onExport}
            className="rounded-2xl bg-navy px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
          >
            Export This Report
          </button>
        </div>
      </div>
    </div>
  );
}

function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl bg-navy px-4 py-3 text-sm text-white shadow-2xl">
      <span className="h-2 w-2 rounded-full bg-teal" />
      <span>{message}</span>
    </div>
  );
}

export default function TenantReportsPage() {
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showGenerateDrawer, setShowGenerateDrawer] = useState(false);
  const [selectedType, setSelectedType] = useState('appointments');
  const [period, setPeriod] = useState('Today');
  const [selectedReport, setSelectedReport] = useState(null);
  const [toast, setToast] = useState('');

  const totals = useMemo(() => {
    return {
      all: reports.length,
      ready: reports.filter((item) => item.status === 'ready').length,
      processing: reports.filter((item) => item.status === 'processing').length,
      appointmentReports: reports.filter((item) => item.type === 'appointments').length,
      patientReports: reports.filter((item) => item.type === 'patients').length,
    };
  }, [reports]);

  const filteredReports = useMemo(() => {
    const q = search.trim().toLowerCase();

    return reports.filter((item) => {
      const matchesSearch =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.period.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q);

      const matchesType = typeFilter === 'all' ? true : item.type === typeFilter;
      const matchesStatus = statusFilter === 'all' ? true : item.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [reports, search, typeFilter, statusFilter]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
      setToast('');
    }, 2500);
  };

  const generateReport = () => {
    const activeType = REPORT_TYPES.find((item) => item.id === selectedType);

    const newReport = {
      id: `RPT-${String(reports.length + 1).padStart(3, '0')}`,
      name: `${activeType.title} Summary`,
      type: selectedType,
      period,
      createdAt: '2026-06-11 11:30',
      status: 'ready',
      summary: `${activeType.title} generated for ${period}. Review the operational summary to support hospital planning and daily management decisions.`,
    };

    setReports((prev) => [newReport, ...prev]);
    setShowGenerateDrawer(false);
    showToast(`${activeType.title} generated successfully.`);
  };

  const exportAllReports = () => {
    downloadCSV('tenant-reports.csv', [
      ['ID', 'Name', 'Type', 'Period', 'Created At', 'Status', 'Summary'],
      ...filteredReports.map((item) => [
        item.id,
        item.name,
        item.type,
        item.period,
        item.createdAt,
        item.status,
        item.summary,
      ]),
    ]);
    showToast('Reports exported successfully.');
  };

  const exportSingleReport = (report) => {
    downloadCSV(`${report.id.toLowerCase()}.csv`, [
      ['Field', 'Value'],
      ['Report ID', report.id],
      ['Name', report.name],
      ['Type', report.type],
      ['Period', report.period],
      ['Created At', report.createdAt],
      ['Status', report.status],
      ['Summary', report.summary],
    ]);
    showToast(`${report.name} exported successfully.`);
  };

  return (
    <DashboardLayout
      title="Reports"
      subtitle="Generate hospital reports, review recent summaries, and export tenant-level operational records"
    >
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-5">
          <StatCard label="All Reports" value={totals.all} note="Generated tenant reports" accent="bg-blue-500" />
          <StatCard label="Ready" value={totals.ready} note="Available for review/export" accent="bg-green-500" />
          <StatCard label="Processing" value={totals.processing} note="Still being prepared" accent="bg-amber-500" />
          <StatCard label="Appointment Reports" value={totals.appointmentReports} note="Scheduling summaries" accent="bg-cyan-500" />
          <StatCard label="Patient Reports" value={totals.patientReports} note="Patient activity summaries" accent="bg-teal" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-navy">Report Library</h3>
                <p className="mt-1 text-sm text-textmuted">
                  Review generated reports, open summaries, filter by type, and export hospital reporting data.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={exportAllReports}
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
                >
                  Export
                </button>
                <button
                  onClick={() => setShowGenerateDrawer(true)}
                  className="rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
                >
                  Generate Report
                </button>
              </div>
            </div>

            <div className="grid gap-3 border-b border-gray-100 px-5 py-4 lg:grid-cols-[1fr_auto_auto_auto]">
              <div className="relative">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-textmuted"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search report name, type, period, or status..."
                  className="w-full rounded-xl border border-gray-200 bg-offwhite py-3 pl-9 pr-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal"
              >
                <option value="all">All Types</option>
                <option value="appointments">Appointments</option>
                <option value="patients">Patients</option>
                <option value="departments">Departments</option>
                <option value="doctors">Doctors</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal"
              >
                <option value="all">All Status</option>
                <option value="ready">Ready</option>
                <option value="processing">Processing</option>
              </select>

              <button
                onClick={() => {
                  setSearch('');
                  setTypeFilter('all');
                  setStatusFilter('all');
                }}
                className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-offwhite"
              >
                Reset
              </button>
            </div>

            <div className="divide-y divide-gray-100">
              {filteredReports.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedReport(item)}
                  className="w-full px-5 py-4 text-left transition-colors hover:bg-teal-pale/30"
                >
                  <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
                    <div>
                      <div className="text-sm font-semibold text-navy">{item.name}</div>
                      <div className="mt-1 text-xs text-textmuted">
                        {item.id} · {item.period} · {item.createdAt}
                      </div>
                      <p className="mt-2 max-w-2xl text-sm leading-6 text-textmuted">{item.summary}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 xl:justify-end">
                      <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold capitalize text-blue-700">
                        {item.type}
                      </span>
                      <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[item.status]}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </button>
              ))}

              {filteredReports.length === 0 && (
                <div className="px-5 py-16 text-center">
                  <div className="font-display text-lg font-bold text-navy">No reports found</div>
                  <p className="mt-2 text-sm text-textmuted">
                    Try adjusting the search input or filters.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-4">
                <h3 className="font-display text-lg font-bold text-navy">Report Types</h3>
                <p className="mt-1 text-sm text-textmuted">
                  Quick access to the main reporting areas used by hospital admins.
                </p>
              </div>

              <div className="space-y-3 p-5">
                {REPORT_TYPES.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedType(item.id);
                      setShowGenerateDrawer(true);
                    }}
                    className="w-full rounded-2xl border border-gray-100 bg-offwhite px-4 py-4 text-left transition-all hover:shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.iconBg}`}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                          <rect x="3" y="3" width="18" height="18" rx="2" />
                          <path d="M8 12h8" />
                          <path d="M8 8h8" />
                          <path d="M8 16h5" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-navy">{item.title}</div>
                        <p className="mt-1 text-xs leading-6 text-textmuted">{item.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-4">
                <h3 className="font-display text-lg font-bold text-navy">Reporting Notes</h3>
                <p className="mt-1 text-sm text-textmuted">
                  How tenant-level reports are typically used by hospital operations teams.
                </p>
              </div>

              <div className="space-y-3 p-5 text-sm leading-7 text-textmuted">
                <p>
                  Use appointment reports to review booking performance, cancellations, and daily schedule stability.
                </p>
                <p>
                  Use patient reports to monitor front desk flow, waiting cases, and manual payment tracking for checkups.
                </p>
                <p>
                  Use department and doctor reports to identify staffing pressure and highlight units that need management action.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <GenerateReportDrawer
        open={showGenerateDrawer}
        selectedType={selectedType}
        period={period}
        onClose={() => setShowGenerateDrawer(false)}
        onTypeChange={setSelectedType}
        onPeriodChange={setPeriod}
        onGenerate={generateReport}
      />

      <ReportPreviewDrawer
        report={selectedReport}
        open={!!selectedReport}
        onClose={() => setSelectedReport(null)}
        onExport={() => {
          if (!selectedReport) return;
          exportSingleReport(selectedReport);
        }}
      />

      <Toast message={toast} />
    </DashboardLayout>
  );
}