// src/type/api.ts
export interface LoginPayload {
  email: string;
  password: string;
}

// RegisterPayload interface for user registration
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

// EmployerRegisterPayload interface for employer registration
export interface EmpRegisterPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  type: "employer";
}

// EmployerRegisterResponse interface for the response received after employer registration
export interface EmpRegisterResponse {
  status: string;
  message?: string;
  data:{
    user:{
      name: string;
      email: string;
      type: "employer";
      updated_at: string;
      created_at: string;
      id: number;
    },
    token: string;
  }
}

// EmployerLoginResponse interface for the response received after employer login
export interface EmpLoginResponse <UserType extends string>{
  status: string,
  message: string,
  data: {
    user: {
      id: number,
      name: string,
      email: string,
      type: UserType,
      avatar: null,
    },
    token: string,
  }
}
export type EmployerLoginResponse = EmpLoginResponse<"employer">;
export type AdminLoginResponse = EmpLoginResponse<"admin">;

// RegisterResponse interface for the response received after registration
export interface RegisterResponse {
  message: string,
  user: {
    id: number;
    name: string;
    email: string;
    type: "candidate";
    created_at: string;
    updated_at: string;
  }
  token: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
  message?: string;
}

// export interface ApiError {
//   message: string;
//   status?: number;
//   errors?: Record<string, string[]>;
// }
export interface ApiError extends Error {
  response?: {
    status: number;
    data: {
      message?: string;
      errors?: Record<string, string[]>;
    };
  };
}

export type EmpUseRegisterOptions = {
  onSuccess?: (data: EmpRegisterResponse) => void ;
  onError?: (error: { message: string; status?: number}) => void;
};

export type UseRegisterOptions = {
  onSuccess?: (data: RegisterResponse) => void;
  onError?: (error: { message: string; status?: number }) => void;
};

export type EmpUseLoginOptions<TResponse> = {
  onSuccess?: (data: TResponse) => void;
  onError?: (error: { message: string; status?: number }) => void;
};

export type UseLoginOptions = {
  onSuccess?: (data: LoginResponse) => void;
  onError?: (error: { message: string; status?: number }) => void;
};

export interface ForgotPasswordPayload {
  email: string;
};

export interface ForgotPasswordResponse {
  message: string;
};

export interface ResetPasswordPayload {
  email: string;
  token: string;
  password: string;
  password_confirmation: string;
}

export interface ResetPasswordResponse {
  message: string;
}