import { useQuery } from "@tanstack/react-query";
import type { IUser, IUsersResponse } from "@shared/interface/IUser.ts";
import { userKeys } from "@/features/users-table/api/user.key.ts";
import { fetchUserById, fetchUsers } from "@/features/users-table/api/user.service.ts";

export const useAllUsers = () => {
    return useQuery<IUsersResponse>({
        queryKey: userKeys.all,
        queryFn: fetchUsers,
    });
}

export const useUserById = (userId: number) => {
    return useQuery<IUser>({
        queryKey: userKeys.detail(userId),
        queryFn: () => fetchUserById(userId),
    });
}