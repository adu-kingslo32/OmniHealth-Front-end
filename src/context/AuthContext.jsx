import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

const AuthContext = createContext(null);

function normalizeRole(role) {
  if (role === 'super-admin' || role === 'superadmin') return 'super-admin';
  if (role === 'tenant-admin' || role === 'tenantadmin') return 'tenant-admin';
  if (role === 'doctor' || role === 'tenant-doctor') return 'doctor';
  return role || null;
}

function normalizeUser(userData = {}) {
  const normalizedRole = normalizeRole(userData?.role);

  return {
    id: userData?.id || null,
    name: userData?.name || '',
    email: userData?.email || '',
    workerId: userData?.workerId || '',
    role: normalizedRole,
    tenantId: userData?.tenantId || null,
    hospitalName: userData?.hospitalName || '',
    department: userData?.department || '',
    specialty: userData?.specialty || '',
    permissions: Array.isArray(userData?.permissions) ? userData.permissions : [],
  };
}

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    try {
      const stored = localStorage.getItem('omni_admin');
      return stored ? normalizeUser(JSON.parse(stored)) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((userData, token) => {
    const normalizedUser = normalizeUser(userData);

    localStorage.setItem('omni_token', token || '');
    localStorage.setItem('omni_admin', JSON.stringify(normalizedUser));
    setAdmin(normalizedUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('omni_token');
    localStorage.removeItem('omni_admin');
    setAdmin(null);
  }, []);

  const value = useMemo(() => {
    const isAuthenticated = !!admin;
    const role = admin?.role || null;

    return {
      admin,
      user: admin,
      login,
      logout,
      isAuthenticated,
      role,
      workerId: admin?.workerId || null,
      tenantId: admin?.tenantId || null,
      hospitalName: admin?.hospitalName || null,
      isSuperAdmin: role === 'super-admin',
      isTenantAdmin: role === 'tenant-admin',
      isDoctor: role === 'doctor',
    };
  }, [admin, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}