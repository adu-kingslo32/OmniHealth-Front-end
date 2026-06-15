import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ROLE_LOGIN_PATHS = {
  'super-admin':  '/admin/login',
  'tenant-admin': '/tenant/admin-login',
  'doctor':       '/tenant/doctor-login',
  'patient':      '/tenant/patient-login',
};

export default function ProtectedRoute({ children, allow = [] }) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    const loginPath = allow.length > 0
      ? (ROLE_LOGIN_PATHS[allow[0]] ?? '/admin/login')
      : '/admin/login';
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }

  if (allow.length > 0 && !allow.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}