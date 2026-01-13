import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTrashedUsersService,
  restoreUserService,
  forceDeleteUserService,
} from "../../../../lib/admin/usersService";
import { toast } from "react-toastify";


export const useTrashedUsers = () => {
  const queryClient = useQueryClient();

  const trashedUsersQuery = useQuery({
    queryKey: ["users", "trashed"],
    queryFn: getTrashedUsersService,
    retry: false,
  });

  const { mutate: restoreUser } = useMutation({
    mutationFn: restoreUserService,
    onSuccess: () => {
      toast.success("User restored successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const { mutate: forceDeleteUser } = useMutation({
    mutationFn: forceDeleteUserService,
    onSuccess: () => {
      toast.success("User permanently deleted!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return {
    trashedUsers: trashedUsersQuery.data,
    trashedUsersLoading: trashedUsersQuery.isLoading,

    restoreUser,
    forceDeleteUser,
  };
};
