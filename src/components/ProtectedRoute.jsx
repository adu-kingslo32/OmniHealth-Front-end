import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allow }) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    const path = location.pathname || '';
    const isTenantAdminRoute = path.startsWith('/tenant/admin');
    const isDoctorRoute = path.startsWith('/tenant/doctor');

    return (
      <Navigate
        to={
          isDoctorRoute
            ? '/tenant/doctor-login'
            : isTenantAdminRoute || path.startsWith('/tenant')
            ? '/tenant/admin-login'
            : '/admin/login'
        }
        state={{ from: location }}
        replace
      />
    );
  }

  if (allow && allow.length > 0 && !allow.includes(role)) {
    if (role === 'tenant-admin') {
      return <Navigate to="/tenant/admin/dashboard" replace />;
    }

    if (role === 'super-admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }

    if (role === 'doctor') {
      return <Navigate to="/tenant" replace />;
    }

    return <Navigate to="/" replace />;
  }

  return children;
}