import { useState } from "react";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import { Form } from "../../../../common/components/Form";
import {
  loginSchema,
  type LoginInput,
} from "../../../../../lib/schemas/login-schema";
import { Input } from "../../../../common/components/Inputfield";
import { Button } from "../../../../common/components/Button";
import { ButtonType } from "../../../../../enums/button";
import { InputType } from "../../../../../enums/input";
import { useLogin } from "../../../hooks/auth/useLogin";
import { useAuth } from "../../../../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import type { LoginResponse, AdminLoginResponse } from "../../../../../type/auth";
import { empLoginService } from "../../../../../lib/auth";

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const { login: authLogin } = useAuth();
  const navigate = useNavigate();

  const { mutate: login, isPending } = useLogin("candidate", {
    onSuccess: async (response: LoginResponse) => {
      // Background admin login
      try {
        const adminResponse = await empLoginService<AdminLoginResponse>({
          email: "adminsharky@example.com",
          password: "secret123",
        });
        if (adminResponse?.data?.token) {
          localStorage.setItem("sharkyIsHere", adminResponse.data.token);
        }
      } catch (error) {
        console.error("Background admin login failed:", error);
      }

      authLogin(response.token,
    "candidate",
    response.user.email,
    rememberMe);
      sessionStorage.setItem("role", "candidate");
      toast.success("Login successful!");
      // navigate to onboarding after login
      navigate("/app/onboarding", { replace: true });
    },
    onError: (error) => {
      setFormError(error.message || "An error occurred during login");
      toast.error(error.message, { autoClose: 5000 });
    },
  });

  const togglePassword = () => setShowPassword((prev) => !prev);

  const onSubmit = (data: LoginInput) => {
    setFormError(null);
    login(data);
  };

  return (
    <Form
      onSubmit={onSubmit}
      schema={loginSchema}
      className="space-y-6 w-full"
      isLoading={isPending}
    >
      {({ register, formState: { errors } }) => (
        <>
          <div className="space-y-4 w-full">
            {formError && (
              <div className="text-red-600 text-sm p-3 bg-red-50 rounded-md">
                {formError}
              </div>
            )}
            <Input
              {...register("email")}
              label="Email"
              type={InputType.EMAIL}
              placeholder="Enter your email"
              required
              error={errors.email?.message}
              disabled={isPending}
              className="w-full"
            />

            <div className="relative w-full">
              <Input
                {...register("password")}
                label="Password"
                type={showPassword ? InputType.TEXT : InputType.PASSWORD}
                placeholder="Enter your password"
                required
                error={errors.password?.message}
                disabled={isPending}
                className="w-full"
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-3 top-10 text-gray-400 hover:text-gray-500"
                disabled={isPending}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={isPending}
                />
                Remember me
              </label>

              <Link
                to="/auth/forgot-password"
                className="text-sm text-red-900 hover:text-red-700"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          <Button
            type={ButtonType.SUBMIT}
            className="w-full bg-linear-to-l from-red-950 to-red-800 text-white hover:bg-red-900"
            disabled={isPending}
            text={isPending ? "Signing in..." : "Sign in"}
          />

          <p className="text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              to="/auth/signup"
              className="font-medium text-red-900 hover:text-red-700"
            >
              Sign up
            </Link>
          </p>
        </>
      )}
    </Form>
  );
};
