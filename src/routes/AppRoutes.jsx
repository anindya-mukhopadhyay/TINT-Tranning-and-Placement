import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';

// Public Pages
import { LandingPage } from '../pages/public/LandingPage';
import { LoginPage } from '../pages/public/LoginPage';
import { StudentSignupPage } from '../pages/public/StudentSignupPage';
import { ForgotPasswordPage } from '../pages/public/ForgotPasswordPage';
import { EmailVerificationPage, PendingApprovalPage, UnauthorizedPage } from '../pages/public/StatusPages';

// Student Pages
import { StudentDashboard } from '../pages/student/StudentDashboard';
import { StudentProfile } from '../pages/student/StudentProfile';
import { StudentAcademics } from '../pages/student/StudentAcademics';
import { StudentResume } from '../pages/student/StudentResume';
import { StudentDocuments } from '../pages/student/StudentDocuments';
import { StudentOpportunities } from '../pages/student/StudentOpportunities';
import { StudentOpportunityDetail } from '../pages/student/StudentOpportunityDetail';
import { StudentApplications } from '../pages/student/StudentApplications';
import { StudentMailbox } from '../pages/student/StudentMailbox';
import { StudentNotifications } from '../pages/student/StudentNotifications';
import { StudentTraining } from '../pages/student/StudentTraining';
import { StudentAttendance } from '../pages/student/StudentAttendance';
import { StudentCalendar } from '../pages/student/StudentCalendar';
import { StudentIntelligence } from '../pages/student/StudentIntelligence';

// TPO Pages
import { TpoDashboard } from '../pages/tpo/TpoDashboard';
import { TpoStudents } from '../pages/tpo/TpoStudents';
import { TpoCompanies } from '../pages/tpo/TpoCompanies';
import { TpoOpportunities } from '../pages/tpo/TpoOpportunities';
import { TpoApplications } from '../pages/tpo/TpoApplications';
import { TpoDrives } from '../pages/tpo/TpoDrives';
import { TpoCompanyConnect } from '../pages/tpo/TpoCompanyConnect';
import { TpoCompose } from '../pages/tpo/TpoCompose';
import { TpoAnalytics } from '../pages/tpo/TpoAnalytics';
import { TpoReports } from '../pages/tpo/TpoReports';

// Institutional & Other Roles
import { PrincipalDashboard } from '../pages/principal/PrincipalDashboard';
import { PrincipalApprovals } from '../pages/principal/PrincipalApprovals';
import { HodDashboard } from '../pages/hod/HodDashboard';
import { FacultyDashboard } from '../pages/faculty/FacultyDashboard';
import { RecruiterDashboard } from '../pages/recruiter/RecruiterDashboard';
import { RecruiterSubmitOpportunity } from '../pages/recruiter/RecruiterSubmitOpportunity';
import { TrainerDashboard } from '../pages/trainer/TrainerDashboard';
import { TrainerAttendance } from '../pages/trainer/TrainerAttendance';
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { SuperAdminDashboard } from '../pages/superadmin/SuperAdminDashboard';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<StudentSignupPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/verify-email" element={<EmailVerificationPage />} />
      <Route path="/pending-approval" element={<PendingApprovalPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/* Authenticated Application Shell Routes */}
      <Route element={<AppLayout />}>
        {/* Student Portal */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<StudentProfile />} />
        <Route path="/student/academics" element={<StudentAcademics />} />
        <Route path="/student/resume" element={<StudentResume />} />
        <Route path="/student/documents" element={<StudentDocuments />} />
        <Route path="/student/opportunities" element={<StudentOpportunities />} />
        <Route path="/student/opportunities/:id" element={<StudentOpportunityDetail />} />
        <Route path="/student/applications" element={<StudentApplications />} />
        <Route path="/student/mailbox" element={<StudentMailbox />} />
        <Route path="/student/notifications" element={<StudentNotifications />} />
        <Route path="/student/training" element={<StudentTraining />} />
        <Route path="/student/attendance" element={<StudentAttendance />} />
        <Route path="/student/calendar" element={<StudentCalendar />} />
        <Route path="/student/intelligence" element={<StudentIntelligence />} />

        {/* TPO Portal */}
        <Route path="/tpo/dashboard" element={<TpoDashboard />} />
        <Route path="/tpo/students" element={<TpoStudents />} />
        <Route path="/tpo/companies" element={<TpoCompanies />} />
        <Route path="/tpo/opportunities" element={<TpoOpportunities />} />
        <Route path="/tpo/applications" element={<TpoApplications />} />
        <Route path="/tpo/drives" element={<TpoDrives />} />
        <Route path="/tpo/company-connect" element={<TpoCompanyConnect />} />
        <Route path="/tpo/mailbox" element={<StudentMailbox />} />
        <Route path="/tpo/compose" element={<TpoCompose />} />
        <Route path="/tpo/training" element={<StudentTraining />} />
        <Route path="/tpo/analytics" element={<TpoAnalytics />} />
        <Route path="/tpo/reports" element={<TpoReports />} />

        {/* HOD Portal */}
        <Route path="/hod/dashboard" element={<HodDashboard />} />
        <Route path="/hod/students" element={<TpoStudents />} />
        <Route path="/hod/placements" element={<HodDashboard />} />
        <Route path="/hod/training" element={<StudentTraining />} />
        <Route path="/hod/mailbox" element={<StudentMailbox />} />
        <Route path="/hod/analytics" element={<TpoAnalytics />} />

        {/* Faculty Portal */}
        <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
        <Route path="/faculty/students" element={<TpoStudents />} />
        <Route path="/faculty/training" element={<StudentTraining />} />
        <Route path="/faculty/attendance" element={<StudentAttendance />} />
        <Route path="/faculty/mailbox" element={<StudentMailbox />} />

        {/* Principal Portal */}
        <Route path="/principal/dashboard" element={<PrincipalDashboard />} />
        <Route path="/principal/placements" element={<PrincipalDashboard />} />
        <Route path="/principal/analytics" element={<TpoAnalytics />} />
        <Route path="/principal/approvals" element={<PrincipalApprovals />} />
        <Route path="/principal/mailbox" element={<StudentMailbox />} />

        {/* Recruiter Portal */}
        <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
        <Route path="/recruiter/company-profile" element={<RecruiterDashboard />} />
        <Route path="/recruiter/opportunities" element={<TpoOpportunities />} />
        <Route path="/recruiter/submit-opportunity" element={<RecruiterSubmitOpportunity />} />
        <Route path="/recruiter/submissions" element={<RecruiterDashboard />} />
        <Route path="/recruiter/mailbox" element={<StudentMailbox />} />

        {/* Trainer Portal */}
        <Route path="/trainer/dashboard" element={<TrainerDashboard />} />
        <Route path="/trainer/programs" element={<StudentTraining />} />
        <Route path="/trainer/classes" element={<StudentCalendar />} />
        <Route path="/trainer/attendance" element={<TrainerAttendance />} />
        <Route path="/trainer/students" element={<TpoStudents />} />

        {/* College Admin Portal */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminDashboard />} />
        <Route path="/admin/students" element={<TpoStudents />} />
        <Route path="/admin/faculty" element={<AdminDashboard />} />
        <Route path="/admin/departments" element={<AdminDashboard />} />
        <Route path="/admin/roles" element={<AdminDashboard />} />
        <Route path="/admin/settings" element={<AdminDashboard />} />
        <Route path="/admin/audit-logs" element={<AdminDashboard />} />

        {/* Super Admin Portal */}
        <Route path="/super-admin/dashboard" element={<SuperAdminDashboard />} />
        <Route path="/super-admin/colleges" element={<SuperAdminDashboard />} />
        <Route path="/super-admin/users" element={<AdminDashboard />} />
        <Route path="/super-admin/permissions" element={<SuperAdminDashboard />} />
        <Route path="/super-admin/analytics" element={<TpoAnalytics />} />
        <Route path="/super-admin/settings" element={<SuperAdminDashboard />} />
      </Route>

      {/* Fallback to landing */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
