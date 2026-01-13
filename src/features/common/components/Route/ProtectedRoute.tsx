import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";

interface PrivateRouteProps {
  children: ReactNode;
}

export const PrivateRoute = ({ children }: PrivateRouteProps) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated()) {
    return <Navigate to="/auth/signin" replace />;
  }

  return <>{children}</>;
};
