import type { IUsersResponse } from "@shared/interface/IUser.ts";

export const fetchUsers = async (
    limit: number,
    skip: number,
): Promise<IUsersResponse> => {
    const apiUrl = import.meta.env.VITE_API_URL;
    const params = new URLSearchParams();

    if (limit != null) params.set('limit', String(limit));
    if (skip != null) params.set('skip', String(skip));

    const url = `${apiUrl}users?${params.toString()}`;

    const response= await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return response.json();
}