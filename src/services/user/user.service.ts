import type { IUser, IUsersResponse } from "@shared/interface/IUser.ts";

export const fetchUsers = async (): Promise<IUsersResponse> => {
    const apiUrl = import.meta.env.VITE_API_URL;
    const url = `${apiUrl}/users`;

    const response= await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return response.json();
}

export const fetchUserById = async (id: number): Promise<IUser> => {
    const apiUrl = import.meta.env.VITE_API_URL;
    const url = `${apiUrl}/users/${id}`;

    const response= await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return response.json();
}