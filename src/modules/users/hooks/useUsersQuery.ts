import { useDebounce, usePagination } from "@/shared";
import { useState } from "react";
import { DEFAULT_USERS_QUERY } from "@modules/users";
import { useAllUsers } from "@modules/users";
import type { IUserQuery } from "@modules/users";
import type { IUserFilters } from "@modules/users/interface/IUser.ts";
import { EMPTY_USER_FILTERS } from "@modules/users/api/users.constants.ts";

export const useUsersQuery = () => {
    const pagination = usePagination();
    const [query, setQuery] = useState<IUserQuery>(DEFAULT_USERS_QUERY);

    const { data, isLoading, error, refetch } = useAllUsers(
        pagination.perPage,
        (pagination.page - 1) * pagination.perPage,
        query.search,
        query.sortBy ?? null,
        query.filters,
    );

    const updateQuery = (updQuery: Partial<IUserQuery>) => {
        setQuery(prevQuery => ({
            ...prevQuery,
            ...updQuery,
        }));

        pagination.handlePageChange(1);
    };

    // API не поддерживает поиск вместе с фильтрацией
    // Непустой запрос сбрасывает фильтры, а выбор фильтров очистит поиск
    const updateSearch = useDebounce((search: string) => {
        const q = search.trim();
        updateQuery(q ?
            { search: q, filters: EMPTY_USER_FILTERS } :
            { search: '' });
    });

    const updateFilter = <T extends keyof IUserFilters>(
        key: T,
        value: IUserFilters[T]
    ) => {
        setQuery(prev => ({
            ...prev,
            filters: {
                ...prev.filters,
                gender: key === 'gender' ? (value as IUserFilters['gender']) : null,
                role: key === 'role' ? (value as IUserFilters['role']) : null,
            },
            search: '',
        }));

        pagination.handlePageChange(1);
    };

    const resetFilters = () => {
        setQuery(prev => ({
            ...prev,
            filters: {
                ...EMPTY_USER_FILTERS
            },
        }));

        pagination.handlePageChange(1);
    };

    const totalPages = Math.ceil(
        (data?.total ?? 0) / pagination.perPage
    );

    return {
        data,
        isLoading,
        error,
        refetch,
        pagination,
        sortBy: query.sortBy,
        filters: query.filters,
        search: query.search,
        updateQuery,
        updateSearch,
        updateFilter,
        resetFilters,
        totalPages,
    };
};