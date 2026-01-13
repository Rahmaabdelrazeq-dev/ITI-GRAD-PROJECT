export type AuthContextType = {
  isAuthenticated: () => boolean;
  login: (token: string,
    role: string,
    userEmail: string,
    rememberMe?: boolean) => void;
  logout: () => void;
};