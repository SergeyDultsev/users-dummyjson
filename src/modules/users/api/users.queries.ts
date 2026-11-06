import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { IUsersResponse } from "@modules/users/interface/IUser.ts";
import { fetchUsers } from "@/modules/users/api/users.api.ts";

export const useAllUsers = (
    limit: number,
    skip: number,
    search: string = '',
) => {
    return useQuery<IUsersResponse>({
        queryKey: ['users', { limit, skip, search }],
        queryFn: () => fetchUsers(
            limit,
            skip,
            search,
        ),
        placeholderData: keepPreviousData,
    });
}