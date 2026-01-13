import { Input } from "../../../components/Inputfield";
import { Button } from "../../../components//Button";
import { InputType } from "../../../../../enums/input";
import { ButtonType } from "../../../../../enums/button";
import { useForgotPassword } from "../../../hooks/auth/useForgetPassword";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from "../../../../../lib/schemas/forget-pass-schema";
import { useNavigate } from "react-router";

export const ForgotPassword = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const {
    mutate: forgotPassword,
    isPending,
  } = useForgotPassword();

    const onSubmit = (formData: ForgotPasswordFormValues) => {
    forgotPassword(formData, {
      onSuccess: (data) => {
        toast.success(data.message);
        setTimeout(() => {
        navigate("/auth/signin");
      }, 3000);
      },
      onError: (error: any) => {
        toast.error(
          error?.response?.data?.message ||
            "Something went wrong, please try again"
        );
      },
    });
  };

  const isLoading = isPending || isSubmitting;

  return (
    <div className="w-full max-w-md mx-auto">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 space-y-6"
      >
        {/* Title */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-gray-900">
            Forget Password
          </h1>
          <p className="text-gray-600 text-sm">
            Enter your email to receive a password reset link
          </p>
        </div>

        {/* Email Input */}
        <Input
          label="Email"
          type={InputType.EMAIL}
          placeholder="Enter your email"
          error={errors.email?.message}
          registerProps={register("email")}
        />

        {/* Submit Button */}
        <Button
          type={ButtonType.SUBMIT}
          isLoading={isLoading}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-red-900 to-red-800 text-white"
        >
          {isLoading ? "Sending reset link..." : "Send reset link"}
        </Button>
      </form>
    </div>
  );
};