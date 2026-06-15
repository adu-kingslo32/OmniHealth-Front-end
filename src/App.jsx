import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DoctorPortalProvider } from './context/DoctorPortalContext';
import ProtectedRoute from './components/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import CreateHospital from './pages/CreateHospital';
import PricingPage from './pages/PricingPage';
import DocumentationPage from './pages/DocumentationPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';

import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminHospitals from './pages/AdminHospitals';
import AdminApprovals from './pages/AdminApprovals';
import AdminReports from './pages/AdminReports';
import AdminSubscriptions from './pages/AdminSubscriptions';
import AdminUsers from './pages/AdminUsers';
import AdminAnalytics from './pages/AdminAnalytics';
import AdminSupport from './pages/AdminSupport';
import AdminSettings from './pages/AdminSettings';

import DoctorOverview from './pages/DoctorOverview';
import DoctorMessages from './pages/DoctorMessages';
import DoctorAvailability from './pages/DoctorAvailability';
import DoctorProfile from './pages/DoctorProfile';

import TenantLandingPage from './tenant/pages/TenantLandingPage';
import PatientLoginPage from './tenant/pages/PatientLoginPage';
import PatientRegisterPage from './tenant/pages/PatientRegisterPage';
import TenantAdminLoginPage from './tenant/pages/TenantAdminLoginPage';
import DoctorLoginPage from './tenant/pages/DoctorLoginPage';
import TenantAdminDashboard from './tenant/pages/TenantAdminDashboard';
import TenantAppointmentsPage from './tenant/pages/TenantAppointmentsPage';
import TenantDoctorPage from './tenant/pages/TenantDoctorPage';
import TenantDepartmentsPage from './tenant/pages/TenantDepartmentsPage';
import TenantPatientsPage from './tenant/pages/TenantPatientsPage';
import TenantReportsPage from './tenant/pages/TenantReportsPage';

const SuperAdminRoute = ({ children }) => (
  <ProtectedRoute allow={['super-admin']}>{children}</ProtectedRoute>
);

const TenantAdminRoute = ({ children }) => (
  <ProtectedRoute allow={['tenant-admin']}>{children}</ProtectedRoute>
);

const DoctorRoute = ({ children }) => (
  <ProtectedRoute allow={['doctor']}>{children}</ProtectedRoute>
);

export default function AppRoutes() {
  return (
    <AuthProvider>
      <DoctorPortalProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/create-hospital" element={<CreateHospital />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/documentation" element={<DocumentationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsPage />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <SuperAdminRoute>
                <AdminDashboard />
              </SuperAdminRoute>
            }
          />
          <Route
            path="/admin/hospitals"
            element={
              <SuperAdminRoute>
                <AdminHospitals />
              </SuperAdminRoute>
            }
          />
          <Route
            path="/admin/approvals"
            element={
              <SuperAdminRoute>
                <AdminApprovals />
              </SuperAdminRoute>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <SuperAdminRoute>
                <AdminReports />
              </SuperAdminRoute>
            }
          />
          <Route
            path="/admin/subscriptions"
            element={
              <SuperAdminRoute>
                <AdminSubscriptions />
              </SuperAdminRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <SuperAdminRoute>
                <AdminUsers />
              </SuperAdminRoute>
            }
          />
          <Route
            path="/admin/analytics"
            element={
              <SuperAdminRoute>
                <AdminAnalytics />
              </SuperAdminRoute>
            }
          />
          <Route
            path="/admin/support"
            element={
              <SuperAdminRoute>
                <AdminSupport />
              </SuperAdminRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <SuperAdminRoute>
                <AdminSettings />
              </SuperAdminRoute>
            }
          />

          <Route path="/tenant" element={<TenantLandingPage />} />
          <Route path="/tenant/patient-login" element={<PatientLoginPage />} />
          <Route path="/tenant/patient-register" element={<PatientRegisterPage />} />
          <Route path="/tenant/book-appointment" element={<TenantLandingPage />} />
          <Route path="/tenant/doctor-login" element={<DoctorLoginPage />} />
          <Route path="/tenant/admin-login" element={<TenantAdminLoginPage />} />

          <Route
            path="/tenant/admin/dashboard"
            element={
              <TenantAdminRoute>
                <TenantAdminDashboard />
              </TenantAdminRoute>
            }
          />
          <Route
            path="/tenant/admin/appointments"
            element={
              <TenantAdminRoute>
                <TenantAppointmentsPage />
              </TenantAdminRoute>
            }
          />
          <Route
            path="/tenant/admin/doctors"
            element={
              <TenantAdminRoute>
                <TenantDoctorPage />
              </TenantAdminRoute>
            }
          />
          <Route
            path="/tenant/admin/departments"
            element={
              <TenantAdminRoute>
                <TenantDepartmentsPage />
              </TenantAdminRoute>
            }
          />
          <Route
            path="/tenant/admin/patients"
            element={
              <TenantAdminRoute>
                <TenantPatientsPage />
              </TenantAdminRoute>
            }
          />
          <Route
            path="/tenant/admin/reports"
            element={
              <TenantAdminRoute>
                <TenantReportsPage />
              </TenantAdminRoute>
            }
          />

          <Route
            path="/tenant/doctor/dashboard"
            element={
              <DoctorRoute>
                <DoctorOverview />
              </DoctorRoute>
            }
          />
          <Route
            path="/tenant/doctor/schedule"
            element={
              <DoctorRoute>
                <DoctorOverview />
              </DoctorRoute>
            }
          />
          <Route
            path="/tenant/doctor/appointments"
            element={
              <DoctorRoute>
                <DoctorOverview />
              </DoctorRoute>
            }
          />
          <Route
            path="/tenant/doctor/messages"
            element={
              <DoctorRoute>
                <DoctorMessages />
              </DoctorRoute>
            }
          />
          <Route
            path="/tenant/doctor/availability"
            element={
              <DoctorRoute>
                <DoctorAvailability />
              </DoctorRoute>
            }
          />
          <Route
            path="/tenant/doctor/profile"
            element={
              <DoctorRoute>
                <DoctorProfile />
              </DoctorRoute>
            }
          />

          <Route path="/tenant/services" element={<TenantLandingPage />} />
          <Route path="/tenant/doctors" element={<TenantLandingPage />} />
          <Route path="/tenant/support" element={<TenantLandingPage />} />
          <Route path="/tenant/privacy" element={<TenantLandingPage />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </DoctorPortalProvider>
    </AuthProvider>
  );
}