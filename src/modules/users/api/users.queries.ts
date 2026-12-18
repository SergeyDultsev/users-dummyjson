import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { IUserFilters, IUserSort, IUsersResponse } from "@modules/users/interface/IUser.ts";
import { fetchUsers } from "@/modules/users/api/users.api.ts";

export const useAllUsers = (
    limit: number,
    skip: number,
    search: string = '',
    sortBy: IUserSort | null,
    filters: IUserFilters,
) => {
    return useQuery<IUsersResponse>({
        queryKey: ['users', { limit, skip, search, sortBy, filters,  }],
        queryFn: ({ signal }) => fetchUsers(
            limit,
            skip,
            search,
            sortBy,
            filters,
            signal
        ),
        placeholderData: keepPreviousData,
    });
}