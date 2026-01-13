import { useMutation } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import { forgotPasswordService ,  forgotPasswordEmpService,} from "../../../../lib/auth";
import type { ForgotPasswordPayload } from "../../../../type/auth";

export const useForgotPassword = () => {
  const location = useLocation();
  const isEmployer = location.pathname.includes("employer");
  return useMutation({
    mutationFn: (payload: ForgotPasswordPayload) =>
      isEmployer
        ? forgotPasswordEmpService(payload)
        : forgotPasswordService(payload),
  });
};
