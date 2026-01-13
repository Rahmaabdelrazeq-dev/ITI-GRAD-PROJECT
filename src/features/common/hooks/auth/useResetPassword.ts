import { useMutation } from "@tanstack/react-query";
import {resetPasswordService , resetPasswordEmpService,} from "../../../../lib/auth";
import type { ResetPasswordPayload } from "../../../../type/auth";
import { useSearchParams ,  useLocation} from "react-router-dom";
import type { ResetPasswordFormValues } from "../../../../lib/schemas/reset-pass-schema";

export const useResetPassword = () => {
  const location = useLocation();
  const isEmployer = location.pathname.includes("employer");
  return useMutation({
    mutationFn: (payload: ResetPasswordPayload) =>
      isEmployer
        ? resetPasswordEmpService(payload)
        : resetPasswordService(payload),
  });
};

export const useResetPasswordParams = () => {
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");
  const email = searchParams.get("email");

  return {
    token,
    email,
    isValid: Boolean(token && email),
  };
};

export const useResetPasswordLogic = () => {
  const { token, email, isValid } = useResetPasswordParams();
  const resetPasswordMutation = useResetPassword();

  const onSubmit = (values: ResetPasswordFormValues) => {
    if (!token || !email) return;

    resetPasswordMutation.mutate({
      email,
      token,
      password: values.password,
      password_confirmation: values.password,
    });
  };

  return {
    onSubmit,
    isValidLink: isValid,
    isLoading: resetPasswordMutation.isPending,
    isSuccess: resetPasswordMutation.isSuccess,
    error: resetPasswordMutation.error,
    data: resetPasswordMutation.data,
  };
};
