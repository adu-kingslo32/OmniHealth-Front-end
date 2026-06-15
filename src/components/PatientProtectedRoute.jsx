import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PatientProtectedRoute({ children }) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || role !== 'patient') {
    return <Navigate to="/tenant/patient-login" state={{ from: location }} replace />;
  }

  return children;
}