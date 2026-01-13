import type { FC } from "react";
import AdminLoginForm from "./AdminLoginForm";
import Logo from "../../../common/components/Logo";
import "../../../../styles/logo.css";

const AdminAuthLayout: FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 min-h-[85vh]">
        
        {/* LEFT */}
        <div className="hidden md:flex flex-col items-center justify-center p-6 md:p-12 bg-white">
          <Logo className="auth-logo-itihive-logo mb-10 md:mb-14 mx-auto" />

          <h2 className="text-2xl md:text-4xl font-black text-transparent bg-clip-text bg-linear-to-l from-red-900 to-red-800 mb-4 md:mb-6 text-center">
            Welcome Back!
          </h2>

          <p className="text-center text-base md:text-xl text-transparent bg-clip-text bg-linear-to-l from-red-900 to-red-800 max-w-md leading-relaxed">
            Admin access only. Please sign in to continue.
          </p>
        </div>

        {/* RIGHT */}
        <div className="bg-linear-to-br from-red-950 to-red-800 p-4 sm:p-6 md:p-10 flex items-center justify-center overflow-y-auto">
          <div className="w-full max-w-md space-y-6 md:space-y-8">
            <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
              Admin Log In
            </h2>

            <AdminLoginForm />
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminAuthLayout;
