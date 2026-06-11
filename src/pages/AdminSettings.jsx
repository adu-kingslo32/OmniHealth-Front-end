import React, { useMemo, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const SECTION_TABS = [
  { key: 'general', label: 'General' },
  { key: 'notifications', label: 'Notifications' },
  { key: 'security', label: 'Security' },
  { key: 'branding', label: 'Branding' },
  { key: 'billing', label: 'Billing' },
  { key: 'maintenance', label: 'Maintenance' },
];

const DEFAULT_SETTINGS = {
  general: {
    platformName: 'OmniHealth',
    supportEmail: 'support@omnihealth.cm',
    defaultRegion: 'National',
    timezone: 'Africa/Douala',
    language: 'English',
  },
  notifications: {
    emailAlerts: true,
    smsAlerts: true,
    weeklyDigest: true,
    approvalAlerts: true,
    incidentAlerts: true,
  },
  security: {
    require2FA: false,
    sessionTimeout: '30 minutes',
    passwordRotation: '90 days',
    loginAlerts: true,
    ipRestriction: false,
  },
  branding: {
    primaryColor: '#0f766e',
    accentColor: '#f59e0b',
    platformTagline: 'Connected care for every hospital.',
    showPoweredBy: true,
    allowTenantLogoUploads: true,
  },
  billing: {
    currency: 'XAF',
    taxRate: '19.25%',
    invoicePrefix: 'OMNI',
    autoReminders: true,
    gracePeriod: '7 days',
  },
  maintenance: {
    maintenanceMode: false,
    onboardingEnabled: true,
    publicStatusPage: true,
    backupFrequency: 'Daily',
    auditLogRetention: '180 days',
  },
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

function Field({ label, children, hint }) {
  return (
    <div>
      <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-2">
        {label}
      </div>
      {children}
      {hint && <p className="text-xs text-textmuted mt-2">{hint}</p>}
    </div>
  );
}

function Toggle({ checked, onChange, label, hint }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-gray-100 bg-offwhite p-4">
      <div>
        <div className="text-sm font-semibold text-navy">{label}</div>
        {hint && <div className="text-xs text-textmuted mt-1">{hint}</div>}
      </div>

      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
          checked ? 'bg-teal' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}

function ActivityPanel({ activity }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <h3 className="font-display text-lg font-bold text-navy">Recent Settings Activity</h3>
      </div>

      <div className="p-5 space-y-3">
        {activity.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-offwhite p-6 text-center">
            <div className="text-sm font-semibold text-navy">No changes yet</div>
            <p className="text-xs text-textmuted mt-1">
              Save a settings section to see recent admin actions here.
            </p>
          </div>
        ) : (
          activity.map((item) => (
            <div key={item.id} className="rounded-2xl border border-gray-100 bg-offwhite p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-navy">{item.title}</div>
                <div className="text-[0.68rem] text-textmuted">{item.time}</div>
              </div>
              <p className="text-xs text-textmuted mt-1 leading-6">{item.description}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [activity, setActivity] = useState([
    {
      id: 1,
      title: 'Settings workspace initialized',
      description: 'Admin settings page is ready for platform configuration updates.',
      time: 'Just now',
    },
  ]);

  const addActivity = (title, description) => {
    setActivity((prev) => [
      {
        id: Date.now(),
        title,
        description,
        time: 'Just now',
      },
      ...prev,
    ]);
  };

  const updateSection = (section, field, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const resetSection = (section) => {
    setSettings((prev) => ({
      ...prev,
      [section]: DEFAULT_SETTINGS[section],
    }));
    addActivity(
      `${section.charAt(0).toUpperCase() + section.slice(1)} reset`,
      `The ${section} settings were restored to their default values.`
    );
  };

  const saveSection = (section) => {
    addActivity(
      `${section.charAt(0).toUpperCase() + section.slice(1)} saved`,
      `Changes to the ${section} section were saved in the admin settings workspace.`
    );
  };

  const exportSettings = () => {
    downloadCSV('omnihealth-settings-export.csv', [
      ['Section', 'Field', 'Value'],
      ...Object.entries(settings).flatMap(([section, fields]) =>
        Object.entries(fields).map(([key, value]) => [section, key, String(value)])
      ),
    ]);
    addActivity('Settings exported', 'A CSV snapshot of the current platform settings was downloaded.');
  };

  const enableMaintenanceMode = () => {
    updateSection('maintenance', 'maintenanceMode', true);
    addActivity('Maintenance mode enabled', 'The platform was switched into maintenance mode.');
  };

  const disableMaintenanceMode = () => {
    updateSection('maintenance', 'maintenanceMode', false);
    addActivity('Maintenance mode disabled', 'The platform was returned to normal operating mode.');
  };

  const sectionCompletion = useMemo(() => {
    return {
      general: Object.values(settings.general).filter(Boolean).length,
      notifications: Object.values(settings.notifications).filter(Boolean).length,
      security: Object.values(settings.security).filter(Boolean).length,
      branding: Object.values(settings.branding).filter(Boolean).length,
      billing: Object.values(settings.billing).filter(Boolean).length,
      maintenance: Object.values(settings.maintenance).filter(Boolean).length,
    };
  }, [settings]);

  return (
    <DashboardLayout
      title="Platform Settings"
      subtitle="Configure core OmniHealth platform behavior, branding, security, billing, and maintenance controls"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 xl:grid-cols-6 gap-4">
          {SECTION_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`text-left rounded-2xl p-4 border shadow-sm transition-all ${
                activeTab === tab.key
                  ? 'bg-teal text-white border-teal shadow-md'
                  : 'bg-white border-gray-100 hover:shadow-md hover:-translate-y-0.5'
              }`}
            >
              <div className={`font-display text-2xl font-bold mb-1 ${activeTab === tab.key ? 'text-white' : 'text-navy'}`}>
                {sectionCompletion[tab.key]}
              </div>
              <div className={`text-xs font-medium ${activeTab === tab.key ? 'text-white/85' : 'text-textmuted'}`}>
                {tab.label}
              </div>
            </button>
          ))}
        </div>

        <div className="grid xl:grid-cols-[1.45fr_0.9fr] gap-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h3 className="font-display text-lg font-bold text-navy">
                  {SECTION_TABS.find((tab) => tab.key === activeTab)?.label} Settings
                </h3>
                <p className="text-sm text-textmuted mt-1">
                  Update this section and save changes directly from the admin dashboard.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => resetSection(activeTab)}
                  className="px-4 py-2.5 rounded-2xl border border-gray-200 text-navy text-sm font-semibold hover:bg-offwhite transition-colors"
                >
                  Reset Section
                </button>
                <button
                  onClick={() => saveSection(activeTab)}
                  className="px-4 py-2.5 rounded-2xl bg-teal text-white text-sm font-semibold hover:bg-teal-dark transition-colors"
                >
                  Save Section
                </button>
              </div>
            </div>

            <div className="p-5 space-y-5">
              {activeTab === 'general' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Platform Name">
                      <input
                        value={settings.general.platformName}
                        onChange={(e) => updateSection('general', 'platformName', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      />
                    </Field>

                    <Field label="Support Email">
                      <input
                        value={settings.general.supportEmail}
                        onChange={(e) => updateSection('general', 'supportEmail', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      />
                    </Field>

                    <Field label="Default Region">
                      <input
                        value={settings.general.defaultRegion}
                        onChange={(e) => updateSection('general', 'defaultRegion', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      />
                    </Field>

                    <Field label="Timezone">
                      <input
                        value={settings.general.timezone}
                        onChange={(e) => updateSection('general', 'timezone', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      />
                    </Field>

                    <Field label="Language">
                      <select
                        value={settings.general.language}
                        onChange={(e) => updateSection('general', 'language', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      >
                        <option>English</option>
                        <option>French</option>
                      </select>
                    </Field>
                  </div>
                </>
              )}

              {activeTab === 'notifications' && (
                <div className="space-y-4">
                  <Toggle
                    checked={settings.notifications.emailAlerts}
                    onChange={(value) => updateSection('notifications', 'emailAlerts', value)}
                    label="Email Alerts"
                    hint="Send platform notifications by email to super admin operators."
                  />
                  <Toggle
                    checked={settings.notifications.smsAlerts}
                    onChange={(value) => updateSection('notifications', 'smsAlerts', value)}
                    label="SMS Alerts"
                    hint="Send urgent platform alerts by SMS."
                  />
                  <Toggle
                    checked={settings.notifications.weeklyDigest}
                    onChange={(value) => updateSection('notifications', 'weeklyDigest', value)}
                    label="Weekly Digest"
                    hint="Receive a weekly summary of approvals, usage, and support activity."
                  />
                  <Toggle
                    checked={settings.notifications.approvalAlerts}
                    onChange={(value) => updateSection('notifications', 'approvalAlerts', value)}
                    label="Approval Alerts"
                    hint="Notify the admin team when new hospital approval items arrive."
                  />
                  <Toggle
                    checked={settings.notifications.incidentAlerts}
                    onChange={(value) => updateSection('notifications', 'incidentAlerts', value)}
                    label="Incident Alerts"
                    hint="Send immediate alerts for incidents and high-priority technical issues."
                  />
                </div>
              )}

              {activeTab === 'security' && (
                <>
                  <div className="space-y-4">
                    <Toggle
                      checked={settings.security.require2FA}
                      onChange={(value) => updateSection('security', 'require2FA', value)}
                      label="Require Two-Factor Authentication"
                      hint="Force super admin accounts to use an extra security step."
                    />
                    <Toggle
                      checked={settings.security.loginAlerts}
                      onChange={(value) => updateSection('security', 'loginAlerts', value)}
                      label="Login Alerts"
                      hint="Notify administrators about new or suspicious logins."
                    />
                    <Toggle
                      checked={settings.security.ipRestriction}
                      onChange={(value) => updateSection('security', 'ipRestriction', value)}
                      label="IP Restriction"
                      hint="Restrict admin access to approved IP ranges only."
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Session Timeout">
                      <select
                        value={settings.security.sessionTimeout}
                        onChange={(e) => updateSection('security', 'sessionTimeout', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      >
                        <option>15 minutes</option>
                        <option>30 minutes</option>
                        <option>1 hour</option>
                        <option>4 hours</option>
                      </select>
                    </Field>

                    <Field label="Password Rotation">
                      <select
                        value={settings.security.passwordRotation}
                        onChange={(e) => updateSection('security', 'passwordRotation', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      >
                        <option>30 days</option>
                        <option>60 days</option>
                        <option>90 days</option>
                        <option>180 days</option>
                      </select>
                    </Field>
                  </div>
                </>
              )}

              {activeTab === 'branding' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Primary Color">
                      <input
                        type="color"
                        value={settings.branding.primaryColor}
                        onChange={(e) => updateSection('branding', 'primaryColor', e.target.value)}
                        className="w-full h-12 rounded-2xl border border-gray-200 bg-offwhite px-2 py-2"
                      />
                    </Field>

                    <Field label="Accent Color">
                      <input
                        type="color"
                        value={settings.branding.accentColor}
                        onChange={(e) => updateSection('branding', 'accentColor', e.target.value)}
                        className="w-full h-12 rounded-2xl border border-gray-200 bg-offwhite px-2 py-2"
                      />
                    </Field>
                  </div>

                  <Field label="Platform Tagline">
                    <input
                      value={settings.branding.platformTagline}
                      onChange={(e) => updateSection('branding', 'platformTagline', e.target.value)}
                      className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                    />
                  </Field>

                  <div className="space-y-4">
                    <Toggle
                      checked={settings.branding.showPoweredBy}
                      onChange={(value) => updateSection('branding', 'showPoweredBy', value)}
                      label='Show "Powered by OmniHealth"'
                      hint="Display platform attribution in tenant portals."
                    />
                    <Toggle
                      checked={settings.branding.allowTenantLogoUploads}
                      onChange={(value) => updateSection('branding', 'allowTenantLogoUploads', value)}
                      label="Allow Tenant Logo Uploads"
                      hint="Permit hospitals to upload and update their own portal logos."
                    />
                  </div>
                </>
              )}

              {activeTab === 'billing' && (
                <>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Currency">
                      <select
                        value={settings.billing.currency}
                        onChange={(e) => updateSection('billing', 'currency', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      >
                        <option>XAF</option>
                        <option>USD</option>
                        <option>EUR</option>
                      </select>
                    </Field>

                    <Field label="Tax Rate">
                      <input
                        value={settings.billing.taxRate}
                        onChange={(e) => updateSection('billing', 'taxRate', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      />
                    </Field>

                    <Field label="Invoice Prefix">
                      <input
                        value={settings.billing.invoicePrefix}
                        onChange={(e) => updateSection('billing', 'invoicePrefix', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      />
                    </Field>

                    <Field label="Grace Period">
                      <input
                        value={settings.billing.gracePeriod}
                        onChange={(e) => updateSection('billing', 'gracePeriod', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      />
                    </Field>
                  </div>

                  <Toggle
                    checked={settings.billing.autoReminders}
                    onChange={(value) => updateSection('billing', 'autoReminders', value)}
                    label="Automatic Billing Reminders"
                    hint="Send payment reminders to hospitals before overdue status begins."
                  />
                </>
              )}

              {activeTab === 'maintenance' && (
                <>
                  <div className="space-y-4">
                    <Toggle
                      checked={settings.maintenance.maintenanceMode}
                      onChange={(value) => updateSection('maintenance', 'maintenanceMode', value)}
                      label="Maintenance Mode"
                      hint="Temporarily pause normal platform access during maintenance."
                    />
                    <Toggle
                      checked={settings.maintenance.onboardingEnabled}
                      onChange={(value) => updateSection('maintenance', 'onboardingEnabled', value)}
                      label="Enable Onboarding"
                      hint="Allow new hospitals to continue submitting onboarding applications."
                    />
                    <Toggle
                      checked={settings.maintenance.publicStatusPage}
                      onChange={(value) => updateSection('maintenance', 'publicStatusPage', value)}
                      label="Public Status Page"
                      hint="Show public system health and uptime status."
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Backup Frequency">
                      <select
                        value={settings.maintenance.backupFrequency}
                        onChange={(e) => updateSection('maintenance', 'backupFrequency', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      >
                        <option>Hourly</option>
                        <option>Daily</option>
                        <option>Weekly</option>
                      </select>
                    </Field>

                    <Field label="Audit Log Retention">
                      <select
                        value={settings.maintenance.auditLogRetention}
                        onChange={(e) => updateSection('maintenance', 'auditLogRetention', e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                      >
                        <option>30 days</option>
                        <option>90 days</option>
                        <option>180 days</option>
                        <option>365 days</option>
                      </select>
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3 pt-2">
                    <button
                      onClick={enableMaintenanceMode}
                      className="bg-amber-500 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-amber-600 transition-colors"
                    >
                      Enable Maintenance
                    </button>
                    <button
                      onClick={disableMaintenanceMode}
                      className="bg-green-600 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-green-700 transition-colors"
                    >
                      Disable Maintenance
                    </button>
                    <button
                      onClick={exportSettings}
                      className="border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
                    >
                      Export Settings
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <ActivityPanel activity={activity} />

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-navy">Quick Actions</h3>
                  <p className="text-sm text-textmuted mt-1">
                    Apply common settings actions instantly.
                  </p>
                </div>
              </div>

              <div className="p-5 grid gap-3">
                <button
                  onClick={exportSettings}
                  className="w-full bg-navy text-white py-3 rounded-2xl text-sm font-semibold hover:opacity-95 transition-opacity"
                >
                  Export Full Configuration
                </button>

                <button
                  onClick={() => {
                    setSettings(DEFAULT_SETTINGS);
                    addActivity(
                      'All settings restored',
                      'Every admin settings section was restored to the default starting configuration.'
                    );
                  }}
                  className="w-full border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
                >
                  Restore All Defaults
                </button>

                <button
                  onClick={() => {
                    setActiveTab('security');
                    addActivity(
                      'Security review opened',
                      'The admin workspace switched to the security settings tab.'
                    );
                  }}
                  className="w-full border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
                >
                  Open Security Settings
                </button>

                <button
                  onClick={() => {
                    setActiveTab('maintenance');
                    addActivity(
                      'Maintenance review opened',
                      'The admin workspace switched to the maintenance settings tab.'
                    );
                  }}
                  className="w-full border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
                >
                  Open Maintenance Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}