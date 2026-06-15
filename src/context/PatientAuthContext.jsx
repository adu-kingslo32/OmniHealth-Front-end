import React, { createContext, useContext, useState, useCallback } from 'react';

const PatientAuthContext = createContext(null);

export function PatientAuthProvider({ children }) {
  const [patient, setPatient] = useState(() => {
    try {
      const stored = localStorage.getItem('omni_patient');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((patientData, token) => {
    localStorage.setItem('omni_patient_token', token);
    localStorage.setItem('omni_patient', JSON.stringify(patientData));
    setPatient(patientData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('omni_patient_token');
    localStorage.removeItem('omni_patient');
    setPatient(null);
  }, []);

  const updatePatient = useCallback((updates) => {
    const updated = { ...patient, ...updates };
    localStorage.setItem('omni_patient', JSON.stringify(updated));
    setPatient(updated);
  }, [patient]);

  return (
    <PatientAuthContext.Provider
      value={{ patient, login, logout, updatePatient, isAuthenticated: !!patient }}
    >
      {children}
    </PatientAuthContext.Provider>
  );
}

export function usePatientAuth() {
  const ctx = useContext(PatientAuthContext);
  if (!ctx) throw new Error('usePatientAuth must be used within PatientAuthProvider');
  return ctx;
}