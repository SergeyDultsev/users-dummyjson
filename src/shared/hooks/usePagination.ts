import { useState } from "react";
import { DEFAULT_PER_PAGE, START_PAGE } from "@shared/api/api.config.ts";

export const usePagination = () => {
    const [page, setPage] = useState<number>(START_PAGE);
    const [perPage, setPerPage] = useState<number>(DEFAULT_PER_PAGE);

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
    };

    const handlePerPageChange = (newPerPage: number) => {
        setPerPage(newPerPage);
        setPage(START_PAGE);
    };

    const handleNext = (totalPages: number) => {
        setPage((page) => Math.min(page + 1, totalPages));
    };

    const handlePrev = () => {
        setPage((page) => Math.max(START_PAGE, page - 1));
    };

    return {
        page,
        perPage,
        handlePageChange,
        handlePerPageChange,
        handleNext,
        handlePrev,
    }
}