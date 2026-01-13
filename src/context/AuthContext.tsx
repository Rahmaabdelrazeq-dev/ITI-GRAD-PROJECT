import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import type { AuthContextType } from "../type/auth-context";

const AuthContext = createContext<AuthContextType | null>(null);

// 🔹 helper to get stored value (local first, then session)
const getStoredValue = (key: string) =>
  localStorage.getItem(key) || sessionStorage.getItem(key);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(getStoredValue("token"));

  const isAuthenticated = () => !!token;

  /**
   * login with rememberMe support
   * keeps SAME keys: token, role, userEmail
   */
  const login = (
    token: string,
    role: string,
    userEmail: string,
    rememberMe = false
  ) => {
    const storage = rememberMe ? localStorage : sessionStorage;

    storage.setItem("token", token);
    storage.setItem("role", role);
    storage.setItem("userEmail", userEmail);

    setToken(token);
  };

  const logout = () => {
    sessionStorage.clear();
    localStorage.clear();
    setToken(null);
  };

  // 🔥 restore token on refresh
  useEffect(() => {
    setToken(getStoredValue("token"));
  }, []);

  // 🔐 listen for unauthorized event (axios interceptor)
  useEffect(() => {
    const handler = () => logout();
    document.addEventListener("unauthorized", handler);
    return () => document.removeEventListener("unauthorized", handler);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
