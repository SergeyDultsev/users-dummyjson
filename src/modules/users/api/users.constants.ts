import type { IUserQuery } from "@modules/users";


export const EMPTY_USER_FILTERS = {
    gender: null,
    role: null,
}

export const DEFAULT_USERS_QUERY: IUserQuery = {
    search: '',
    sortBy: null,
    filters: EMPTY_USER_FILTERS
};