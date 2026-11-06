import type { IUsersResponse } from "@modules/users/interface/IUser.ts";

export const fetchUsers = async (
    limit: number,
    skip: number,
    search: string,
): Promise<IUsersResponse> => {
    const apiUrl = import.meta.env.VITE_API_URL;
    const params = new URLSearchParams();

    if (limit != null) params.set('limit', String(limit));
    if (skip != null) params.set('skip', String(skip));

    const hasSearch =  search.trim().length > 0;
    if (hasSearch) params.set('q', search.trim());

    const endpoint = hasSearch ? 'users/search' : 'users';
    const url = `${apiUrl}${endpoint}?${params.toString()}`;

    const response= await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    })

    if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.status} ${response.statusText}`);
    }

    return response.json();
}