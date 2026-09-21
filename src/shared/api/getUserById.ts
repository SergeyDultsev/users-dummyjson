
export const fetchUserById = async (id: number) => {
    const apiUrl = import.meta.env.VITE_API_URL;
    const url = `${apiUrl}/users/${id}`;

    try {
        const response= await fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })

        return await response.json();
    } catch (e) {
        return null;
    }
}