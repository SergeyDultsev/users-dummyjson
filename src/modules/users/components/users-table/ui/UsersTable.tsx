import { type FC, useMemo } from "react";
import styles from './UsersTable.module.scss';
import { UIDownIcon, UIUpIcon, UISortIcon, useResizeColumns } from "@/shared";
import {
    MAX_COLUMN_WIDTH,
    MIN_COLUMN_WIDTH,
    USER_COLUMNS
} from "@/modules/users/components/users-table/config/users-table.config.ts";
import type { IUser, IUserSort } from "@modules/users";


interface IUsersTableProps {
    data: IUser[];
    sortBy: IUserSort | null;
    onSortChange: (sort: IUserSort | null) => void;
    showUser?: (user: IUser) => void;
}

export const UsersTable: FC<IUsersTableProps> = (
    {
        data,
        sortBy,
        onSortChange,
        showUser,
    }) =>
{
    const columns= useMemo(
        () => USER_COLUMNS.map(column => column.widthColumn),
        []
    );

    const { columnWidths, handleMouseDown } = useResizeColumns(
        columns,
        MAX_COLUMN_WIDTH,
        MIN_COLUMN_WIDTH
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
    }

    const getSortIcon = (field: IUserSort['field']) => {
        if (sortBy?.field !== field) return <UISortIcon />;
        return sortBy.order === 'asc' ? <UIUpIcon /> : <UIDownIcon />;
    };

    if (data.length === 0) {
        return (
            <div className={styles['table-message']}>
                Пусто
            </div>
        );
    }

    return (
        <table className={styles['table']}>
            <thead className={styles['table-head']}>
                <tr>
                    {USER_COLUMNS.map((col, idx) => (
                        <th
                            key={col.key}
                            scope="col"
                            style={{ width: columnWidths[idx] }}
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
                </tr>
            </thead>
            <tbody className={styles['table-body']}>
                {data.map((user) => (
                    <tr
                        key={user.id}
                        className={styles['table-row']}
                        onClick={() => showUser?.(user)}
                    >
                        {USER_COLUMNS.map((col, index) => (
                            <td
                                key={col.key}
                                className={styles['table-cell']}
                                style={{ width: columnWidths[index] }}
                            >
                                {col.render(user)}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default UsersTable;