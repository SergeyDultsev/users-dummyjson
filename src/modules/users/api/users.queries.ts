import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type {IUserSort, IUsersResponse} from "@modules/users/interface/IUser.ts";
import { fetchUsers } from "@/modules/users/api/users.api.ts";

export const useAllUsers = (
    limit: number,
    skip: number,
    search: string = '',
    sortBy: IUserSort[] = []
) => {
    return useQuery<IUsersResponse>({
        queryKey: ['users', { limit, skip, search, sortBy }],
        queryFn: () => fetchUsers(
            limit,
            skip,
            search,
            sortBy
        ),
        placeholderData: keepPreviousData,
    });
}