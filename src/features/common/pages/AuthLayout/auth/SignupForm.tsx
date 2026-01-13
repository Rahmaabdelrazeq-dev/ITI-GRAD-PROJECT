import { useState } from "react";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import { Form } from "../../../../common/components/Form";
import { Input } from "../../../../common/components/Inputfield";
import { Button } from "../../../../common/components/Button";
import { ButtonType } from "../../../../../enums/button";
import { InputType } from "../../../../../enums/input";
import {
  signupSchema,
  type SignupInput,
} from "../../../../../lib/schemas/signup-schema";
import { useRegister } from "../../../hooks/auth/useRegister";
import { useAuth } from "../../../../../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import type { RegisterResponse } from "../../../../../type/auth";

export const SignupForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const { login: authLogin } = useAuth();
  const navigate = useNavigate();

  const togglePassword = () => setShowPassword(!showPassword);

  const { mutate: register, isPending } = useRegister({
    onSuccess: (response: RegisterResponse) => {
      authLogin(response.token,
    "candidate",
    response.user.email);
      sessionStorage.setItem("role", "candidate");
      toast.success("Account created successfully! Welcome!", {});
      navigate("/app/onboarding", { replace: true });
    },
    onError: (error) => {
      setFormError(error.message || "An error occurred during registration");
      toast.error(error.message, { autoClose: 5000 });
    },
  });

  const onSubmit = (data: SignupInput) => {
    setFormError(null);
    register({
    ...data,
    password_confirmation: data.password,
  });
  };

  return (
    <Form
      onSubmit={onSubmit}
      schema={signupSchema}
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
              {...register("name")}
              label="Full Name"
              type={InputType.TEXT}
              placeholder="Enter your full name"
              required
              error={errors.name?.message}
              disabled={isPending}
              className="w-full"
            />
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
                placeholder="Create a strong password"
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
          </div>

          <Button
            type={ButtonType.SUBMIT}
            className="w-full bg-linear-to-l from-red-950 to-red-800 text-white hover:bg-red-900"
            disabled={isPending}
            text={isPending ? "Creating account..." : "Sign up"}
          />

          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/auth/signin"
              className="font-medium text-red-900 hover:text-red-700"
            >
              Sign in
            </Link>
          </p>
        </>
      )}
    </Form>
  );
};

export default SignupForm;
