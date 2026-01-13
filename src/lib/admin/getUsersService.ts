import api from "../../lib/axios";
import type {
  GetUsersResponse,
  EditUserPayload,
  EditUserResponse,
  DeleteUserResponse,
} from "../../type/users";

export interface PaginationParams {
  page?: number;
  per_page?: number;
}

export const getUsersService = async (
  page: number = 1,
  showTrashed: boolean = false,
  search: string = ""
): Promise<GetUsersResponse> => {
  const url = showTrashed
    ? "/dashboard/users/trashed"
    : "/dashboard/users?search=" + search;

  const response = await api.get<GetUsersResponse>(url, {
    params: { page, per_page: 50 },
  });

  return response.data;
};

export const editUserService = async (
  userId: number,
  data: EditUserPayload
): Promise<EditUserResponse> => {
  const res = await api.put<EditUserResponse>(
    `/dashboard/users/${userId}`,
    data
  );
  return res.data;
};

export const deleteUserService = async (
  userId: number
): Promise<DeleteUserResponse> => {
  const res = await api.delete<DeleteUserResponse>(
    `/dashboard/users/${userId}`
  );
  return res.data;
};

// Soft delete user
export const getTrashedUser = async (params?: PaginationParams) => {
  const res = await api.get("/dashboard/users/trashed", { params });
  return res.data;
};

export const restoreUser = async (id: number) => {
  const res = await api.post(`dashboard/users/${id}/restore`);
  return res.data;
};

export const forceDeleteUser = async (id: number) => {
  const res = await api.delete(`dashboard/users/${id}/force`);
  return res.data;
};
