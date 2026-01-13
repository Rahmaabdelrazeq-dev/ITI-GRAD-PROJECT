import { useMutation } from "@tanstack/react-query";
import { empRegisterService } from "../../../../lib/auth";
import type {
  EmpRegisterPayload,
  EmpRegisterResponse,
  ApiError,
  EmpUseRegisterOptions,
} from "../../../../type/auth";

export const useEmpRegister = (options?: EmpUseRegisterOptions) => {
  return useMutation<EmpRegisterResponse, ApiError, EmpRegisterPayload>({
    mutationFn: empRegisterService,

    onSuccess: (data) => {
      if (data?.data?.token) {
        const email = data.data.user?.email || "";
        if (email) {
          sessionStorage.setItem("userEmail", email) ;
          localStorage.setItem("userEmail" , email);
        }
        options?.onSuccess?.(data);
      } else {
        options?.onError?.({
          message: "No token received from the server. Please try again.",
        });
      }
    },

    onError: (error) => {
      if (error.response) {
        const status = error.response.status;
        let message = "An error occurred. Please try again.";

        if (status === 401) {
          message = "Invalid credentials. Please check your input.";
        } else if (status === 422 && error.response.data?.errors) {
          const errors = error.response.data.errors;
          const firstError = Object.values(errors)[0][0] as string;
          message = firstError;
        } else if (status === 404) {
          message = "Service is currently unavailable. Please try later.";
        } else if (error.response.data?.message) {
          message = error.response.data.message;
        }

        options?.onError?.({
          message,
          status,
        });
      } else {
        options?.onError?.({
          message:
            error.message ||
            "Failed to connect to the server. Please try again later.",
        });
      }
    },
  });
};
