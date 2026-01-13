import { useMutation } from "@tanstack/react-query";
import type {
  LoginPayload,
  LoginResponse,
  ApiError,
  EmployerLoginResponse,
  AdminLoginResponse,
} from "../../../../type/auth";
import { empLoginService, loginService } from "../../../../lib/auth";

type UserResponseMap = {
  candidate: LoginResponse;               
  employer: EmployerLoginResponse;             
  admin: AdminLoginResponse;              
};
type LoginOptions<TResponse> = {
  onSuccess?: (data: TResponse) => void;
  onError?: (error: { message: string; status?: number }) => void;
};

const loginServiceMap = {
  candidate: loginService,     
  employer: empLoginService,
  admin: empLoginService,
} as const;

export const useLogin = <T extends keyof UserResponseMap>(
  userType: T,
  options?: LoginOptions<UserResponseMap[T]>
) => {
  return useMutation<UserResponseMap[T], ApiError, LoginPayload>({
    mutationFn: (variables) => {
      return loginServiceMap[userType](
        variables
      ) as Promise<UserResponseMap[T]>;
    },

    onSuccess: (data) => {
      const token = "data" in data ? data.data.token : data.token;

      if (!token) {
        options?.onError?.({
          message: "No token received from the server.",
        });
        return;
      }

      const email =
        "data" in data
          ? data.data.user.email
          : data.user.email;

      sessionStorage.setItem("userEmail", email); 
      localStorage.setItem("userEmail" , email);

      options?.onSuccess?.(data);
    },

    onError: (error) => {
      const status = error.response?.status;
      const message =
        error.response?.data?.message ||
        (status === 401 && "Incorrect email or password.") ||
        (status === 404 && "Account not found.") ||
        error.message ||
        "A connection error occurred.";

      options?.onError?.({ message, status });
    },
  });
};
