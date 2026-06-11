import React, { useEffect, useMemo, useRef, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const PLAN_BADGE_CLASSES = {
  Basic: 'bg-gray-100 text-gray-600 border-gray-200',
  Pro: 'bg-teal-pale text-teal border-teal-light/40',
  Enterprise: 'bg-accent-light text-amber-700 border-accent/30',
};

const STATUS_BADGE_CLASSES = {
  active: 'bg-green-50 text-green-700 border-green-200',
  trial: 'bg-blue-50 text-blue-700 border-blue-200',
  overdue: 'bg-amber-50 text-amber-700 border-amber-200',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
};

const INITIAL_PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: '25,000 XAF/mo',
    numericPrice: 25000,
    hospitals: 8,
    status: 'live',
    billingCycle: 'Monthly',
    trialDays: 7,
    setupFee: '0 XAF',
    description: 'Best for small clinics and early-stage hospitals starting digital operations.',
    features: [
      'Up to 10 doctors',
      'Appointment booking',
      'Basic patient records',
      'SMS reminders',
      'Standard support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '65,000 XAF/mo',
    numericPrice: 65000,
    hospitals: 4,
    status: 'most_used',
    billingCycle: 'Monthly',
    trialDays: 14,
    setupFee: '0 XAF',
    description: 'For growing hospitals that need stronger operations, reporting, and coordination.',
    features: [
      'Up to 50 doctors',
      'Advanced scheduling',
      'Invoices and reports',
      'Analytics dashboard',
      'Priority support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '150,000 XAF/mo',
    numericPrice: 150000,
    hospitals: 2,
    status: 'premium',
    billingCycle: 'Monthly / Annual',
    trialDays: 30,
    setupFee: 'Custom',
    description: 'For large hospital groups needing unlimited scale, premium support, and custom workflows.',
    features: [
      'Unlimited doctors',
      'Advanced analytics',
      'Custom onboarding',
      'Dedicated account manager',
      'API and SLA support',
    ],
  },
];

const INITIAL_SUBSCRIPTIONS = [
  {
    id: 1,
    hospital: 'Central General Hospital',
    region: 'Centre',
    plan: 'Pro',
    amount: '65,000 XAF',
    amountValue: 65000,
    status: 'active',
    billingCycle: 'Monthly',
    startDate: 'Jan 12, 2025',
    endDate: 'Jul 12, 2026',
    nextBilling: 'Jul 12, 2026',
    paymentMethod: 'Mobile Money',
    adminName: 'Dr. Alain Mvondo',
    adminEmail: 'admin@centralgeneral.cm',
    notes: 'Healthy account with stable monthly renewals.',
  },
  {
    id: 2,
    hospital: 'Douala Specialist Clinic',
    region: 'Littoral',
    plan: 'Enterprise',
    amount: '150,000 XAF',
    amountValue: 150000,
    status: 'active',
    billingCycle: 'Annual',
    startDate: 'Feb 3, 2025',
    endDate: 'Feb 3, 2027',
    nextBilling: 'Feb 3, 2027',
    paymentMethod: 'Bank Transfer',
    adminName: 'Mme. Clarisse Etame',
    adminEmail: 'ceo@doualaspecialist.cm',
    notes: 'Premium subscriber using high-touch support.',
  },
  {
    id: 3,
    hospital: 'Bamenda Children Hospital',
    region: 'North-West',
    plan: 'Basic',
    amount: '25,000 XAF',
    amountValue: 25000,
    status: 'active',
    billingCycle: 'Monthly',
    startDate: 'Mar 18, 2025',
    endDate: 'Jul 18, 2026',
    nextBilling: 'Jul 18, 2026',
    paymentMethod: 'Mobile Money',
    adminName: 'Dr. Grace Nfor',
    adminEmail: 'admin@bamendachildren.cm',
    notes: 'Stable subscription with regular monthly billing.',
  },
  {
    id: 4,
    hospital: 'Maroua Eye Centre',
    region: 'Far North',
    plan: 'Basic',
    amount: '25,000 XAF',
    amountValue: 25000,
    status: 'overdue',
    billingCycle: 'Monthly',
    startDate: 'May 1, 2025',
    endDate: 'Jun 1, 2026',
    nextBilling: 'Jun 1, 2026',
    paymentMethod: 'Card',
    adminName: 'Dr. Youssouf Adamou',
    adminEmail: 'ops@marouaeye.cm',
    notes: 'Payment follow-up required before account reactivation.',
  },
  {
    id: 5,
    hospital: 'Buea Medical Centre',
    region: 'South-West',
    plan: 'Basic',
    amount: '25,000 XAF',
    amountValue: 25000,
    status: 'trial',
    billingCycle: 'Monthly',
    startDate: 'Jun 2, 2026',
    endDate: 'Jun 16, 2026',
    nextBilling: 'Jun 16, 2026',
    paymentMethod: 'Pending',
    adminName: 'Judith Ewane',
    adminEmail: 'admin@bueamedical.cm',
    notes: 'In free trial period, awaiting first paid conversion.',
  },
  {
    id: 6,
    hospital: 'Kumba Referral Hospital',
    region: 'South-West',
    plan: 'Pro',
    amount: '65,000 XAF',
    amountValue: 65000,
    status: 'active',
    billingCycle: 'Monthly',
    startDate: 'Jun 8, 2025',
    endDate: 'Jul 8, 2026',
    nextBilling: 'Jul 8, 2026',
    paymentMethod: 'Mobile Money',
    adminName: 'Dr. Beatrice Foko',
    adminEmail: 'portal@kumbareferral.cm',
    notes: 'Good billing history with consistent plan usage.',
  },
  {
    id: 7,
    hospital: 'St. Mary Women’s Hospital',
    region: 'West',
    plan: 'Pro',
    amount: '65,000 XAF',
    amountValue: 65000,
    status: 'trial',
    billingCycle: 'Monthly',
    startDate: 'Jun 7, 2026',
    endDate: 'Jun 21, 2026',
    nextBilling: 'Jun 21, 2026',
    paymentMethod: 'Pending',
    adminName: 'Dr. Esther Kamto',
    adminEmail: 'director@stmarywomen.cm',
    notes: 'Trial account likely to convert to paying plan soon.',
  },
  {
    id: 8,
    hospital: 'North Star Cardio Centre',
    region: 'Littoral',
    plan: 'Enterprise',
    amount: '150,000 XAF',
    amountValue: 150000,
    status: 'cancelled',
    billingCycle: 'Annual',
    startDate: 'Jun 3, 2026',
    endDate: 'Jun 3, 2026',
    nextBilling: '—',
    paymentMethod: '—',
    adminName: 'Dr. Michel Talla',
    adminEmail: 'ops@northstarcardio.cm',
    notes: 'Subscription cancelled after registration review failure.',
  },
];

function formatXAF(value) {
  return `${value.toLocaleString()} XAF`;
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

function PlanEditorModal({
  open,
  mode,
  plan,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState({
    id: '',
    name: '',
    numericPrice: '',
    billingCycle: 'Monthly',
    trialDays: '',
    setupFee: '',
    description: '',
    status: 'live',
    featuresText: '',
  });

  useEffect(() => {
    if (!open) return;

    if (mode === 'create') {
      setForm({
        id: '',
        name: '',
        numericPrice: '',
        billingCycle: 'Monthly',
        trialDays: '',
        setupFee: '0 XAF',
        description: '',
        status: 'live',
        featuresText: '',
      });
      return;
    }

    if (plan) {
      setForm({
        id: plan.id,
        name: plan.name,
        numericPrice: plan.numericPrice,
        billingCycle: plan.billingCycle,
        trialDays: plan.trialDays,
        setupFee: plan.setupFee,
        description: plan.description,
        status: plan.status,
        featuresText: plan.features.join('\n'),
      });
    }
  }, [open, mode, plan]);

  if (!open) return null;

  const handleSave = () => {
    const name = String(form.name).trim();
    const numericPrice = Number(form.numericPrice);
    const trialDays = Number(form.trialDays);

    if (!name || !numericPrice || Number.isNaN(numericPrice)) {
      return;
    }

    const features = form.featuresText
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);

    onSave({
      id: mode === 'create' ? name.toLowerCase().replace(/\s+/g, '-') : form.id,
      name,
      numericPrice,
      price: `${formatXAF(numericPrice)}/mo`,
      billingCycle: form.billingCycle,
      trialDays: Number.isNaN(trialDays) ? 0 : trialDays,
      setupFee: form.setupFee,
      description: form.description,
      status: form.status,
      features,
    });
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/35 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-100 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal mb-2">
              {mode === 'create' ? 'Create Plan' : 'Edit Plan'}
            </p>
            <h2 className="font-display text-2xl font-bold text-navy">
              {mode === 'create' ? 'New Subscription Plan' : `${plan?.name} Plan`}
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
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Plan Name">
              <input
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="e.g. Pro"
              />
            </Field>

            <Field label="Monthly Price (XAF)">
              <input
                type="number"
                value={form.numericPrice}
                onChange={(e) => setForm((prev) => ({ ...prev, numericPrice: e.target.value }))}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="65000"
              />
            </Field>

            <Field label="Billing Cycle">
              <input
                value={form.billingCycle}
                onChange={(e) => setForm((prev) => ({ ...prev, billingCycle: e.target.value }))}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="Monthly"
              />
            </Field>

            <Field label="Trial Days">
              <input
                type="number"
                value={form.trialDays}
                onChange={(e) => setForm((prev) => ({ ...prev, trialDays: e.target.value }))}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="14"
              />
            </Field>

            <Field label="Setup Fee">
              <input
                value={form.setupFee}
                onChange={(e) => setForm((prev) => ({ ...prev, setupFee: e.target.value }))}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="0 XAF"
              />
            </Field>

            <Field label="Plan Status">
              <select
                value={form.status}
                onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              >
                <option value="live">Live</option>
                <option value="most_used">Most Used</option>
                <option value="premium">Premium</option>
              </select>
            </Field>
          </div>

          <Field label="Description">
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy resize-none focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              placeholder="Describe who this plan is for..."
            />
          </Field>

          <Field label="Features (one per line)">
            <textarea
              rows={6}
              value={form.featuresText}
              onChange={(e) => setForm((prev) => ({ ...prev, featuresText: e.target.value }))}
              className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy resize-none focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              placeholder={'Up to 50 doctors\nAnalytics dashboard\nPriority support'}
            />
          </Field>

          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={handleSave}
              className="bg-teal text-white py-3 rounded-2xl text-sm font-semibold hover:bg-teal-dark transition-colors shadow-sm"
            >
              {mode === 'create' ? 'Create Plan' : 'Save Changes'}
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

function SubscriptionDetailPanel({
  subscription,
  open,
  onClose,
  onUpdateStatus,
  onExtendTrial,
  onChangePlan,
}) {
  if (!open || !subscription) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/35 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-100 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal mb-2">
              Subscription Detail
            </p>
            <h2 className="font-display text-2xl font-bold text-navy">{subscription.hospital}</h2>
            <p className="text-sm text-textmuted mt-1">
              {subscription.region} · {subscription.adminName}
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
            <MiniStat label="Current Plan" value={subscription.plan} />
            <MiniStat label="Amount" value={subscription.amount} />
            <MiniStat label="Next Billing" value={subscription.nextBilling} />
            <MiniStat label="Payment Method" value={subscription.paymentMethod} />
          </div>

          <div className="flex flex-wrap gap-3">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${PLAN_BADGE_CLASSES[subscription.plan]}`}>
              {subscription.plan}
            </span>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize ${STATUS_BADGE_CLASSES[subscription.status]}`}>
              {subscription.status}
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Billing Overview</h3>
            </div>
            <div className="p-5 grid sm:grid-cols-2 gap-4">
              <Info label="Admin Email" value={subscription.adminEmail} />
              <Info label="Billing Cycle" value={subscription.billingCycle} />
              <Info label="Start Date" value={subscription.startDate} />
              <Info label="End Date" value={subscription.endDate} />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Internal Notes</h3>
            </div>
            <div className="p-5">
              <p className="text-sm text-textmuted leading-7">{subscription.notes}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              onClick={() => onUpdateStatus(subscription.id, 'active')}
              className="bg-teal text-white py-3 rounded-2xl text-sm font-semibold hover:bg-teal-dark transition-colors shadow-sm"
            >
              Mark Active
            </button>
            <button
              onClick={() => onUpdateStatus(subscription.id, 'overdue')}
              className="bg-amber-500 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-amber-600 transition-colors shadow-sm"
            >
              Mark Overdue
            </button>
            <button
              onClick={() => onExtendTrial(subscription.id)}
              className="border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              Extend Trial +7 Days
            </button>
            <button
              onClick={() => onChangePlan(subscription.id)}
              className="border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              Upgrade Plan
            </button>
            <button
              onClick={() => onUpdateStatus(subscription.id, 'cancelled')}
              className="sm:col-span-2 bg-rose-500 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-rose-600 transition-colors shadow-sm"
            >
              Cancel Subscription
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

function Info({ label, value }) {
  return (
    <div className="bg-offwhite rounded-xl p-4 border border-gray-100">
      <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1.5">
        {label}
      </div>
      <div className="text-sm font-semibold text-navy break-words">{value}</div>
    </div>
  );
}

function PlanCard({
  plan,
  subscriberCount,
  onEdit,
  onViewSubscribers,
}) {
  const badgeMap = {
    live: 'Live Plan',
    most_used: 'Most Used',
    premium: 'Premium',
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="font-display text-xl font-bold text-navy">{plan.name}</div>
          <p className="text-sm text-textmuted mt-1 leading-6">{plan.description}</p>
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${PLAN_BADGE_CLASSES[plan.name]}`}>
          {badgeMap[plan.status]}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-offwhite rounded-xl p-3 border border-gray-100">
          <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1">
            Price
          </div>
          <div className="font-display text-base font-bold text-navy">{plan.price}</div>
        </div>
        <div className="bg-offwhite rounded-xl p-3 border border-gray-100">
          <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1">
            Subscribers
          </div>
          <div className="font-display text-base font-bold text-navy">{subscriberCount}</div>
        </div>
        <div className="bg-offwhite rounded-xl p-3 border border-gray-100">
          <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1">
            Billing
          </div>
          <div className="text-sm font-semibold text-navy">{plan.billingCycle}</div>
        </div>
        <div className="bg-offwhite rounded-xl p-3 border border-gray-100">
          <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1">
            Trial
          </div>
          <div className="text-sm font-semibold text-navy">{plan.trialDays} days</div>
        </div>
      </div>

      <div className="mb-5">
        <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-2">
          Included Features
        </div>
        <div className="space-y-2">
          {plan.features.map((feature) => (
            <div key={feature} className="flex items-start gap-2 text-sm text-textmuted">
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onEdit}
          className="flex-1 bg-teal text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-teal-dark transition-colors"
        >
          Edit Plan
        </button>
        <button
          onClick={onViewSubscribers}
          className="flex-1 border border-gray-200 text-navy py-2.5 rounded-xl text-sm font-semibold hover:bg-offwhite transition-colors"
        >
          View Subscribers
        </button>
      </div>
    </div>
  );
}

export default function AdminSubscriptions() {
  const [plans, setPlans] = useState(INITIAL_PLANS);
  const [subscriptions, setSubscriptions] = useState(INITIAL_SUBSCRIPTIONS);

  const [search, setSearch] = useState('');
  const [filterPlan, setFilterPlan] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const [planModalOpen, setPlanModalOpen] = useState(false);
  const [planModalMode, setPlanModalMode] = useState('edit');
  const [selectedPlan, setSelectedPlan] = useState(null);

  const [selectedSubscription, setSelectedSubscription] = useState(null);

  const tableSectionRef = useRef(null);

  const filteredSubscriptions = useMemo(() => {
    return subscriptions.filter((item) => {
      const q = search.toLowerCase();
      const matchQ =
        item.hospital.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.adminName.toLowerCase().includes(q);

      const matchPlan = filterPlan === 'all' || item.plan === filterPlan;
      const matchStatus = filterStatus === 'all' || item.status === filterStatus;

      return matchQ && matchPlan && matchStatus;
    });
  }, [subscriptions, search, filterPlan, filterStatus]);

  const subscriberCountByPlan = useMemo(() => {
    return subscriptions.reduce((acc, item) => {
      acc[item.plan] = (acc[item.plan] || 0) + 1;
      return acc;
    }, {});
  }, [subscriptions]);

  const stats = useMemo(() => {
    const active = subscriptions.filter((s) => s.status === 'active').length;
    const trial = subscriptions.filter((s) => s.status === 'trial').length;
    const overdue = subscriptions.filter((s) => s.status === 'overdue').length;
    const cancelled = subscriptions.filter((s) => s.status === 'cancelled').length;
    const revenue = subscriptions
      .filter((s) => s.status !== 'cancelled')
      .reduce((sum, item) => sum + item.amountValue, 0);

    return {
      totalSubscriptions: subscriptions.length,
      activeSubscriptions: active,
      trialSubscriptions: trial,
      overdueSubscriptions: overdue,
      cancelledSubscriptions: cancelled,
      monthlyRevenue: formatXAF(revenue),
    };
  }, [subscriptions]);

  const scrollToTable = () => {
    tableSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCreatePlan = () => {
    setSelectedPlan(null);
    setPlanModalMode('create');
    setPlanModalOpen(true);
  };

  const handleEditPlan = (plan) => {
    setSelectedPlan(plan);
    setPlanModalMode('edit');
    setPlanModalOpen(true);
  };

  const handleSavePlan = (payload) => {
    if (planModalMode === 'create') {
      setPlans((prev) => [
        ...prev,
        {
          ...payload,
          hospitals: 0,
        },
      ]);
    } else {
      setPlans((prev) =>
        prev.map((item) =>
          item.id === payload.id
            ? {
                ...item,
                ...payload,
              }
            : item
        )
      );
    }

    setPlanModalOpen(false);
    setSelectedPlan(null);
  };

  const handleViewSubscribers = (planName) => {
    setFilterPlan(planName);
    scrollToTable();
  };

  const handleExport = () => {
    const rows = [
      [
        'Hospital',
        'Region',
        'Admin',
        'Plan',
        'Amount',
        'Status',
        'Billing Cycle',
        'Start Date',
        'End Date',
        'Next Billing',
        'Payment Method',
      ],
      ...filteredSubscriptions.map((item) => [
        item.hospital,
        item.region,
        item.adminName,
        item.plan,
        item.amount,
        item.status,
        item.billingCycle,
        item.startDate,
        item.endDate,
        item.nextBilling,
        item.paymentMethod,
      ]),
    ];

    downloadCSV('omnihealth-subscriptions.csv', rows);
  };

  const handleRowOpen = (subscription) => {
    setSelectedSubscription(subscription);
  };

  const updateSubscriptionStatus = (id, nextStatus) => {
    setSubscriptions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );
    setSelectedSubscription((prev) =>
      prev ? { ...prev, status: nextStatus } : prev
    );
  };

  const extendTrial = (id) => {
    setSubscriptions((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: 'trial',
              nextBilling: `${item.nextBilling} (+7 days)`,
              notes: `${item.notes} Trial extended by 7 days.`,
            }
          : item
      )
    );

    setSelectedSubscription((prev) =>
      prev
        ? {
            ...prev,
            status: 'trial',
            nextBilling: `${prev.nextBilling} (+7 days)`,
            notes: `${prev.notes} Trial extended by 7 days.`,
          }
        : prev
    );
  };

  const changePlan = (id) => {
    const current = subscriptions.find((item) => item.id === id);
    if (!current) return;

    const nextPlan =
      current.plan === 'Basic'
        ? 'Pro'
        : current.plan === 'Pro'
        ? 'Enterprise'
        : 'Enterprise';

    const nextAmountValue = nextPlan === 'Basic' ? 25000 : nextPlan === 'Pro' ? 65000 : 150000;
    const nextAmount = `${formatXAF(nextAmountValue)}`;

    setSubscriptions((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              plan: nextPlan,
              amount: nextAmount,
              amountValue: nextAmountValue,
              notes: `${item.notes} Plan changed to ${nextPlan}.`,
            }
          : item
      )
    );

    setSelectedSubscription((prev) =>
      prev
        ? {
            ...prev,
            plan: nextPlan,
            amount: nextAmount,
            amountValue: nextAmountValue,
            notes: `${prev.notes} Plan changed to ${nextPlan}.`,
          }
        : prev
    );
  };

  const statButtons = [
    {
      label: 'Total Subscriptions',
      value: stats.totalSubscriptions,
      color: '#0a9396',
      bg: 'bg-teal-pale',
      onClick: () => {
        setFilterStatus('all');
        setFilterPlan('all');
        scrollToTable();
      },
    },
    {
      label: 'Active',
      value: stats.activeSubscriptions,
      color: '#16a34a',
      bg: 'bg-green-50',
      onClick: () => {
        setFilterStatus('active');
        scrollToTable();
      },
    },
    {
      label: 'Trial',
      value: stats.trialSubscriptions,
      color: '#1458b8',
      bg: 'bg-blue-50',
      onClick: () => {
        setFilterStatus('trial');
        scrollToTable();
      },
    },
    {
      label: 'Overdue',
      value: stats.overdueSubscriptions,
      color: '#d97706',
      bg: 'bg-amber-50',
      onClick: () => {
        setFilterStatus('overdue');
        scrollToTable();
      },
    },
    {
      label: 'Cancelled',
      value: stats.cancelledSubscriptions,
      color: '#be123c',
      bg: 'bg-rose-50',
      onClick: () => {
        setFilterStatus('cancelled');
        scrollToTable();
      },
    },
    {
      label: 'Monthly Revenue',
      value: stats.monthlyRevenue,
      color: '#0b1e3d',
      bg: 'bg-offwhite',
      onClick: () => {
        setFilterStatus('all');
        scrollToTable();
      },
    },
  ];

  return (
    <DashboardLayout
      title="Subscriptions + Plans"
      subtitle="Manage OmniHealth pricing plans, hospital subscriptions, billing health, and plan adoption"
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
                <h3 className="font-display text-lg font-bold text-navy">Platform Plans</h3>
                <p className="text-sm text-textmuted mt-1">
                  Manage pricing plans with the same dashboard design language as the rest of the admin UI.
                </p>
              </div>
              <button
                onClick={handleCreatePlan}
                className="px-4 py-2.5 rounded-2xl bg-navy text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Create New Plan
              </button>
            </div>
          </div>

          <div className="p-5 grid grid-cols-1 xl:grid-cols-3 gap-5">
            {plans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                subscriberCount={subscriberCountByPlan[plan.name] || 0}
                onEdit={() => handleEditPlan(plan)}
                onViewSubscribers={() => handleViewSubscribers(plan.name)}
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
                  placeholder="Search by hospital, region, or admin name…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                onClick={handleExport}
                className="px-4 py-3 rounded-2xl bg-navy text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Export Billing Report
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {['all', 'Basic', 'Pro', 'Enterprise'].map((plan) => (
                <button
                  key={plan}
                  onClick={() => setFilterPlan(plan)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    filterPlan === plan
                      ? 'bg-navy text-white'
                      : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'
                  }`}
                >
                  {plan === 'all' ? 'All Plans' : plan}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {['all', 'active', 'trial', 'overdue', 'cancelled'].map((status) => (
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
                <h3 className="font-display text-lg font-bold text-navy">Hospital Subscriptions</h3>
                <p className="text-sm text-textmuted mt-1">
                  Review billing status, plan usage, next billing dates, and payment methods.
                </p>
              </div>
              <div className="text-xs text-textmuted">
                Showing {filteredSubscriptions.length} of {subscriptions.length} subscriptions
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1120px]">
              <thead>
                <tr className="border-b border-gray-100 bg-white">
                  {[
                    'Hospital',
                    'Region',
                    'Admin',
                    'Plan',
                    'Amount',
                    'Status',
                    'Billing Cycle',
                    'Next Billing',
                    'Payment Method',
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
                {filteredSubscriptions.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-gray-50 hover:bg-teal-pale/40 cursor-pointer transition-colors group"
                    onClick={() => handleRowOpen(item)}
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-teal-pale flex items-center justify-center flex-shrink-0 text-teal text-sm font-bold">
                          {item.hospital
                            .split(' ')
                            .slice(0, 2)
                            .map((part) => part[0])
                            .join('')
                            .toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-navy group-hover:text-teal transition-colors truncate">
                            {item.hospital}
                          </div>
                          <div className="text-xs text-textmuted">Started {item.startDate}</div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{item.region}</td>

                    <td className="px-4 py-4">
                      <div className="text-sm font-semibold text-navy">{item.adminName}</div>
                    </td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${PLAN_BADGE_CLASSES[item.plan]}`}>
                        {item.plan}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm font-semibold text-navy whitespace-nowrap">{item.amount}</td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_BADGE_CLASSES[item.status]}`}>
                        {item.status}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{item.billingCycle}</td>
                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{item.nextBilling}</td>
                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{item.paymentMethod}</td>

                    <td className="px-4 py-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRowOpen(item);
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

            {filteredSubscriptions.length === 0 && (
              <div className="text-center py-20">
                <div className="w-14 h-14 rounded-2xl bg-offwhite border border-gray-100 mx-auto flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#7a9ea5" strokeWidth="2" className="w-6 h-6">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <div className="font-display text-lg font-bold text-navy mb-1">No subscriptions found</div>
                <p className="text-sm text-textmuted">
                  Try adjusting your plan or status filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <PlanEditorModal
        open={planModalOpen}
        mode={planModalMode}
        plan={selectedPlan}
        onClose={() => {
          setPlanModalOpen(false);
          setSelectedPlan(null);
        }}
        onSave={handleSavePlan}
      />

      <SubscriptionDetailPanel
        open={!!selectedSubscription}
        subscription={selectedSubscription}
        onClose={() => setSelectedSubscription(null)}
        onUpdateStatus={updateSubscriptionStatus}
        onExtendTrial={extendTrial}
        onChangePlan={changePlan}
      />
    </DashboardLayout>
  );
}