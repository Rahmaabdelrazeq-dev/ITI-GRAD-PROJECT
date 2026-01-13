import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import type { LogoutButtonProps } from "../../../type/logout-button";

export default function LogoutButton({
  redirectTo = "/auth/signin",
  className = "",
  label = "Logout",
  showIcon = true,
}: LogoutButtonProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(redirectTo, { replace: true });
  };

  return (
    // can't use reusable one for styling issues
    <button
      type="button"
      onClick={handleLogout}
      className={`flex items-center gap-4 ${className}`}
    >
      {showIcon && <LogOut size={20} />}
      {label && <span className="text-sm">{label}</span>}
    </button>
  );
}
