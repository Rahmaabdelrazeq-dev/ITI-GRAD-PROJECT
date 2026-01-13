import type { FC } from "react";
import { useParams, Navigate, useNavigate } from "react-router-dom";
import { LoginForm } from "./auth/LoginForm";
import { SignupForm } from "./auth/SignupForm";
import { EmpSignupForm } from "../../../../features/employer/pages/Auth/EmpSignupForm";
import { EmpLoginForm } from "../../../../features/employer/pages/Auth/EmpLoginForm";
import Logo from "../../../common/components/Logo";
import { Button } from "../../../common/components/Button";
import "../../../../styles/logo.css";

const AuthLayout: FC = () => {
  const navigate = useNavigate();
  const { mode, type } = useParams<{
    mode: "signin" | "signup";
    type?: "employer" | "candidate";
  }>();

  if (!mode || !["signin", "signup"].includes(mode)) {
    return <Navigate to="/auth/signin" replace />;
  }

  const isSignIn = mode === "signin";
  const userType: "candidate" | "employer" = type || "candidate";

  const getForm = () => {
    switch (userType) {
      case "employer":
        return isSignIn ? <EmpLoginForm /> : <EmpSignupForm />;
      default:
        return isSignIn ? <LoginForm /> : <SignupForm />;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div
        className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl
                   grid grid-cols-1 md:grid-cols-2 min-h-[85vh]"
      >
        {/* LEFT PANEL */}
        <div
          className="hidden md:flex flex-col items-center justify-center
                     p-6 md:p-12
                     bg-linear-to-br from-red-950 to-red-800 text-white"
        >
          <Logo
            className="auth-logo-itihive-logo mb-10 md:mb-14 mx-auto"
            forceWhite
          />

          <h2 className="text-2xl md:text-4xl font-black mb-4 md:mb-6 text-center">
            {isSignIn ? "Welcome Back!" : "Join Us Today"}
          </h2>

          <p className="text-center text-base md:text-xl opacity-90 max-w-md leading-relaxed">
            {userType === "employer"
              ? isSignIn
                ? "Sign in to post jobs and hire top talent."
                : "Create your employer account and start hiring the best candidates."
              : isSignIn
              ? "Your next opportunity is just a few clicks away."
              : "Sign up to unlock thousands of job opportunities and take the next step in your career."}
          </p>
        </div>

        {/* RIGHT PANEL */}
        <div className="bg-white p-4 sm:p-6 md:p-10 flex items-center justify-center overflow-y-auto">
          <div className="w-full max-w-md space-y-6 md:space-y-8">
            {/* Toggle Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center">
              <Button
                onClick={() => navigate(`/auth/${mode}`)}
                className={`px-6 sm:px-10 py-3 sm:py-4 rounded-2xl rounded-e-none font-bold
                  transition-all duration-300 w-full sm:flex-1
                  ${
                    userType === "candidate"
                      ? "bg-red-800 text-white shadow-lg shadow-red-500/30"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                  }`}
              >
                Candidate
              </Button>

              <Button
                onClick={() => navigate(`/auth/${mode}/employer`)}
                className={`px-6 sm:px-10 py-3 sm:py-4 rounded-2xl rounded-s-none font-bold
                  transition-all duration-300 w-full sm:flex-1
                  ${
                    userType === "employer"
                      ? "bg-red-800 text-white shadow-lg shadow-red-500/30"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
                  }`}
              >
                Employer
              </Button>
            </div>

            <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
              {isSignIn ? "Log In" : "Create Account"}
            </h2>

            {/* Form */}
            {getForm()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
