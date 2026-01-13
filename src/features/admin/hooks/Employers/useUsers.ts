import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getUsersService,
  createUserService,
  updateUserService,
  deleteUserService,
} from "../../../../lib/admin/usersService";
import { toast } from "react-toastify";
import axios from "axios";
import type { UpdateUserPayload } from "../../../../type/admin/User";

export const useUsers = () => {
  const queryClient = useQueryClient();
  const usersQuery = useQuery({
    queryKey: ["users"],
    queryFn: getUsersService,
    retry: false,
  });

  const { mutate: createUser } = useMutation({
    mutationFn: createUserService,
    onSuccess: () => {
      toast.success("User created successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Failed to create user");
      }
    },
  });

  const { mutate: updateUser } = useMutation({
    mutationFn: ({ userId, payload }: { userId: string | number; payload: UpdateUserPayload }) =>
      updateUserService(userId, payload),
    onSuccess: () => {
      toast.success("User updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const { mutate: deleteUser } = useMutation({
    mutationFn: deleteUserService,
    onSuccess: () => {
      toast.success("User deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return {
    users: usersQuery.data,
    usersLoading: usersQuery.isLoading,

    createUser,
    updateUser,
    deleteUser,
  };
};
