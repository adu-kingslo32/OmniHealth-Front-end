import React, { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('omni_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((userData, token) => {
    localStorage.setItem('omni_token', token);
    localStorage.setItem('omni_user', JSON.stringify(userData));
    // Keep legacy keys so existing admin pages don't break
    if (userData.role === 'super-admin') {
      localStorage.setItem('omni_admin', JSON.stringify(userData));
    }
    if (userData.role === 'patient') {
      localStorage.setItem('omni_patient', JSON.stringify(userData));
      localStorage.setItem('omni_patient_token', token);
    }
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('omni_token');
    localStorage.removeItem('omni_user');
    localStorage.removeItem('omni_admin');
    localStorage.removeItem('omni_patient');
    localStorage.removeItem('omni_patient_token');
    setUser(null);
  }, []);

  const updateUser = useCallback((updates) => {
    const updated = { ...user, ...updates };
    localStorage.setItem('omni_user', JSON.stringify(updated));
    setUser(updated);
  }, [user]);

  return (
    <AuthContext.Provider value={{
      user,
      admin:   user?.role === 'super-admin'  ? user : null,
      patient: user?.role === 'patient'      ? user : null,
      doctor:  user?.role === 'doctor'       ? user : null,
      isAuthenticated: !!user,
      role: user?.role ?? null,
      login,
      logout,
      updateUser,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export function usePatientAuth() {
  const { patient, isAuthenticated, role, login, logout, updateUser } = useAuth();
  return {
    patient,
    isAuthenticated: isAuthenticated && role === 'patient',
    login,
    logout,
    updatePatient: updateUser,
  };
}

export function useDoctorAuth() {
  const { doctor, isAuthenticated, role, login, logout } = useAuth();
  return {
    doctor,
    isAuthenticated: isAuthenticated && role === 'doctor',
    login,
    logout,
  };
}