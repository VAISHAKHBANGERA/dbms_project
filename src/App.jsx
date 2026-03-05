import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import { PublicLayout } from './components/layout/PublicLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';

import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/public/LoginPage';

import { StudentOverview } from './pages/student/StudentOverview';
import { StudentJobs } from './pages/student/StudentJobs';
import { StudentProfile } from './pages/student/StudentProfile';

import { RecruiterOverview } from './pages/recruiter/RecruiterOverview';
import { RecruiterJobs } from './pages/recruiter/RecruiterJobs';
import { RecruiterApplicants } from './pages/recruiter/RecruiterApplicants';

import { AdminOverview } from './pages/admin/AdminOverview';
import { AdminDrives } from './pages/admin/AdminDrives';
import { AdminRecruiters } from './pages/admin/AdminRecruiters';

const RegisterPage = () => (
  <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-6 bg-gray-50">
    <div className="text-center">
      <h1 className="text-2xl font-bold text-[var(--color-primary)]">Register Page</h1>
      <p className="text-gray-500 mt-2">Coming Soon</p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Student Dashboard */}
        <Route path="/dashboard/student" element={<DashboardLayout role="student" />}>
          <Route index element={<StudentOverview />} />
          <Route path="jobs" element={<StudentJobs />} />
          <Route path="profile" element={<StudentProfile />} />
          <Route path="settings" element={<div className="p-4"><h1 className="text-2xl font-bold">Student Settings</h1></div>} />
        </Route>

        {/* Recruiter Dashboard */}
        <Route path="/dashboard/recruiter" element={<DashboardLayout role="recruiter" />}>
          <Route index element={<RecruiterOverview />} />
          <Route path="jobs" element={<RecruiterJobs />} />
          <Route path="applicants" element={<RecruiterApplicants />} />
        </Route>

        {/* Admin Dashboard */}
        <Route path="/dashboard/admin" element={<DashboardLayout role="admin" />}>
          <Route index element={<AdminOverview />} />
          <Route path="drives" element={<AdminDrives />} />
          <Route path="recruiters" element={<AdminRecruiters />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
