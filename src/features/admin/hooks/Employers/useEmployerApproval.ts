import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { RejectPayload } from "../../../../type/admin/User";
import {
  approveUserService,
  rejectUserService,
  getRejectedUsersService,
  getUserRejectionHistoryService,
} from "../../../../lib/admin/usersService";
import { toast } from "react-toastify";


export const useEmployerApproval = (email?: string) => {
  const queryClient = useQueryClient();

  const rejectedUsersQuery = useQuery({
    queryKey: ["users", "rejected"],
    queryFn: getRejectedUsersService,
    retry: false,
  });

  const rejectionHistoryQuery = useQuery({
    queryKey: ["users", "rejection-history", email],
    queryFn: () =>
      email ? getUserRejectionHistoryService(email) : Promise.resolve(null),
    enabled: !!email,
  });

  const { mutate: approveUser } = useMutation({
    mutationFn: approveUserService,
    onSuccess: () => {
      toast.success("Employer approved successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const { mutate: rejectUser } = useMutation({
    mutationFn: ({ userId, reason }: RejectPayload) =>
      rejectUserService(userId, reason),
    onSuccess: () => {
      toast.success("Employer rejected successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return {
    approveUser,
    rejectUser,

    rejectedUsers: rejectedUsersQuery.data,
    rejectionHistory: rejectionHistoryQuery.data,
  };
};
