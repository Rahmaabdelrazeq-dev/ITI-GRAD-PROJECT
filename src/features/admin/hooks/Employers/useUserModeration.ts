import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  banUserService,
  unbanUserService,
} from "../../../../lib/admin/usersService";
import { toast } from "react-toastify";

export const useUserModeration = () => {
  const queryClient = useQueryClient();

  const { mutate: banUser } = useMutation({
    mutationFn: ({ userId, reason }: { userId: string | number; reason: string }) =>
      banUserService(userId, reason),
    onSuccess: () => {
      toast.success("User banned successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const { mutate: unbanUser } = useMutation({
    mutationFn: (userId: string | number) => unbanUserService(userId),
    onSuccess: () => {
      toast.success("User unbanned successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return {
    banUser,
    unbanUser,
  };
};
