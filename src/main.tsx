import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import App from "./App.tsx";
import Analytics from "./features/employer/pages/Analytics/Analytics";
import { PostJobHome } from "./features/employer/pages/PostJob/PostJobHome.tsx";
import JobForm from "./features/employer/pages/PostJob/JobForm.tsx";
import { GuestRoute } from "./features/common/components/Route/GuestRoute.tsx";

import { RoleRoute } from "./features/common/components/Route/RoleRoute.tsx";
import EmployerLayout from "./features/employer/pages/layouts/EmployerLayout.tsx";
import { ListApplications } from "./features/employer/pages/Smart/ListApplications.tsx";
import { ListCandidate } from "./features/employer/pages/Candidate/ListCandidate.tsx";
import EmployerProfilePage from "./features/employer/pages/Profile/EmpProfile.tsx";
import { Job } from "./features/employer/pages/Job/Job.tsx";
import AuthLayout from "./features/common/pages/AuthLayout/AuthLayout.tsx";

import Home from "./features/candidate/pages/Home/Home.tsx";
import Profile from "./features/candidate/pages/Profile/Profile.tsx";
import { ApplyToJobStep } from "./features/candidate/pages/ApplyToJopStep/ApplyToJopStep.tsx";
import { CompanyReviews } from "./features/candidate/pages/CompanyReviews/CompanyReviews.tsx";
import MyJobsLayout from "./features/candidate/pages/SavedJob/MyJobs.tsx";
import SavedJobsPage from "./features/candidate/pages/SavedJob/SavedJob.tsx";
import AppliedJobsPage from "./features/candidate/pages/SavedJob/AppliedJob.tsx";
import NotFound from "./features/common/pages/NotFound/NotFound.tsx";
import AdminLayout from "./features/admin/pages/layouts/AdminLayout.tsx";
import { AdminProfilePage } from "./features/admin/pages/Profile/AdminProfile.tsx";
import MasterData from "./features/admin/pages/MasterData/MasterData.tsx";
import ATSReview from "./features/candidate/pages/ATSReview/ATSReview.tsx";
import UserPermission from "./features/admin/pages/RolesAndPermissions/UserPermission/UserPermission.tsx";
import RolePermission from "./features/admin/pages/RolesAndPermissions/RolePermission/RolePermission.tsx";
import { UsersPage } from "./features/admin/pages/Users/Users.tsx";
import Permissions from "./features/admin/pages/RolesAndPermissions/Permissions/Permissions.tsx";
import { Logs } from "./features/admin/pages/Log/Logs.tsx";
import ProfileCandidate from "./features/employer/pages/Candidate/CandidateProfile.tsx";
import AdminAuthLayout from "./features/admin/pages/Auth/AdminAuthLayout.tsx";
import ChatCandidate from "./features/employer/pages/Smart/ChatCandidate.tsx";
import Chat from "./features/common/pages/Chat/Chat.tsx";
import { ChatProvider } from "./context/ChatContext.tsx";
import TimeAgo from "javascript-time-ago";
import en from "javascript-time-ago/locale/en";
import { ForgotPassword } from "./features/common/pages/AuthLayout/auth/ForgetPassword.tsx";
import { ResetPassword } from "./features/common/pages/AuthLayout/auth/ResetPassword.tsx";
import { AuditLogsPage } from "./features/admin/pages/AuditLogs";
import { JobsPage } from "./features/admin/pages/Jobs/JobsPage.tsx";
import Roles from "./features/admin/pages/RolesAndPermissions/Roles/Roles.tsx";
import OnboardingPage from "./features/candidate/pages/Onboarding/OnboardingPage.tsx";
import UserProfile from "./features/admin/components/Users/UserProfile.tsx";
import { Employers } from "./features/admin/pages/Employers/Employers.tsx";
import Community from "./features/candidate/pages/Community/Community.tsx";
import Channels from "./features/candidate/pages/Channels/Channels.tsx";

TimeAgo.addDefaultLocale(en);

export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/auth/signin" replace /> },

  // ✅ Candidate forgot password
  {
    path: "/auth/forgot-password",
    element: (
      <GuestRoute>
        <ForgotPassword />
      </GuestRoute>
    ),
  },

  {
    path: "/auth/employer/forgot-password",
    element: (
      <GuestRoute>
        <ForgotPassword />
      </GuestRoute>
    ),
  },

  // ✅ Candidate reset password
  {
    path: "/auth/reset-password",
    element: (
      <GuestRoute>
        <ResetPassword />
      </GuestRoute>
    ),
  },

  {
    path: "/auth/employer/reset-password",
    element: (
      <GuestRoute>
        <ResetPassword />
      </GuestRoute>
    ),
  },

  {
    path: "/auth/:mode/:type?",
    element: (
      <GuestRoute>
        <AuthLayout />
      </GuestRoute>
    ),
  },

  {
    path: "/admin/auth",
    element: (
      <GuestRoute>
        <AdminAuthLayout />
      </GuestRoute>
    ),
  },

  // Candidate Dashboard
  {
    path: "/app",
    element: (
      <RoleRoute allowedRole="candidate">
        <App />
      </RoleRoute>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: ":id?", element: <Home /> },
      { path: "chat", element: <Chat /> },
      { path: "profile", element: <Profile /> },
      { path: "applysteps", element: <ApplyToJobStep /> },
      { path: "reviews", element: <ATSReview /> },
      { path: "reviews", element: <CompanyReviews /> },
      { path: "onboarding", element: <OnboardingPage /> },
      { path: "community", element: <Community /> },
      { path: "channels", element: <Channels /> },
      {
        path: "myjobs",
        element: <MyJobsLayout />,
        children: [
          { index: true, element: <SavedJobsPage /> },
          { path: "saved", element: <SavedJobsPage /> },
          { path: "applied", element: <AppliedJobsPage /> },
        ],
      },
    ],
  },

  // Employer Dashboard
  {
    path: "/postjob",
    element: (
      <RoleRoute allowedRole="employer">
        <PostJobHome />
      </RoleRoute>
    ),
  },

  {
    path: "/employerlayout",
    element: (
      <RoleRoute allowedRole="employer">
        <EmployerLayout />
      </RoleRoute>
    ),
    children: [
      { path: "createnew", element: <JobForm /> },
      { path: "stats", element: <Analytics /> },
      { path: "smart", element: <ListApplications /> },
      { path: "smart/:id", element: <ListApplications /> },
      { path: "candidate", element: <ListCandidate /> },
      { path: "candidate/:id", element: <ProfileCandidate /> },
      { path: "profile", element: <EmployerProfilePage /> },
      { path: "jobs", element: <Job /> },
      { path: "chat", element: <Chat /> },
      { path: "chat/:id", element: <ChatCandidate /> },
    ],
  },

  // Admin Dashboard
  {
    path: "/adminlayout",
    element: (
      <RoleRoute allowedRole="admin">
        <AdminLayout />
      </RoleRoute>
    ),
    children: [
      { path: "master-data", element: <MasterData /> },
      { path: "profile", element: <AdminProfilePage /> },
      { path: "roles", element: <Roles /> },
      { path: "permission", element: <Permissions /> },
      { path: "rolesPermission", element: <RolePermission /> },
      { path: "userAccess", element: <UserPermission /> },
      { path: "users", element: <UsersPage /> },
      { path: "users/:id", element: <UserProfile /> },
      { path: "dashboard", element: <Logs /> },
      { path: "audit-logs", element: <AuditLogsPage /> },
      { path: "jobs", element: <JobsPage /> },
      { path: "employers", element: <Employers/> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ChatProvider>
          <RouterProvider router={router} />
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
            limit={3}
          />
        </ChatProvider>
      </AuthProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
