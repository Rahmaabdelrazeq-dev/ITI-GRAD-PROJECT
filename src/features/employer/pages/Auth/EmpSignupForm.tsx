import { useState } from "react";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import { Form } from "../../../common/components/Form";
import { Input } from "../../../common/components/Inputfield";
import { Button } from "../../../common/components/Button";
import { ButtonType } from "../../../../enums/button";
import { InputType } from "../../../../enums/input";
import {
  empSignupSchema,
  type EmpSignupInput,
} from "../../../../lib/schemas/emp-signup-schema";
import { useEmpRegister } from "../../../common/hooks/auth/useEmpRegister";
import { useAuth } from "../../../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import type { EmpRegisterResponse } from "../../../../type/auth";

export const EmpSignupForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const { login: authLogin } = useAuth();
  const navigate = useNavigate();

  const { mutate: register, isPending } = useEmpRegister({
    onSuccess: (response: EmpRegisterResponse) => {
      authLogin(response.data.token,
    "employer",
    response.data.user.email);
      sessionStorage.setItem("role", "employer");
      toast.success("Employer account created successfully!");
      navigate("/postjob", { replace: true });
    },
    onError: (error) => {
      setFormError(error.message || "An error occurred during registration");
      toast.error(error.message || "Registration failed");
    },
  });

  const onSubmit = (data: EmpSignupInput) => {
    setFormError(null);
    register({ ...data, type: "employer" });
  };

  return (
    <div className="w-full max-w-md space-y-8">
      {/* Error Message */}
      {formError && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
          <p className="font-medium">{formError}</p>
        </div>
      )}

      <Form onSubmit={onSubmit} schema={empSignupSchema} className="space-y-6">
        {({ register, formState: { errors } }) => (
          <>
            {/* Company Name */}
            <Input
              {...register("name")}
              label="Company name"
              type={InputType.TEXT}
              placeholder="Enter company name"
              required
              error={errors.name?.message}
              disabled={isPending}
            />

            {/* Email */}
            <Input
              {...register("email")}
              label="Email"
              type={InputType.EMAIL}
              placeholder="Enter your email"
              required
              error={errors.email?.message}
              disabled={isPending}
            />

            {/* Password */}
            <div className="relative">
              <Input
                {...register("password")}
                label="Password"
                type={showPassword ? InputType.TEXT : InputType.PASSWORD}
                placeholder="Create a strong password"
                required
                error={errors.password?.message}
                disabled={isPending}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-10 text-gray-400 hover:text-gray-600 transition"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <Input
                {...register("password_confirmation")}
                label="Confirm password"
                type={showConfirmPassword ? InputType.TEXT : InputType.PASSWORD}
                placeholder="Confirm your password"
                required
                error={errors.password_confirmation?.message}
                disabled={isPending}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-10 text-gray-400 hover:text-gray-600 transition"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Submit Button */}
            <Button
              type={ButtonType.SUBMIT}
              isLoading={isPending}
              className="w-full bg-linear-to-l from-red-950 to-red-800 text-white hover:bg-red-900"
            >
              {isPending ? "Creating account..." : "Create account"}
            </Button>

            {/* Sign in link */}
            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/auth/signin/employer"
                className="font-medium text-red-900 hover:text-red-700"
              >
                Sign in
              </Link>
            </p>
          </>
        )}
      </Form>
    </div>
  );
};

export default EmpSignupForm;
