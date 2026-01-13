import { Navigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import type { ReactNode } from "react";

interface PrivateRouteProps {
  children: ReactNode;
}

export const GuestRoute = ({ children }: PrivateRouteProps) => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated()) {
    const role = sessionStorage.getItem("role") || localStorage.getItem("role");
    if (role === "employer") return <Navigate to="/postjob" replace />;
    if (role === "admin") return <Navigate to="/app" replace />;
    return <Navigate to="/app" replace />;
  }

  return <>{children}</>;
};
