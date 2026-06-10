import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

/* ─────────────────────────────────────────────
   STEP DEFINITIONS
───────────────────────────────────────────── */
const STEPS = [
  { id: 1, label: 'Hospital Info',   icon: '🏥' },
  { id: 2, label: 'Contact Details', icon: '📍' },
  { id: 3, label: 'Admin Account',   icon: '👤' },
  { id: 4, label: 'Documents',       icon: '📄' },
  { id: 5, label: 'Review',          icon: '✅' },
];

const SPECIALIZATIONS = [
  'General Hospital',
  'Specialist Clinic',
  'Paediatric Hospital',
  'Maternity & Women\'s Health',
  'Eye Centre / Ophthalmology',
  'Dental Clinic',
  'Orthopaedic Centre',
  'Cardiology Centre',
  'Cancer / Oncology Centre',
  'Mental Health Centre',
  'Physiotherapy & Rehabilitation',
  'Diagnostic / Laboratory Centre',
  'Emergency & Trauma Centre',
  'Other',
];

const REGIONS = [
  'Adamawa', 'Centre', 'East', 'Far North',
  'Littoral', 'North', 'North West', 'South',
  'South West', 'West',
];

const PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: 'XAF 25,000 / mo',
    features: ['Up to 10 doctors', 'Appointment booking', 'SMS notifications', 'Basic reports'],
    accent: '#7b1fa2',
    bg: '#f3e5f5',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 'XAF 65,000 / mo',
    features: ['Up to 50 doctors', 'All Basic features', 'Advanced analytics', 'Priority support', 'Custom subdomain'],
    accent: '#0a9396',
    bg: '#e9f5f5',
    recommended: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'XAF 150,000 / mo',
    features: ['Unlimited doctors', 'All Pro features', 'Dedicated account manager', 'API access', 'SLA guarantee'],
    accent: '#ee9b00',
    bg: '#fff8e1',
  },
];

/* ─────────────────────────────────────────────
   SMALL REUSABLE COMPONENTS
───────────────────────────────────────────── */
function Field({ label, required, error, hint, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5">
        {label} {required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-[0.68rem] text-textmuted">{hint}</p>}
      {error && <p className="mt-1.5 text-[0.68rem] text-red-500 flex items-center gap-1">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 flex-shrink-0">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        {error}
      </p>}
    </div>
  );
}

const inputCls = (err) =>
  `w-full px-4 py-3 rounded-xl border text-sm text-navy placeholder-textmuted
   focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200
   bg-gray-50 hover:bg-white
   ${err
     ? 'border-red-300 focus:ring-red-200'
     : 'border-gray-200 focus:ring-teal/30 focus:border-teal'}`;

const selectCls = (err) => inputCls(err) + ' cursor-pointer';

/* ─────────────────────────────────────────────
   STEP INDICATOR
───────────────────────────────────────────── */
function StepIndicator({ current }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-8 overflow-x-auto pb-1">
      {STEPS.map((step, i) => {
        const done    = current > step.id;
        const active  = current === step.id;
        return (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 border-2 ${
                  done
                    ? 'bg-teal border-teal text-white'
                    : active
                    ? 'bg-white border-teal text-teal shadow-md scale-110'
                    : 'bg-white border-gray-200 text-textmuted'
                }`}
              >
                {done
                  ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4"><polyline points="20 6 9 17 4 12"/></svg>
                  : <span className="text-xs">{step.icon}</span>
                }
              </div>
              <span className={`text-[0.6rem] font-semibold uppercase tracking-wide whitespace-nowrap ${active ? 'text-teal' : done ? 'text-teal' : 'text-textmuted'}`}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-0.5 w-10 sm:w-16 mx-1 mb-5 rounded-full transition-all duration-300 ${done ? 'bg-teal' : 'bg-gray-200'}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────────
   STEP 1 — Hospital Information
───────────────────────────────────────────── */
function Step1({ data, onChange, errors }) {
  return (
    <div className="space-y-5">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-navy">Hospital Information</h2>
        <p className="text-sm text-textmuted mt-1">Basic details about your hospital or clinic.</p>
      </div>

      <Field label="Official Hospital Name" required error={errors.name}>
        <input
          type="text"
          name="name"
          value={data.name}
          onChange={onChange}
          placeholder="e.g. Central General Hospital"
          className={inputCls(errors.name)}
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Type / Specialization" required error={errors.type}>
          <select name="type" value={data.type} onChange={onChange} className={selectCls(errors.type)}>
            <option value="">Select type…</option>
            {SPECIALIZATIONS.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>

        <Field label="Year Founded" error={errors.founded}>
          <input
            type="number"
            name="founded"
            value={data.founded}
            onChange={onChange}
            placeholder="e.g. 2005"
            min="1900"
            max={new Date().getFullYear()}
            className={inputCls(errors.founded)}
          />
        </Field>
      </div>

      <Field
        label="Hospital Description"
        hint="Briefly describe your hospital's mission and key services (min. 50 characters)."
        error={errors.description}
      >
        <textarea
          name="description"
          value={data.description}
          onChange={onChange}
          rows={4}
          placeholder="Describe your hospital's specialities, services, and mission…"
          className={inputCls(errors.description) + ' resize-none'}
        />
        <div className="mt-1 text-right text-[0.65rem] text-textmuted">{data.description.length} / 500</div>
      </Field>

      <Field label="Subscription Plan" required error={errors.plan}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-1">
          {PLANS.map((plan) => (
            <button
              key={plan.id}
              type="button"
              onClick={() => onChange({ target: { name: 'plan', value: plan.id } })}
              className={`relative text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                data.plan === plan.id
                  ? 'border-teal shadow-md bg-teal-pale'
                  : 'border-gray-200 hover:border-teal-light bg-white'
              }`}
            >
              {plan.recommended && (
                <span className="absolute -top-2.5 left-3 text-[0.6rem] font-bold uppercase tracking-wider bg-teal text-white px-2 py-0.5 rounded-full">
                  Recommended
                </span>
              )}
              <div className="font-display font-bold text-navy text-base mb-0.5">{plan.name}</div>
              <div className="text-xs font-semibold mb-3" style={{ color: plan.accent }}>{plan.price}</div>
              <ul className="space-y-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-1.5 text-[0.68rem] text-textsec">
                    <svg viewBox="0 0 24 24" fill="none" stroke={plan.accent} strokeWidth="2.5" className="w-3 h-3 flex-shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12"/></svg>
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>
        {errors.plan && <p className="mt-1.5 text-[0.68rem] text-red-500">{errors.plan}</p>}
      </Field>
    </div>
  );
}

/* ─────────────────────────────────────────────
   STEP 2 — Contact & Location
───────────────────────────────────────────── */
function Step2({ data, onChange, errors }) {
  return (
    <div className="space-y-5">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-navy">Contact & Location</h2>
        <p className="text-sm text-textmuted mt-1">Where is your hospital located and how can patients reach you?</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Region" required error={errors.region}>
          <select name="region" value={data.region} onChange={onChange} className={selectCls(errors.region)}>
            <option value="">Select region…</option>
            {REGIONS.map((r) => <option key={r}>{r}</option>)}
          </select>
        </Field>

        <Field label="City / Town" required error={errors.city}>
          <input
            type="text"
            name="city"
            value={data.city}
            onChange={onChange}
            placeholder="e.g. Yaoundé"
            className={inputCls(errors.city)}
          />
        </Field>
      </div>

      <Field label="Street Address" required error={errors.address}>
        <input
          type="text"
          name="address"
          value={data.address}
          onChange={onChange}
          placeholder="e.g. Avenue Kennedy, Bastos"
          className={inputCls(errors.address)}
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Phone Number" required error={errors.phone}
          hint="Include country code, e.g. +237 6XX XXX XXX">
          <input
            type="tel"
            name="phone"
            value={data.phone}
            onChange={onChange}
            placeholder="+237 6XX XXX XXX"
            className={inputCls(errors.phone)}
          />
        </Field>

        <Field label="WhatsApp Number" error={errors.whatsapp}
          hint="Optional — for patient communication">
          <input
            type="tel"
            name="whatsapp"
            value={data.whatsapp}
            onChange={onChange}
            placeholder="+237 6XX XXX XXX"
            className={inputCls(errors.whatsapp)}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Official Email" required error={errors.email}>
          <input
            type="email"
            name="email"
            value={data.email}
            onChange={onChange}
            placeholder="info@yourhospital.cm"
            className={inputCls(errors.email)}
          />
        </Field>

        <Field label="Website" error={errors.website} hint="Optional">
          <input
            type="url"
            name="website"
            value={data.website}
            onChange={onChange}
            placeholder="https://yourhospital.cm"
            className={inputCls(errors.website)}
          />
        </Field>
      </div>

      <Field label="Preferred Subdomain" required error={errors.subdomain}
        hint="This will be your hospital's URL on OmniHealth, e.g. central-general.omnihealth.cm">
        <div className="flex rounded-xl overflow-hidden border border-gray-200 focus-within:ring-2 focus-within:ring-teal/30 focus-within:border-teal transition-all bg-gray-50 hover:bg-white">
          <input
            type="text"
            name="subdomain"
            value={data.subdomain}
            onChange={(e) => {
              const val = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '').replace(/--+/g, '-');
              onChange({ target: { name: 'subdomain', value: val } });
            }}
            placeholder="central-general"
            className="flex-1 px-4 py-3 text-sm text-navy placeholder-textmuted bg-transparent focus:outline-none"
          />
          <span className="px-3 py-3 bg-gray-100 text-xs text-textmuted font-medium border-l border-gray-200 whitespace-nowrap flex items-center">
            .omnihealth.cm
          </span>
        </div>
      </Field>
    </div>
  );
}

/* ─────────────────────────────────────────────
   STEP 3 — Admin Account
───────────────────────────────────────────── */
function Step3({ data, onChange, errors }) {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="space-y-5">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-navy">Admin Account</h2>
        <p className="text-sm text-textmuted mt-1">This will be the primary administrator account for your hospital portal.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="First Name" required error={errors.firstName}>
          <input
            type="text"
            name="firstName"
            value={data.firstName}
            onChange={onChange}
            placeholder="Jean"
            className={inputCls(errors.firstName)}
          />
        </Field>

        <Field label="Last Name" required error={errors.lastName}>
          <input
            type="text"
            name="lastName"
            value={data.lastName}
            onChange={onChange}
            placeholder="Kamga"
            className={inputCls(errors.lastName)}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Admin Email" required error={errors.adminEmail}
          hint="Used to log in to the hospital admin portal">
          <input
            type="email"
            name="adminEmail"
            value={data.adminEmail}
            onChange={onChange}
            placeholder="admin@yourhospital.cm"
            className={inputCls(errors.adminEmail)}
          />
        </Field>

        <Field label="Admin Phone" required error={errors.adminPhone}>
          <input
            type="tel"
            name="adminPhone"
            value={data.adminPhone}
            onChange={onChange}
            placeholder="+237 6XX XXX XXX"
            className={inputCls(errors.adminPhone)}
          />
        </Field>
      </div>

      <Field label="Job Title / Role" error={errors.jobTitle}>
        <input
          type="text"
          name="jobTitle"
          value={data.jobTitle}
          onChange={onChange}
          placeholder="e.g. Hospital Director, CEO, Medical Superintendent"
          className={inputCls(errors.jobTitle)}
        />
      </Field>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Password" required error={errors.password}
          hint="Min. 8 characters, include a number and special character">
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              name="password"
              value={data.password}
              onChange={onChange}
              placeholder="Create a strong password"
              className={inputCls(errors.password) + ' pr-11'}
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-textmuted hover:text-navy transition-colors"
            >
              {showPass
                ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              }
            </button>
          </div>
          {/* Strength bar */}
          {data.password && (
            <div className="mt-2">
              <div className="h-1 bg-gray-100 rounded-full overflow-hidden flex gap-0.5">
                {[1,2,3,4].map((i) => {
                  const strength = [
                    data.password.length >= 8,
                    /[A-Z]/.test(data.password),
                    /[0-9]/.test(data.password),
                    /[^A-Za-z0-9]/.test(data.password),
                  ].filter(Boolean).length;
                  const colors = ['','bg-red-400','bg-amber-400','bg-yellow-400','bg-green-500'];
                  return <div key={i} className={`flex-1 h-full rounded-full ${i <= strength ? colors[strength] : 'bg-gray-200'}`}/>;
                })}
              </div>
              <p className="text-[0.65rem] text-textmuted mt-1">
                {(() => {
                  const s = [data.password.length>=8,/[A-Z]/.test(data.password),/[0-9]/.test(data.password),/[^A-Za-z0-9]/.test(data.password)].filter(Boolean).length;
                  return ['','Weak','Fair','Good','Strong'][s];
                })()}
              </p>
            </div>
          )}
        </Field>

        <Field label="Confirm Password" required error={errors.confirmPassword}>
          <div className="relative">
            <input
              type={showConfirm ? 'text' : 'password'}
              name="confirmPassword"
              value={data.confirmPassword}
              onChange={onChange}
              placeholder="Repeat your password"
              className={inputCls(errors.confirmPassword) + ' pr-11'}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-textmuted hover:text-navy transition-colors"
            >
              {showConfirm
                ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              }
            </button>
          </div>
        </Field>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   STEP 4 — Documents
───────────────────────────────────────────── */
function FileUploadBox({ name, label, hint, accept, value, onChange, error }) {
  const inputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) onChange({ target: { name, value: file } });
  };

  return (
    <Field label={label} required error={error} hint={hint}>
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current.click()}
        className={`relative border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all duration-200 ${
          value
            ? 'border-teal bg-teal-pale'
            : error
            ? 'border-red-300 bg-red-50 hover:border-red-400'
            : 'border-gray-200 bg-gray-50 hover:border-teal hover:bg-teal-pale/50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          name={name}
          accept={accept}
          onChange={(e) => onChange({ target: { name, value: e.target.files[0] } })}
          className="hidden"
        />
        {value ? (
          <div className="flex items-center justify-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-5 h-5">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
            </div>
            <div className="text-left">
              <div className="text-xs font-semibold text-teal-dark">{value.name}</div>
              <div className="text-[0.65rem] text-textmuted">{(value.size / 1024).toFixed(1)} KB</div>
            </div>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); onChange({ target: { name, value: null } }); }}
              className="ml-2 text-textmuted hover:text-red-500 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        ) : (
          <>
            <svg viewBox="0 0 24 24" fill="none" stroke="#7a9ea5" strokeWidth="1.5" className="w-8 h-8 mx-auto mb-2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            <p className="text-xs font-medium text-navy">Drop file here or <span className="text-teal underline">browse</span></p>
            <p className="text-[0.65rem] text-textmuted mt-1">{accept.replace(/\./g, '').toUpperCase().replace(/,/g, ', ')} · Max 5 MB</p>
          </>
        )}
      </div>
    </Field>
  );
}

function Step4({ data, onChange, errors }) {
  return (
    <div className="space-y-5">
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-navy">Required Documents</h2>
        <p className="text-sm text-textmuted mt-1">Upload official documents for verification. All documents are reviewed by the OmniHealth super admin.</p>
      </div>

      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl flex gap-3">
        <svg viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" className="w-5 h-5 flex-shrink-0 mt-0.5">
          <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
          <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
        <p className="text-xs text-amber-800 leading-relaxed">
          Ensure all documents are clear, current, and officially stamped. Blurry or expired documents will result in rejection and will require re-submission.
        </p>
      </div>

      <FileUploadBox
        name="minsanteDoc"
        label="MINSANTE Authorisation Certificate"
        hint="Official authorisation from Cameroon's Ministry of Public Health"
        accept=".pdf,.jpg,.jpeg,.png"
        value={data.minsanteDoc}
        onChange={onChange}
        error={errors.minsanteDoc}
      />

      <FileUploadBox
        name="businessReg"
        label="Business Registration Certificate"
        hint="Certificate of incorporation or business licence"
        accept=".pdf,.jpg,.jpeg,.png"
        value={data.businessReg}
        onChange={onChange}
        error={errors.businessReg}
      />

      <FileUploadBox
        name="taxClearance"
        label="Tax Clearance Certificate"
        hint="Recent tax compliance certificate (within the last 12 months)"
        accept=".pdf,.jpg,.jpeg,.png"
        value={data.taxClearance}
        onChange={onChange}
        error={errors.taxClearance}
      />

      <FileUploadBox
        name="hospitalLogo"
        label="Hospital Logo"
        hint="PNG or JPEG, minimum 200×200 px — optional but recommended"
        accept=".png,.jpg,.jpeg"
        value={data.hospitalLogo}
        onChange={onChange}
        error={errors.hospitalLogo}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   STEP 5 — Review & Submit
───────────────────────────────────────────── */
function ReviewRow({ label, value }) {
  return (
    <div className="flex justify-between py-2.5 border-b border-gray-100 last:border-0 gap-4">
      <span className="text-xs text-textmuted font-medium flex-shrink-0">{label}</span>
      <span className="text-xs text-navy font-semibold text-right">{value || <span className="text-gray-300 italic">Not provided</span>}</span>
    </div>
  );
}

function ReviewSection({ title, children }) {
  return (
    <div className="bg-gray-50 rounded-xl p-5 mb-4">
      <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-3 pb-2 border-b border-gray-200">{title}</h4>
      {children}
    </div>
  );
}

function Step5({ formData, onAgree, agreed, errors }) {
  const { info, contact, admin, docs } = formData;
  const plan = PLANS.find((p) => p.id === info.plan);

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-navy">Review & Submit</h2>
        <p className="text-sm text-textmuted mt-1">Please review all your information before submitting. You can go back to edit any section.</p>
      </div>

      <ReviewSection title="Hospital Information">
        <ReviewRow label="Hospital Name"    value={info.name} />
        <ReviewRow label="Type"             value={info.type} />
        <ReviewRow label="Year Founded"     value={info.founded} />
        <ReviewRow label="Subscription"     value={plan ? `${plan.name} — ${plan.price}` : '—'} />
        <ReviewRow label="Description"      value={info.description ? info.description.substring(0,80) + (info.description.length > 80 ? '…' : '') : ''} />
      </ReviewSection>

      <ReviewSection title="Contact & Location">
        <ReviewRow label="Region"           value={contact.region} />
        <ReviewRow label="City"             value={contact.city} />
        <ReviewRow label="Address"          value={contact.address} />
        <ReviewRow label="Phone"            value={contact.phone} />
        <ReviewRow label="Email"            value={contact.email} />
        <ReviewRow label="Subdomain"        value={contact.subdomain ? `${contact.subdomain}.omnihealth.cm` : ''} />
      </ReviewSection>

      <ReviewSection title="Admin Account">
        <ReviewRow label="Full Name"        value={`${admin.firstName} ${admin.lastName}`} />
        <ReviewRow label="Email"            value={admin.adminEmail} />
        <ReviewRow label="Phone"            value={admin.adminPhone} />
        <ReviewRow label="Job Title"        value={admin.jobTitle} />
      </ReviewSection>

      <ReviewSection title="Documents">
        <ReviewRow label="MINSANTE Cert"    value={docs.minsanteDoc?.name ?? null} />
        <ReviewRow label="Business Reg."   value={docs.businessReg?.name ?? null} />
        <ReviewRow label="Tax Clearance"   value={docs.taxClearance?.name ?? null} />
        <ReviewRow label="Hospital Logo"   value={docs.hospitalLogo?.name ?? null} />
      </ReviewSection>

      {/* Terms checkbox */}
      <div className={`p-4 rounded-xl border ${errors.agreed ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'}`}>
        <label className="flex items-start gap-3 cursor-pointer">
          <div className="relative flex-shrink-0 mt-0.5">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => onAgree(e.target.checked)}
              className="sr-only"
            />
            <div
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                agreed ? 'bg-teal border-teal' : 'border-gray-300 bg-white'
              }`}
            >
              {agreed && (
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" className="w-3 h-3">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              )}
            </div>
          </div>
          <p className="text-xs text-navy leading-relaxed">
            I confirm that all information and documents provided are accurate and authentic. I agree to OmniHealth's{' '}
            <a href="/" className="text-teal underline hover:text-teal-dark">Terms of Service</a>{' '}
            and{' '}
            <a href="/" className="text-teal underline hover:text-teal-dark">Privacy Policy</a>.
            I understand that submitting false information may result in permanent account suspension.
          </p>
        </label>
        {errors.agreed && (
          <p className="mt-2 text-[0.68rem] text-red-500 ml-8">You must agree to the terms before submitting.</p>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SUCCESS SCREEN
───────────────────────────────────────────── */
function SuccessScreen() {
  return (
    <div className="text-center py-8">
      <div className="w-20 h-20 rounded-full bg-teal-pale flex items-center justify-center mx-auto mb-6">
        <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="1.5" className="w-10 h-10">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      </div>
      <h2 className="font-display text-2xl font-bold text-navy mb-3">Application Submitted!</h2>
      <p className="text-sm text-textmuted max-w-md mx-auto leading-relaxed mb-8">
        Thank you for registering with OmniHealth. Your application is now under review by our super admin team. You will receive an email confirmation within <strong>2–3 business days</strong>.
      </p>
      <div className="bg-teal-pale border border-teal-light/40 rounded-xl p-5 max-w-sm mx-auto mb-8 text-left">
        <h4 className="text-xs font-bold text-teal-dark uppercase tracking-wider mb-3">What happens next?</h4>
        {[
          'Our team reviews your submitted documents',
          'You receive an approval or feedback email',
          'On approval, your portal goes live instantly',
          'Your admin account credentials are sent to your email',
        ].map((step, i) => (
          <div key={i} className="flex items-start gap-3 mb-2 last:mb-0">
            <span className="w-5 h-5 rounded-full bg-teal text-white text-[0.6rem] font-bold flex items-center justify-center flex-shrink-0">{i+1}</span>
            <p className="text-xs text-textsec leading-relaxed">{step}</p>
          </div>
        ))}
      </div>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-teal text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-teal-dark transition-all duration-200 no-underline"
      >
        ← Back to OmniHealth
      </Link>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN PAGE COMPONENT
───────────────────────────────────────────── */
const EMPTY = {
  info:    { name: '', type: '', founded: '', description: '', plan: 'pro' },
  contact: { region: '', city: '', address: '', phone: '', whatsapp: '', email: '', website: '', subdomain: '' },
  admin:   { firstName: '', lastName: '', adminEmail: '', adminPhone: '', jobTitle: '', password: '', confirmPassword: '' },
  docs:    { minsanteDoc: null, businessReg: null, taxClearance: null, hospitalLogo: null },
};

export default function CreateHospital() {
  const navigate = useNavigate();
  const [step, setStep]       = useState(1);
  const [formData, setFormData] = useState(EMPTY);
  const [errors, setErrors]   = useState({});
  const [agreed, setAgreed]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  /* ── onChange handlers ── */
  const handleChange = (section) => (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [section]: { ...prev[section], [name]: value } }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  /* ── Validation per step ── */
  const validate = () => {
    const errs = {};
    if (step === 1) {
      if (!formData.info.name.trim())        errs.name = 'Hospital name is required.';
      if (!formData.info.type)               errs.type = 'Please select a specialization.';
      if (!formData.info.plan)               errs.plan = 'Please select a subscription plan.';
      if (formData.info.description && formData.info.description.length < 50)
                                              errs.description = 'Description must be at least 50 characters.';
    }
    if (step === 2) {
      if (!formData.contact.region)          errs.region   = 'Please select a region.';
      if (!formData.contact.city.trim())     errs.city     = 'City is required.';
      if (!formData.contact.address.trim())  errs.address  = 'Street address is required.';
      if (!formData.contact.phone.trim())    errs.phone    = 'Phone number is required.';
      if (!formData.contact.email.trim())    errs.email    = 'Email is required.';
      else if (!/\S+@\S+\.\S+/.test(formData.contact.email)) errs.email = 'Enter a valid email.';
      if (!formData.contact.subdomain.trim()) errs.subdomain = 'Subdomain is required.';
      else if (formData.contact.subdomain.length < 3) errs.subdomain = 'Subdomain must be at least 3 characters.';
    }
    if (step === 3) {
      if (!formData.admin.firstName.trim())  errs.firstName = 'First name is required.';
      if (!formData.admin.lastName.trim())   errs.lastName  = 'Last name is required.';
      if (!formData.admin.adminEmail.trim()) errs.adminEmail = 'Email is required.';
      else if (!/\S+@\S+\.\S+/.test(formData.admin.adminEmail)) errs.adminEmail = 'Enter a valid email.';
      if (!formData.admin.adminPhone.trim()) errs.adminPhone = 'Phone is required.';
      if (!formData.admin.password)          errs.password  = 'Password is required.';
      else if (formData.admin.password.length < 8) errs.password = 'Minimum 8 characters.';
      if (formData.admin.password !== formData.admin.confirmPassword)
                                              errs.confirmPassword = 'Passwords do not match.';
    }
    if (step === 4) {
      if (!formData.docs.minsanteDoc)        errs.minsanteDoc = 'MINSANTE certificate is required.';
      if (!formData.docs.businessReg)        errs.businessReg = 'Business registration is required.';
      if (!formData.docs.taxClearance)       errs.taxClearance = 'Tax clearance is required.';
    }
    if (step === 5) {
      if (!agreed) errs.agreed = 'You must agree to the terms.';
    }
    return errs;
  };

  const handleNext = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => s - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    try {
      /* ── Replace with your real API call ──────────────────────────
         import api from '../api/api';
         const payload = new FormData();
         payload.append('name', formData.info.name);
         payload.append('type', formData.info.type);
         // ... append all fields ...
         payload.append('minsanteDoc', formData.docs.minsanteDoc);
         await api.post('/hospitals/register', payload, {
           headers: { 'Content-Type': 'multipart/form-data' }
         });
      ──────────────────────────────────────────────────────────── */
      await new Promise((r) => setTimeout(r, 1800)); // demo delay
      setSubmitted(true);
    } catch (err) {
      setErrors({ submit: err?.response?.data?.message || 'Submission failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-offwhite font-body flex flex-col">
        <div className="bg-white border-b border-gray-100 px-4 sm:px-6 h-16 flex items-center">
          <Link to="/" className="flex items-center gap-2.5 no-underline">
            <Logo size={32} />
            <span className="font-display text-lg font-bold text-teal-dark">Omni<span className="text-accent">Health</span></span>
          </Link>
        </div>
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl shadow-card-lg p-8 sm:p-12 w-full max-w-xl">
            <SuccessScreen />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-offwhite font-body">
      {/* Top nav */}
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6 h-16 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <Logo size={32} />
          <span className="font-display text-lg font-bold text-teal-dark">Omni<span className="text-accent">Health</span></span>
        </Link>
        <div className="flex items-center gap-2 text-xs text-textmuted">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 text-green-500">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          Secure registration
        </div>
      </div>

      {/* Page header */}
      <div className="text-center pt-10 pb-4 px-4">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-teal bg-teal-pale px-4 py-1.5 rounded-full mb-3">
          Hospital Registration
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy tracking-tight">
          Register Your Hospital on OmniHealth
        </h1>
        <p className="text-sm text-textmuted mt-2 max-w-md mx-auto">
          Complete all 5 steps to submit your application. Our team reviews registrations within 2–3 business days.
        </p>
      </div>

      {/* Main card */}
      <div className="max-w-2xl mx-auto px-4 pb-16 pt-4">
        <div className="bg-white rounded-3xl shadow-card-lg p-6 sm:p-10">
          <StepIndicator current={step} />

          {/* Submit-level error */}
          {errors.submit && (
            <div className="mb-5 flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 flex-shrink-0">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {errors.submit}
            </div>
          )}

          {/* Step content */}
          {step === 1 && <Step1 data={formData.info}    onChange={handleChange('info')}    errors={errors} />}
          {step === 2 && <Step2 data={formData.contact} onChange={handleChange('contact')} errors={errors} />}
          {step === 3 && <Step3 data={formData.admin}   onChange={handleChange('admin')}   errors={errors} />}
          {step === 4 && <Step4 data={formData.docs}    onChange={handleChange('docs')}    errors={errors} />}
          {step === 5 && <Step5 formData={formData} onAgree={setAgreed} agreed={agreed} errors={errors} />}

          {/* Navigation buttons */}
          <div className={`flex gap-3 mt-8 pt-6 border-t border-gray-100 ${step === 1 ? 'justify-end' : 'justify-between'}`}>
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-navy hover:bg-gray-50 transition-all duration-200"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
                </svg>
                Back
              </button>
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-teal text-white text-sm font-semibold hover:bg-teal-dark transition-all duration-200 shadow-sm hover:shadow-md"
              >
                Continue
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center gap-2 px-8 py-3 rounded-xl bg-teal text-white text-sm font-semibold hover:bg-teal-dark transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    Submitting…
                  </>
                ) : (
                  <>
                    Submit Application
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Step counter */}
          <p className="text-center text-[0.68rem] text-textmuted mt-4">
            Step {step} of {STEPS.length} — {STEPS[step-1].label}
          </p>
        </div>
      </div>
    </div>
  );
}
