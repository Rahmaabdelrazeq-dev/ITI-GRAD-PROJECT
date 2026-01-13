import type {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
  EmpRegisterPayload,
  EmpRegisterResponse,
  ForgotPasswordPayload,
  ForgotPasswordResponse,
  ResetPasswordPayload,
  ResetPasswordResponse,
} from "../type/auth";
import api from "./axios";

export const registerService = async (
  data: RegisterPayload
): Promise<RegisterResponse> => {
  const res = await api.post<RegisterResponse>(
    "/auth/candidate/register",
    data
  );
  return res.data;
};

export const empRegisterService = async (
  data: EmpRegisterPayload
): Promise<EmpRegisterResponse> => {
  const res = await api.post<EmpRegisterResponse>(
    "/dashboard/auth/register",
    data
  );
  return res.data;
};

export const empLoginService = async<TResponse>(
  data: LoginPayload
): Promise<TResponse> => {
  const res = await api.post<TResponse>("/dashboard/auth/login",
    data
  );
  return res.data;
};


export const loginService = async (
  data: LoginPayload
): Promise<LoginResponse> => {
  const res = await api.post<LoginResponse>("/auth/candidate/login", data);
  return res.data;
};

export const forgotPasswordService = async (
  payload: ForgotPasswordPayload
): Promise<ForgotPasswordResponse> => {
  const { data } = await api.post<ForgotPasswordResponse>(
    "/auth/candidate/forgot-password",
    payload,
    {
      headers: {
        "app-source": "HIVE",
      },
    }
  );

  return data;
};

export const forgotPasswordEmpService = async (
  payload: ForgotPasswordPayload
): Promise<ForgotPasswordResponse> => {
  const { data } = await api.post<ForgotPasswordResponse>(
    "/dashboard/auth/forgot-password",
    payload,
    {
      headers: {
        "app-source": "HIVE",
      },
    }
  );

  return data;
};

export const resetPasswordService = async (
  payload: ResetPasswordPayload
): Promise<ResetPasswordResponse> => {
  const { data } = await api.post(
    "/auth/candidate/reset-password",
    payload,
  );

  return data;
};

export const resetPasswordEmpService = async (
  payload: ResetPasswordPayload
): Promise<ResetPasswordResponse> => {
  const { data } = await api.post(
    "/dashboard/auth/reset-password",
    payload,
  );

  return data;
};

export const getProfileService = async () => {
  const res = await api.get("/auth/profile");
  return res.data;
};
