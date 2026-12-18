import { type FC, useMemo } from "react";

import {UIDownIcon, UIUpIcon, UISortIcon, UILoader} from "@/shared";
import { useResizeColumns } from "@modules/users/components/users-table/hooks/useResizeColumns.ts";
import {
    MIN_COLUMN_WIDTH,
    USER_COLUMNS
} from "@/modules/users/components/users-table/config/users-table.config.ts";
import { ErrorMessage, type IUser, type IUserSort } from "@modules/users";

import styles from './UsersTable.module.scss';

interface IUsersTableProps {
    data: IUser[];
    errorMessage?: string;
    isLoading?: boolean;
    sortBy: IUserSort | null;
    onSortChange: (sort: IUserSort | null) => void;
    showUser?: (user: IUser) => void;
    refetchUser: () => void;
}

export const UsersTable: FC<IUsersTableProps> = (
    {
        data,
        errorMessage,
        isLoading,
        sortBy,
        onSortChange,
        showUser,
        refetchUser,
    }) =>
{
    const initialWidths = useMemo(
        () => USER_COLUMNS.map(column => column.widthColumn),
        []
    );

    const { columnWidths, handleMouseDown } = useResizeColumns(
        initialWidths,
        MIN_COLUMN_WIDTH,
        'users-columns-width',
    );

    const toggleSort = (key: IUserSort['field']) => {
        let next: IUserSort | null;

        if (sortBy?.field !== key) {
            next = { field: key, order: 'desc' };
        } else if (sortBy?.order === 'desc') {
            next = { field: key, order: 'asc' };
        } else {
            next = null;
        }

        onSortChange(next);
    };

    const getSortIcon = (field: IUserSort['field']) => {
        if (sortBy?.field !== field) return <UISortIcon />;
        return sortBy.order === 'asc' ? <UIUpIcon /> : <UIDownIcon />;
    };

    if (isLoading) {
        return (
            <section className={'container'}>
                <UILoader />
            </section>
        );
    }

    if (errorMessage) {
        return (
            <ErrorMessage
                errorMessage={errorMessage}
                refetchUser={refetchUser}
            />
        );
    }

    if (data.length === 0) {
        return (
            <ErrorMessage
                errorMessage={'Пусто'}
                refetchUser={refetchUser}
            />
        );
    }

    return (
        <div className={styles['table-wrapper']}>
            <table className={styles['table']}>

                <colgroup>
                    {USER_COLUMNS.map((col, idx) => (
                        <col
                            key={col.key}
                            style={{
                                width: `${columnWidths[idx]}px`,
                            }}
                        />
                    ))}
                    <col /> {/* заполнитель: забирает остаток */}
                </colgroup>

                <thead className={styles['table-head']}>
                    <tr>
                        {USER_COLUMNS.map((col, idx) => (
                            <th
                                key={col.key}
                                scope="col"
                                className={styles['table-header']}
                            >
                                {col.sortField ? (
                                    <button
                                        className={styles['table-header__label']}
                                        type="button"
                                        onClick={() => col.sortField && toggleSort(col.sortField)}
                                        aria-label={`Сортировать по ${col.label}`}
                                    >
                                        {col.label} {getSortIcon(col.sortField)}
                                    </button>
                                ) : (
                                    <div className={styles['table-header__label']}>
                                        {col.label}
                                    </div>
                                )}

                                <div
                                    className={styles['resize-handle']}
                                    onMouseDown={handleMouseDown(idx)}
                                />
                            </th>
                        ))}
                        <th aria-hidden className={styles['table-header']} /> {/* заполнитель: забирает остаток */}
                    </tr>
                </thead>

                <tbody className={styles['table-body']}>
                    {data.map((user) => (
                        <tr
                            key={user.id}
                            className={styles['table-row']}
                            onClick={() => showUser?.(user)}
                        >
                            {USER_COLUMNS.map((col) => (
                                <td key={col.key} className={styles['table-cell']}>
                                    {col.render(user)}
                                </td>
                            ))}
                            <td aria-hidden className={styles['table-cell']} /> {/* заполнитель: забирает остаток */}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};