import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import { getUsersService } from "../../../../lib/admin/getUsersService";
import type {
  GetUsersResponse,
  UseUsersResult,
  User,
  UsersMeta,
  UsersQueryData,
} from "../../../../type/users";

export const useUsers = (showTrashed = false, search = ""): UseUsersResult => {
  const [page, setPage] = useState<number>(1);

  const queryKey = showTrashed
    ? ["users", "trashed", page, search]
    : ["users", page, search];

  const {
    data,
    isLoading,
    refetch: queryRefetch,
  } = useQuery<GetUsersResponse, Error, UsersQueryData>({
    queryKey,
    queryFn: () => getUsersService(page, showTrashed, search),
    placeholderData: keepPreviousData,
    select: (response) => ({
      users: response.data,
      meta: response.meta,
    }),
  });

  const refetch = async (): Promise<void> => {
    await queryRefetch();
  };

  return {
    users: data?.users ?? ([] as User[]),
    meta: data?.meta ?? (null as UsersMeta | null),
    loading: isLoading,
    page,
    setPage,
    refetch,
  };
};
