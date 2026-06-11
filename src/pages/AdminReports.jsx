import React, { useMemo, useRef, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const REPORT_STATUS_COLORS = {
  draft: 'bg-gray-100 text-gray-600 border-gray-200',
  ready: 'bg-green-50 text-green-700 border-green-200',
  generating: 'bg-blue-50 text-blue-700 border-blue-200',
  flagged: 'bg-rose-50 text-rose-700 border-rose-200',
};

const REPORT_TYPE_COLORS = {
  Revenue: 'bg-accent-light text-amber-700 border-accent/30',
  Usage: 'bg-teal-pale text-teal border-teal-light/40',
  Compliance: 'bg-blue-50 text-blue-700 border-blue-200',
  Clinical: 'bg-purple-50 text-purple-700 border-purple-200',
};

const QUICK_REPORT_TEMPLATES = [
  {
    id: 'revenue-rollup',
    title: 'Revenue Rollup',
    type: 'Revenue',
    description: 'Generate a platform-wide billing and subscription summary.',
    scope: 'All Hospitals',
    output: 'CSV',
  },
  {
    id: 'usage-overview',
    title: 'Usage Overview',
    type: 'Usage',
    description: 'Generate usage activity across hospitals and regions.',
    scope: 'Regional / Hospital',
    output: 'CSV',
  },
  {
    id: 'compliance-watch',
    title: 'Compliance Watch',
    type: 'Compliance',
    description: 'Generate pending approvals and flagged verification items.',
    scope: 'All Hospitals',
    output: 'CSV',
  },
];

const INITIAL_REPORTS = [
  {
    id: 1,
    title: 'Revenue Rollup - June',
    type: 'Revenue',
    hospital: 'All Hospitals',
    region: 'National',
    generatedOn: 'Jun 11, 2026',
    period: 'Current month',
    status: 'ready',
    rows: 14,
    owner: 'System',
    format: 'CSV',
    notes: 'Starter platform revenue snapshot for the current month.',
    amount: '2,410,000 XAF',
  },
  {
    id: 2,
    title: 'Pending Approvals Snapshot',
    type: 'Compliance',
    hospital: 'All Hospitals',
    region: 'National',
    generatedOn: 'Jun 11, 2026',
    period: 'Current week',
    status: 'draft',
    rows: 3,
    owner: 'Compliance Desk',
    format: 'CSV',
    notes: 'Fresh compliance snapshot for newly submitted hospitals.',
    amount: '—',
  },
];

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

function GenerateReportModal({
  open,
  onClose,
  onGenerate,
}) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Revenue');
  const [hospital, setHospital] = useState('All Hospitals');
  const [region, setRegion] = useState('National');
  const [period, setPeriod] = useState('Current month');

  if (!open) return null;

  const handleGenerate = () => {
    const cleanTitle = title.trim() || `${type} Report`;
    onGenerate({
      title: cleanTitle,
      type,
      hospital,
      region,
      period,
    });
    setTitle('');
    setType('Revenue');
    setHospital('All Hospitals');
    setRegion('National');
    setPeriod('Current month');
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/35 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-100 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal mb-2">
              Generate Report
            </p>
            <h2 className="font-display text-2xl font-bold text-navy">
              New Admin Report
            </h2>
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

        <div className="p-6 space-y-5">
          <Field label="Report Title">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              placeholder="e.g. June Revenue Rollup"
            />
          </Field>

          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Report Type">
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              >
                <option value="Revenue">Revenue</option>
                <option value="Usage">Usage</option>
                <option value="Compliance">Compliance</option>
                <option value="Clinical">Clinical</option>
              </select>
            </Field>

            <Field label="Period">
              <input
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="Current month"
              />
            </Field>

            <Field label="Hospital Scope">
              <input
                value={hospital}
                onChange={(e) => setHospital(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="All Hospitals"
              />
            </Field>

            <Field label="Region">
              <input
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="National"
              />
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleGenerate}
              className="bg-teal text-white py-3 rounded-2xl text-sm font-semibold hover:bg-teal-dark transition-colors shadow-sm"
            >
              Generate Now
            </button>
            <button
              onClick={onClose}
              className="border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportDetailPanel({
  report,
  onClose,
  onMarkReady,
  onFlag,
  onRegenerate,
  onDownloadCsv,
}) {
  if (!report) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/35 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-100 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal mb-2">
              Report Detail
            </p>
            <h2 className="font-display text-2xl font-bold text-navy">{report.title}</h2>
            <p className="text-sm text-textmuted mt-1">
              {report.hospital} · {report.region}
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
            <MiniStat label="Type" value={report.type} />
            <MiniStat label="Status" value={report.status} />
            <MiniStat label="Rows" value={report.rows} />
            <MiniStat label="Format" value={report.format} />
          </div>

          <div className="flex flex-wrap gap-3">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${REPORT_TYPE_COLORS[report.type]}`}>
              {report.type}
            </span>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize ${REPORT_STATUS_COLORS[report.status]}`}>
              {report.status}
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Report Details</h3>
            </div>
            <div className="p-5 grid sm:grid-cols-2 gap-4">
              <InfoBlock label="Generated On" value={report.generatedOn} />
              <InfoBlock label="Reporting Period" value={report.period} />
              <InfoBlock label="Owner" value={report.owner} />
              <InfoBlock label="Amount / Value" value={report.amount} />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Notes</h3>
            </div>
            <div className="p-5">
              <p className="text-sm text-textmuted leading-7">{report.notes}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              onClick={() => onMarkReady(report.id)}
              className="bg-teal text-white py-3 rounded-2xl text-sm font-semibold hover:bg-teal-dark transition-colors shadow-sm"
            >
              Mark Ready
            </button>
            <button
              onClick={() => onFlag(report.id)}
              className="bg-rose-500 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-rose-600 transition-colors shadow-sm"
            >
              Flag Report
            </button>
            <button
              onClick={() => onRegenerate(report.id)}
              className="border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              Regenerate
            </button>
            <button
              onClick={() => onDownloadCsv(report)}
              className="border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              Download CSV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-2">
        {label}
      </div>
      {children}
    </div>
  );
}

function QuickReportCard({ item, onGenerate, onExport }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="font-display text-lg font-bold text-navy">{item.title}</div>
          <p className="text-sm text-textmuted mt-1 leading-6">{item.description}</p>
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${REPORT_TYPE_COLORS[item.type]}`}>
          {item.type}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-offwhite rounded-xl p-3 border border-gray-100">
          <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1">
            Scope
          </div>
          <div className="text-sm font-semibold text-navy">{item.scope}</div>
        </div>
        <div className="bg-offwhite rounded-xl p-3 border border-gray-100">
          <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1">
            Output
          </div>
          <div className="text-sm font-semibold text-navy">{item.output}</div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onGenerate}
          className="flex-1 bg-teal text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-teal-dark transition-colors"
        >
          Generate
        </button>
        <button
          onClick={onExport}
          className="flex-1 border border-gray-200 text-navy py-2.5 rounded-xl text-sm font-semibold hover:bg-offwhite transition-colors"
        >
          Export
        </button>
      </div>
    </div>
  );
}

export default function AdminReports() {
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedReport, setSelectedReport] = useState(null);
  const [showGenerateModal, setShowGenerateModal] = useState(false);

  const tableSectionRef = useRef(null);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const q = search.toLowerCase();
      const matchQ =
        report.title.toLowerCase().includes(q) ||
        report.hospital.toLowerCase().includes(q) ||
        report.region.toLowerCase().includes(q) ||
        report.owner.toLowerCase().includes(q);

      const matchType = filterType === 'all' || report.type === filterType;
      const matchStatus = filterStatus === 'all' || report.status === filterStatus;

      return matchQ && matchType && matchStatus;
    });
  }, [reports, search, filterType, filterStatus]);

  const stats = useMemo(() => {
    return {
      totalReports: reports.length,
      readyReports: reports.filter((r) => r.status === 'ready').length,
      generatingReports: reports.filter((r) => r.status === 'generating').length,
      flaggedReports: reports.filter((r) => r.status === 'flagged').length,
      draftReports: reports.filter((r) => r.status === 'draft').length,
      exportableReports: reports.filter((r) => r.format.includes('CSV')).length,
    };
  }, [reports]);

  const scrollToTable = () => {
    tableSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openReport = (report) => {
    setSelectedReport(report);
  };

  const updateReport = (id, updater) => {
    setReports((prev) => {
      const updated = prev.map((report) => (report.id === id ? updater(report) : report));
      const nextSelected = updated.find((report) => report.id === selectedReport?.id);
      if (nextSelected) setSelectedReport(nextSelected);
      return updated;
    });
  };

  const handleGenerateReport = ({ title, type, hospital, region, period }) => {
    const newReport = {
      id: Date.now(),
      title,
      type,
      hospital,
      region,
      generatedOn: 'Jun 11, 2026',
      period,
      status: 'generating',
      rows: 0,
      owner: 'Super Admin',
      format: 'CSV',
      notes: 'Newly generated report from the admin reports workspace.',
      amount: type === 'Revenue' ? '0 XAF' : '—',
    };

    setReports((prev) => [newReport, ...prev]);
    setSelectedReport(newReport);
    setShowGenerateModal(false);
  };

  const handleGenerateFromTemplate = (template) => {
    handleGenerateReport({
      title: template.title,
      type: template.type,
      hospital: 'All Hospitals',
      region: 'National',
      period: 'Current period',
    });
  };

  const handleMarkReady = (id) => {
    updateReport(id, (report) => ({
      ...report,
      status: 'ready',
      rows: report.rows === 0 ? 12 : report.rows,
      notes: `${report.notes} Marked ready by super admin.`,
    }));
  };

  const handleFlag = (id) => {
    updateReport(id, (report) => ({
      ...report,
      status: 'flagged',
      notes: `${report.notes} Flagged for review.`,
    }));
  };

  const handleRegenerate = (id) => {
    updateReport(id, (report) => ({
      ...report,
      status: 'generating',
      notes: `${report.notes} Regeneration started.`,
    }));
  };

  const handleDownloadCsv = (report) => {
    downloadCSV(`report-${report.id}.csv`, [
      ['Title', 'Type', 'Hospital', 'Region', 'Status', 'Generated On', 'Owner', 'Rows', 'Amount', 'Notes'],
      [
        report.title,
        report.type,
        report.hospital,
        report.region,
        report.status,
        report.generatedOn,
        report.owner,
        report.rows,
        report.amount,
        report.notes,
      ],
    ]);
  };

  const handleExportCurrentView = () => {
    downloadCSV('omnihealth-reports.csv', [
      ['Title', 'Type', 'Hospital', 'Region', 'Status', 'Generated On', 'Period', 'Owner', 'Rows', 'Format', 'Amount'],
      ...filteredReports.map((report) => [
        report.title,
        report.type,
        report.hospital,
        report.region,
        report.status,
        report.generatedOn,
        report.period,
        report.owner,
        report.rows,
        report.format,
        report.amount,
      ]),
    ]);
  };

  const statButtons = [
    {
      label: 'Total Reports',
      value: stats.totalReports,
      color: '#0a9396',
      bg: 'bg-teal-pale',
      onClick: () => {
        setFilterStatus('all');
        setFilterType('all');
        scrollToTable();
      },
    },
    {
      label: 'Ready',
      value: stats.readyReports,
      color: '#16a34a',
      bg: 'bg-green-50',
      onClick: () => {
        setFilterStatus('ready');
        scrollToTable();
      },
    },
    {
      label: 'Generating',
      value: stats.generatingReports,
      color: '#1458b8',
      bg: 'bg-blue-50',
      onClick: () => {
        setFilterStatus('generating');
        scrollToTable();
      },
    },
    {
      label: 'Flagged',
      value: stats.flaggedReports,
      color: '#be123c',
      bg: 'bg-rose-50',
      onClick: () => {
        setFilterStatus('flagged');
        scrollToTable();
      },
    },
    {
      label: 'Draft',
      value: stats.draftReports,
      color: '#6b7280',
      bg: 'bg-gray-100',
      onClick: () => {
        setFilterStatus('draft');
        scrollToTable();
      },
    },
    {
      label: 'Exportable',
      value: stats.exportableReports,
      color: '#d97706',
      bg: 'bg-amber-50',
      onClick: () => {
        setFilterStatus('all');
        scrollToTable();
      },
    },
  ];

  return (
    <DashboardLayout
      title="Reports + Analytics"
      subtitle="Generate fresh admin reports, review results, and export analytics across OmniHealth"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 xl:grid-cols-6 gap-4">
          {statButtons.map((item) => (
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
          <div className="px-5 py-4 border-b border-gray-100">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h3 className="font-display text-lg font-bold text-navy">Quick Generate</h3>
                <p className="text-sm text-textmuted mt-1">
                  Start with a quick report template or generate a custom report from scratch.
                </p>
              </div>
              <button
                onClick={() => setShowGenerateModal(true)}
                className="px-4 py-2.5 rounded-2xl bg-navy text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Generate New Report
              </button>
            </div>
          </div>

          <div className="p-5 grid grid-cols-1 xl:grid-cols-3 gap-5">
            {QUICK_REPORT_TEMPLATES.map((item) => (
              <QuickReportCard
                key={item.id}
                item={item}
                onGenerate={() => handleGenerateFromTemplate(item)}
                onExport={() =>
                  downloadCSV(`${item.id}.csv`, [
                    ['Template', 'Type', 'Scope', 'Output'],
                    [item.title, item.type, item.scope, item.output],
                  ])
                }
              />
            ))}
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
                  placeholder="Search by report title, hospital, region, or owner…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                onClick={handleExportCurrentView}
                className="px-4 py-3 rounded-2xl bg-navy text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Export Current View
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {['all', 'Revenue', 'Usage', 'Compliance', 'Clinical'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    filterType === type
                      ? 'bg-navy text-white'
                      : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'
                  }`}
                >
                  {type === 'all' ? 'All Types' : type}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {['all', 'draft', 'ready', 'generating', 'flagged'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold capitalize transition-colors ${
                    filterStatus === status
                      ? 'bg-navy text-white'
                      : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'
                  }`}
                >
                  {status === 'all' ? 'All Status' : status}
                </button>
              ))}
            </div>
          </div>

          <div className="px-4 sm:px-5 py-4 border-b border-gray-100 bg-offwhite/70">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-navy">Generated Reports</h3>
                <p className="text-sm text-textmuted mt-1">
                  Open any generated report to manage status or export data.
                </p>
              </div>
              <div className="text-xs text-textmuted">
                Showing {filteredReports.length} of {reports.length} reports
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1120px]">
              <thead>
                <tr className="border-b border-gray-100 bg-white">
                  {[
                    'Report',
                    'Type',
                    'Hospital',
                    'Region',
                    'Generated On',
                    'Period',
                    'Status',
                    'Owner',
                    'Format',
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
                {filteredReports.map((report) => (
                  <tr
                    key={report.id}
                    className="border-b border-gray-50 hover:bg-teal-pale/40 cursor-pointer transition-colors group"
                    onClick={() => openReport(report)}
                  >
                    <td className="px-4 py-4">
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-navy group-hover:text-teal transition-colors truncate">
                          {report.title}
                        </div>
                        <div className="text-xs text-textmuted truncate">{report.notes}</div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${REPORT_TYPE_COLORS[report.type]}`}>
                        {report.type}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{report.hospital}</td>
                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{report.region}</td>
                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{report.generatedOn}</td>
                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{report.period}</td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${REPORT_STATUS_COLORS[report.status]}`}>
                        {report.status}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{report.owner}</td>
                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{report.format}</td>

                    <td className="px-4 py-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openReport(report);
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

            {filteredReports.length === 0 && (
              <div className="text-center py-20">
                <div className="w-14 h-14 rounded-2xl bg-offwhite border border-gray-100 mx-auto flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#7a9ea5" strokeWidth="2" className="w-6 h-6">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <div className="font-display text-lg font-bold text-navy mb-1">No reports found</div>
                <p className="text-sm text-textmuted">
                  Generate your first report or change your filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <GenerateReportModal
        open={showGenerateModal}
        onClose={() => setShowGenerateModal(false)}
        onGenerate={handleGenerateReport}
      />

      <ReportDetailPanel
        report={selectedReport}
        onClose={() => setSelectedReport(null)}
        onMarkReady={handleMarkReady}
        onFlag={handleFlag}
        onRegenerate={handleRegenerate}
        onDownloadCsv={handleDownloadCsv}
      />
    </DashboardLayout>
  );
}