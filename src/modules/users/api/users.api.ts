import type { IUserSort, IUserFilters, IUsersResponse } from "@modules/users/interface/IUser.ts";

export const fetchUsers = async (
    limit: number,
    skip: number,
    search: string,
    sortBy: IUserSort | null,
    filters: IUserFilters,
    signal: AbortSignal,
): Promise<IUsersResponse> => {
    const apiUrl = import.meta.env.VITE_API_URL;
    const params = new URLSearchParams();

    if (limit != null) params.set('limit', String(limit));
    if (skip != null) params.set('skip', String(skip));
    if (sortBy != null) {
        params.set('sortBy', String(sortBy.field));
        params.set('order', String(sortBy.order));
    }

    const activeFilter =  Object.entries(filters).find(
        ([, value]) => value !== '' && value !== null
    );

    let endpoint = 'users';

    const hasSearch= search.trim().length > 0;

    if (hasSearch) {
        endpoint = 'users/search';
        params.set('q', search.trim());
    }

    if (activeFilter) {
        endpoint = 'users/filter';

        params.set('key', activeFilter[0]);
        params.set('value', activeFilter[1]);
    }

    const url = `${apiUrl}${endpoint}?${params.toString()}`;

    const response= await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        signal,
    })

    if (!response.ok) {
        throw new Error(`HTTP ошибка! статус: ${response.status} ${response.statusText}`);
    }

    return response.json();
}