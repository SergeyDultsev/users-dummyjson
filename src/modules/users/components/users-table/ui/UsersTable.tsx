import { useState } from "react";
import styles from './UsersTable.module.scss';
import { useResizeColumns } from "@/shared";
import {
    MAX_COLUMN_WIDTH,
    MIN_COLUMN_WIDTH,
    USER_COLUMNS
} from "@/modules/users/components/users-table/config/users-table.config.ts";
import type {IUser, IUserQuery, IUserSort} from "@modules/users";

interface IUsersTableProps {
    data: IUser[];
    showUser?: (user: IUser) => void;
    sortKeys?: (query: Partial<IUserQuery>) => void;
}

interface tUsersSort {
    key: string,
    sort: 'asc' | 'desc'
}

export const UsersTable: React.FC<IUsersTableProps> = (
    {
        data,
        showUser,
        sortKeys,
    }) =>
{
    const [sort, setSort] = useState<tUsersSort[]>([]);

    const columns: number[] = USER_COLUMNS.map((column) => {
        return column.widthColumn;
    })

    const { columnWidths, handleMouseDown } = useResizeColumns(
        columns,
        MAX_COLUMN_WIDTH,
        MIN_COLUMN_WIDTH
    );

    const toggleSort = (key: string) => {
        const existing = sort.find(item => item.key === key);
        let next: tUsersSort[];


        if (!existing) {
            next = [...sort, { key, sort: 'desc' }];
        } else if (existing.sort === 'desc') {
            next = sort.map(i => i.key === key ? { ...i, sort: 'asc' } : i);
        } else {
            next = sort.filter(i => i.key !== key);
        }

        setSort(next);
        sortKeys?.({
            sortBy: next.map(item => ({
                field: item.key as IUserSort['field'],
                order: item.sort,
            })),
        })
    }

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
                            className={styles['table-header']}
                            style={{ width: columnWidths[idx] }}
                            onClick={() => toggleSort(col.key)}
                        >
                            {col.label}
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