import { useMutation } from "@tanstack/react-query";
import { getUserInfo } from "../../../../lib/admin/profile";
import type { User, UseUserInfoOptions } from "../../../../type/admin/user-profile-info";

export const useUserInfo = (options?: UseUserInfoOptions) => {
  const mutation = useMutation<User, Error, number>({
    mutationFn: async (userId: number) => {
      const res = await getUserInfo(userId);
      return res.data;
    },
    onSuccess: (data) => {
      options?.onSuccess?.(data);
    },
    onError: (error) => {
      options?.onError?.(error);
    },
  });

  return {
    ...mutation,
    user: mutation.data ?? null,

    // aliases
    fetchUser: mutation.mutate,
    fetchUserAsync: mutation.mutateAsync,
  };
};
