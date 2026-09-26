import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { IUsersResponse } from "@shared/interface/IUser.ts";
import { fetchUsers } from "@/features/users/api/users.api.ts";

export const useAllUsers = (
    limit: number,
    skip: number,
) => {
    return useQuery<IUsersResponse>({
        queryKey: ['users', { limit, skip }],
        queryFn: () => fetchUsers(
            limit,
            skip,
        ),
        placeholderData: keepPreviousData,
    });
}