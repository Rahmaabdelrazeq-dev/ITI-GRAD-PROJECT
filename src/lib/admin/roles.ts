import api from "../axios";

export const getRolePermission = async (roleId: string) => {
  const res = await api.get(
    roleId
      ? `dashboard/role-permissions?role_id=${roleId}`
      : "dashboard/role-permissions"
  );
  return res.data;
};

export const updateRolePermission = async (
  role_id: string,
  permissions: string[]
) => {
  const res = await api.post("dashboard/role-permissions", {
    role_id,
    permissions,
  });
  return res.data;
};

export const getUserAccess = async (userId: string) => {
  console.log("user id", userId);
  const res = await api.get(
    userId != ""
      ? `dashboard/user-access?user_id=${userId}`
      : "dashboard/user-access"
  );
  return res.data;
};

export const updateUserAccess = async (
  user_id: string,
  roles: string[],
  permissions: string[]
) => {
  const res = await api.post("dashboard/role-permissions", {
    user_id,
    roles,
    permissions,
  });
  return res.data;
};

export const getPermissions = async () => {
  const res = await api.get(`dashboard/permissions`);
  return res.data;
};

export const createPermission = async (name: string) => {
  const res = await api.post(`dashboard/permissions`, { name });
  return res.data;
};

export const updatePermission = async (id: number, name: string) => {
  const res = await api.put(`dashboard/permissions/${id}`, { name });
  return res.data;
};

export const deletePermission = async (id: number) => {
  const res = await api.delete(`dashboard/permissions/${id}`);
  return res.data;
};
