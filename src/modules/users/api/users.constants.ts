import type { IUserQuery } from "@modules/users";

export const DEFAULT_USERS_QUERY: IUserQuery = {
    search: '',
    sortBy: null,
    filters: {
        gender: null,
        role: null,
    }
};