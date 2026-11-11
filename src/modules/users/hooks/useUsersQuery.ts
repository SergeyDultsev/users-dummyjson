import { useDebounce, usePagination } from "@/shared";
import { useState } from "react";
import { DEFAULT_USERS_QUERY, type IUserQuery, useAllUsers } from "@modules/users";

export const useUsersQuery = () => {
    const pagination = usePagination();
    const [query, setQuery] = useState<IUserQuery>(DEFAULT_USERS_QUERY);

    const { data, isLoading, error } = useAllUsers(
        pagination.perPage,
        (pagination.page - 1) * pagination.perPage,
        query.search,
        query.sortBy
    );

    const updateQuery = (updQuery: Partial<IUserQuery>) => {
        setQuery(prevQuery => ({ ...prevQuery, ...updQuery }));
        pagination.handlePageChange(1);
    }

    const updateSearch = useDebounce((search: string) => {
        updateQuery({ search });
    })

    const totalPages = Math.ceil(
        (data?.total ?? 0) / pagination.perPage
    );

    return {
        data,
        isLoading,
        error,
        pagination,
        updateQuery,
        updateSearch,
        totalPages,
    }
}