import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const TABS = ['Profile','Platform','Notifications','Security','Billing'];

function Section({ title, desc, children }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
      <div className="mb-5 pb-4 border-b border-gray-100">
        <h3 className="font-display font-bold text-navy text-sm">{title}</h3>
        {desc && <p className="text-xs text-textmuted mt-0.5">{desc}</p>}
      </div>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-start mb-5 last:mb-0">
      <label className="text-xs font-semibold text-navy pt-2.5 sm:text-right uppercase tracking-wider">{label}</label>
      <div className="sm:col-span-2">{children}</div>
    </div>
  );
}

const input = "w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all bg-offwhite hover:bg-white";

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState('Profile');
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    name:'Patrick Nkemdirim',
    email:'admin@omnihealth.cm',
    phone:'+237 690 112 334',
    role:'Super Admin',
    bio:'Platform administrator for OmniHealth Cameroon.'
  });
  const [platform, setPlatform] = useState({
    platformName:'OmniHealth',
    supportEmail:'support@omnihealth.cm',
    maxHospitals:'500',
    defaultPlan:'Basic',
    maintenanceMode:false
  });
  const [notifs, setNotifs] = useState({
    emailNewHospital:true,
    emailApproval:true,
    emailSubscription:true,
    smsAlerts:false,
    weeklyReport:true
  });
  const [twoFA, setTwoFA] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <DashboardLayout title="Settings" subtitle="Manage your profile and platform configuration">
      {/* Tab bar */}
      <div className="flex gap-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-1.5 mb-6 overflow-x-auto">
        {TABS.map(t => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              activeTab===t ? 'bg-navy text-white' : 'text-textmuted hover:text-navy hover:bg-offwhite'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Toast */}
      {saved && (
        <div className="fixed bottom-6 right-6 z-50 bg-teal text-white px-5 py-3 rounded-2xl shadow-card-lg text-sm font-semibold flex items-center gap-2 animate-fadeUp1">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Settings saved successfully
        </div>
      )}

      {/* Profile */}
      {activeTab === 'Profile' && (
        <Section title="Personal Information" desc="Update your super admin profile details">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-teal flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
              {profile.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
            </div>
            <div>
              <div className="font-semibold text-navy text-sm">{profile.name}</div>
              <div className="text-xs text-textmuted">{profile.role}</div>
              <button className="mt-1.5 text-xs text-teal font-semibold hover:text-teal-dark transition-colors">Change avatar</button>
            </div>
          </div>

          <Field label="Full Name">
            <input className={input} value={profile.name} onChange={e=>setProfile(p=>({...p,name:e.target.value}))} />
          </Field>
          <Field label="Email">
            <input className={input} type="email" value={profile.email} onChange={e=>setProfile(p=>({...p,email:e.target.value}))} />
          </Field>
          <Field label="Phone">
            <input className={input} value={profile.phone} onChange={e=>setProfile(p=>({...p,phone:e.target.value}))} />
          </Field>
          <Field label="Bio">
            <textarea className={input} rows={3} value={profile.bio} onChange={e=>setProfile(p=>({...p,bio:e.target.value}))} style={{resize:'none'}} />
          </Field>
        </Section>
      )}

      {/* Platform */}
      {activeTab === 'Platform' && (
        <Section title="Platform Configuration" desc="Global settings for the OmniHealth platform">
          <Field label="Platform Name">
            <input className={input} value={platform.platformName} onChange={e=>setPlatform(p=>({...p,platformName:e.target.value}))} />
          </Field>
          <Field label="Support Email">
            <input className={input} type="email" value={platform.supportEmail} onChange={e=>setPlatform(p=>({...p,supportEmail:e.target.value}))} />
          </Field>
          <Field label="Max Hospitals">
            <input className={input} type="number" value={platform.maxHospitals} onChange={e=>setPlatform(p=>({...p,maxHospitals:e.target.value}))} />
          </Field>
          <Field label="Default Plan">
            <select className={input} value={platform.defaultPlan} onChange={e=>setPlatform(p=>({...p,defaultPlan:e.target.value}))}>
              <option>Basic</option>
              <option>Pro</option>
              <option>Enterprise</option>
            </select>
          </Field>
          <Field label="Maintenance Mode">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setPlatform(p=>({...p,maintenanceMode:!p.maintenanceMode}))}
                className={`relative w-10 h-6 rounded-full transition-colors ${platform.maintenanceMode?'bg-red-500':'bg-gray-300'}`}
              >
                <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${platform.maintenanceMode?'translate-x-4':''}`} />
              </button>
              <span className="text-xs text-textmuted">
                {platform.maintenanceMode ? 'Platform is in maintenance mode' : 'Platform is live'}
              </span>
            </div>
          </Field>
        </Section>
      )}

      {/* Notifications */}
      {activeTab === 'Notifications' && (
        <Section title="Notification Preferences" desc="Choose which alerts you want to receive">
          {[
            ['emailNewHospital','Email — New hospital registration','Get notified when a hospital submits for registration'],
            ['emailApproval','Email — Approval decisions','Confirmation emails for approvals and rejections'],
            ['emailSubscription','Email — Subscription events','Renewals, upgrades, overdue payments'],
            ['smsAlerts','SMS — Critical alerts','SMS for high-priority platform events'],
            ['weeklyReport','Email — Weekly report','Summary of platform metrics every Monday'],
          ].map(([key, label, desc]) => (
            <div key={key} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
              <div>
                <div className="text-sm font-semibold text-navy">{label}</div>
                <div className="text-xs text-textmuted mt-0.5">{desc}</div>
              </div>
              <button
                onClick={() => setNotifs(n=>({...n,[key]:!n[key]}))}
                className={`relative w-10 h-6 rounded-full transition-colors flex-shrink-0 ml-4 ${notifs[key]?'bg-teal':'bg-gray-300'}`}
              >
                <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${notifs[key]?'translate-x-4':''}`} />
              </button>
            </div>
          ))}
        </Section>
      )}

      {/* Security */}
      {activeTab === 'Security' && (
        <>
          <Section title="Change Password" desc="Update your super admin password">
            <Field label="Current Password"><input className={input} type="password" placeholder="••••••••" /></Field>
            <Field label="New Password"><input className={input} type="password" placeholder="Min. 8 characters" /></Field>
            <Field label="Confirm Password"><input className={input} type="password" placeholder="Repeat new password" /></Field>
          </Section>

          <Section title="Two-Factor Authentication" desc="Add an extra layer of security">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-navy">Enable 2FA</div>
                <div className="text-xs text-textmuted mt-0.5">Use an authenticator app for login verification</div>
              </div>
              <button onClick={() => setTwoFA(v=>!v)} className={`relative w-10 h-6 rounded-full transition-colors ${twoFA?'bg-teal':'bg-gray-300'}`}>
                <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${twoFA?'translate-x-4':''}`} />
              </button>
            </div>
          </Section>

          <Section title="Active Sessions" desc="Devices currently logged into your account">
            {[
              { device:'Chrome on Windows 11', location:'Yaoundé, Cameroon', time:'Now', current:true },
              { device:'Firefox on Ubuntu', location:'Douala, Cameroon', time:'2 days ago', current:false },
            ].map(s => (
              <div key={s.device} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-offwhite flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#7a9ea5" strokeWidth="2" className="w-4 h-4">
                      <rect x="2" y="3" width="20" height="14" rx="2"/>
                      <path d="M8 21h8m-4-4v4"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-navy">{s.device}</div>
                    <div className="text-xs text-textmuted">{s.location} · {s.time}</div>
                  </div>
                </div>
                {s.current
                  ? <span className="text-xs font-semibold text-teal bg-teal-pale px-2.5 py-1 rounded-full">Current</span>
                  : <button className="text-xs text-red-500 hover:text-red-700 font-semibold transition-colors">Revoke</button>}
              </div>
            ))}
          </Section>
        </>
      )}

      {/* Billing */}
      {activeTab === 'Billing' && (
        <Section title="Platform Billing Overview" desc="OmniHealth's own infrastructure costs and payment methods">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {[
              { label:'Monthly Infrastructure Cost', value:'850,000 XAF', color:'#ef4444' },
              { label:'Total Revenue (Jun)', value:'2,475,000 XAF', color:'#16a34a' },
              { label:'Net Profit (Jun)', value:'1,625,000 XAF', color:'#0a9396' },
            ].map(c => (
              <div key={c.label} className="bg-offwhite rounded-xl p-4">
                <div className="font-display text-xl font-bold mb-1" style={{color:c.color}}>{c.value}</div>
                <div className="text-xs text-textmuted">{c.label}</div>
              </div>
            ))}
          </div>
          <div className="text-xs text-textmuted bg-teal-pale px-4 py-3 rounded-xl border border-teal-light/30">
            💡 Connect your Mobile Money or bank account details to enable automated payout reconciliation.
          </div>
        </Section>
      )}

      {/* Save button */}
      <div className="flex justify-end mt-2">
        <button onClick={handleSave} className="bg-teal text-white px-8 py-3 rounded-xl text-sm font-semibold hover:bg-teal-dark transition-colors shadow-card">
          Save Changes
        </button>
      </div>
    </DashboardLayout>
  );
}