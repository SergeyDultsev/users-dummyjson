import { useQuery } from "@tanstack/react-query";
import type { IUser, IUsersResponse } from "@shared/interface/IUser.ts";
import { userKeys } from "@/services/user/user.key.ts";
import { fetchUserById, fetchUsers } from "@/services/user/user.service.ts";

export const useAllUsers = () => {
    return useQuery<IUsersResponse>({
        queryKey: userKeys.all,
        queryFn: fetchUsers,
    });
}

export const useGetUsers = (userId: number) => {
    return useQuery<IUser>({
        queryKey: userKeys.default(userId),
        queryFn: () => fetchUserById(userId),
    });
}