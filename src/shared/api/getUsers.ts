import type { IUser } from "@shared/interface/IUser.ts";

interface IUsersResponse {
    users: IUser[];
    total: number;
    skip: number;
    limit: number;
}

export const fetchUsers = async () => {
    const apiUrl = import.meta.env.VITE_API_URL;
    const url = `${apiUrl}/users`;

    try {
        const response= await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })

        const responseData: IUsersResponse = await response.json();
        return responseData;
    } catch (e) {
        return null;
    }
}