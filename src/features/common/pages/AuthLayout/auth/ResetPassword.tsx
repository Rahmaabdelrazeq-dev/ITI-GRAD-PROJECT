import { useEffect } from "react";
import { Button } from "../../../components/Button";
import { ButtonType } from "../../../../../enums/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Input } from "../../../components/Inputfield";
import { InputType } from "../../../../../enums/input";

import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from "../../../../../lib/schemas/reset-pass-schema";

import { useResetPasswordLogic } from "../../../hooks/auth/useResetPassword";

export const ResetPassword = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const { onSubmit, isLoading, isSuccess, data, error, isValidLink } =
    useResetPasswordLogic();

  /* ================= SUCCESS ================= */
  useEffect(() => {
    if (isSuccess && data?.message) {
      toast.success(data.message);

      setTimeout(() => {
        navigate("/auth/signin");
      }, 3000);
    }
  }, [isSuccess, data, navigate]);

  /* ================= ERROR ================= */
  useEffect(() => {
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as {
        response?: { data?: { message?: string } };
      };

      toast.error(
        axiosError.response?.data?.message ||
          "Something went wrong, please try again"
      );
    }
  }, [error]);

  const handleFormSubmit = (formData: ResetPasswordFormValues) => {
    console.log(formData);
    if (!isValidLink) {
      toast.error("Invalid or expired reset link");
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {" "}
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 space-y-6"
      >
        {" "}
        {/* Title */}{" "}
        <div className="text-center space-y-2">
          {" "}
          <h1 className="text-2xl font-bold text-gray-900">
            {" "}
            Reset Password{" "}
          </h1>{" "}
          <p className="text-gray-600 text-sm">
            {" "}
            Enter your new password below{" "}
          </p>{" "}
        </div>{" "}
        <Input
          label="New Password"
          type={InputType.PASSWORD}
          placeholder="Enter new password"
          error={errors.password?.message}
          registerProps={register("password")}
        />{" "}
        <Button
          type={ButtonType.SUBMIT}
          isLoading={isLoading || isSubmitting}
          disabled={isLoading || isSubmitting}
          className="w-full bg-gradient-to-r from-red-900 to-red-800 text-white"
        >
          {" "}
          {isLoading ? "Resetting password..." : "Reset Password"}{" "}
        </Button>{" "}
      </form>{" "}
    </div>
  );
};
