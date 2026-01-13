import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";

interface RoleRouteProps {
  children: ReactNode;
  allowedRole: "candidate" | "employer" | "admin";
}

export const RoleRoute = ({ children, allowedRole }: RoleRouteProps) => {
  const { isAuthenticated } = useAuth();
  const role = localStorage.getItem("role") || sessionStorage.getItem("role");

  // ❌ Not logged in
  if (!isAuthenticated()) {
    // لو بيحاول يدخل Admin
    if (allowedRole === "admin") {
      return <Navigate to="/admin/auth" replace />;
    }

    // Candidate / Employer
    return <Navigate to="/auth/signin" replace />;
  }

  // ❌ No role saved (edge case)
  if (!role) {
    return <Navigate to="/auth/signin" replace />;
  }

  // ✅ Role matches
  if (role === allowedRole) {
    return <>{children}</>;
  }

  // 🔐 Admin trying to access non-admin
  if (role === "admin" && allowedRole !== "admin") {
    return <Navigate to="/adminlayout/dashboard" replace />;
  }

  // 🔁 Employer trying to access candidate or vice versa
  if (role === "employer") {
    return <Navigate to="/postjob" replace />;
  }

  if (role === "candidate") {
    return <Navigate to="/app" replace />;
  }

  // fallback
  return <Navigate to="/auth/signin" replace />;
};
