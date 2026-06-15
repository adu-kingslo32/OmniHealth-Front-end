import React, { useState } from 'react';
import PatientLayout from '../../components/PatientLayout';
import { usePatientAuth } from '../../context/AuthContext';

export default function PatientProfile() {
  const { patient, updatePatient, logout } = usePatientAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: patient?.name ?? '',
    email: patient?.email ?? '',
    phone: patient?.phone ?? '',
    dateOfBirth: patient?.dateOfBirth ?? '',
    gender: patient?.gender ?? '',
    address: patient?.address ?? '',
    bloodGroup: patient?.bloodGroup ?? '',
    allergies: patient?.allergies ?? '',
    emergencyName: patient?.emergencyName ?? '',
    emergencyPhone: patient?.emergencyPhone ?? '',
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    // TODO: await api.patch('/patients/profile', form);
    updatePatient(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const initials = form.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  const Field = ({ label, name, type = 'text', placeholder, options }) => (
    <div>
      <label className="block text-xs font-semibold text-textmuted uppercase tracking-wide mb-1.5">{label}</label>
      {options ? (
        <select
          name={name}
          value={form[name]}
          onChange={handleChange}
          disabled={!editing}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all bg-white disabled:bg-gray-50 disabled:text-textmuted"
        >
          <option value="">Select</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={form[name]}
          onChange={handleChange}
          disabled={!editing}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-navy placeholder-textmuted focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all disabled:bg-gray-50 disabled:text-textmuted"
        />
      )}
    </div>
  );

  return (
    <PatientLayout title="My Profile" subtitle="Manage your personal and medical information">
      <div className="max-w-2xl">
        {saved && (
          <div className="mb-5 flex items-center gap-2.5 bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-xl">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 flex-shrink-0">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Profile updated successfully!
          </div>
        )}

        {/* Avatar card */}
        <div className="bg-white rounded-2xl shadow-card p-6 mb-6 flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-teal flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
            {initials}
          </div>
          <div>
            <h2 className="font-display font-bold text-navy text-lg">{form.name || 'Patient'}</h2>
            <p className="text-sm text-textmuted">{form.email}</p>
            <p className="text-xs text-teal font-medium mt-1">Patient · {patient?.hospitalName}</p>
          </div>
          <div className="ml-auto flex gap-2">
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                className="px-4 py-2 rounded-xl bg-teal text-white text-xs font-semibold hover:bg-teal-dark transition-all"
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  onClick={() => setEditing(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-navy hover:bg-gray-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 rounded-xl bg-teal text-white text-xs font-semibold hover:bg-teal-dark transition-all"
                >
                  Save
                </button>
              </>
            )}
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          {/* Personal info */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <h3 className="font-display font-bold text-navy text-sm mb-4 pb-3 border-b border-gray-100">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full Name" name="name" placeholder="Your full name" />
              <Field label="Email Address" name="email" type="email" placeholder="your@email.com" />
              <Field label="Phone Number" name="phone" placeholder="+237 6XX XXX XXX" />
              <Field label="Date of Birth" name="dateOfBirth" type="date" />
              <Field label="Gender" name="gender" options={['Male', 'Female', 'Other']} />
              <Field label="Address" name="address" placeholder="City, Region, Cameroon" />
            </div>
          </div>

          {/* Medical info */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <h3 className="font-display font-bold text-navy text-sm mb-4 pb-3 border-b border-gray-100">Medical Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Blood Group" name="bloodGroup" options={['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']} />
              <Field label="Known Allergies" name="allergies" placeholder="e.g. Penicillin, Pollen" />
            </div>
          </div>

          {/* Emergency contact */}
          <div className="bg-white rounded-2xl shadow-card p-6">
            <h3 className="font-display font-bold text-navy text-sm mb-4 pb-3 border-b border-gray-100">Emergency Contact</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Contact Name" name="emergencyName" placeholder="e.g. Marie Mbarga" />
              <Field label="Contact Phone" name="emergencyPhone" placeholder="+237 6XX XXX XXX" />
            </div>
          </div>
        </form>

        {/* Danger zone */}
        <div className="bg-white rounded-2xl shadow-card p-6 mt-5 border border-red-100">
          <h3 className="font-display font-bold text-red-600 text-sm mb-3">Account</h3>
          <button
            onClick={() => logout()}
            className="px-5 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold transition-all"
          >
            Sign Out
          </button>
        </div>
      </div>
    </PatientLayout>
  );
}