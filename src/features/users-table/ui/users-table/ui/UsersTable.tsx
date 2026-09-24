import styles from './UsersTable.module.scss';
import { useResizeColumns } from "@shared/hooks/useResizeColumns.ts";
import {
    MAX_COLUMN_WIDTH,
    MIN_COLUMN_WIDTH,
    USER_COLUMNS
} from "@/features/users-table/ui/users-table/config/users-table.config.ts";

import type { IUser } from "@shared/interface/IUser.ts";

interface IUsersTableProps {
    data: IUser[];
    onClick?: (user: IUser) => void;
}

export const UsersTable: React.FC<IUsersTableProps> = (
    {
        data,
        onClick,
    }) =>
{

    const columns: number[] = USER_COLUMNS.map((column) => {
        return column.widthColumn;
    })

    const { columnWidths, handleMouseDown } = useResizeColumns(
        columns,
        MAX_COLUMN_WIDTH,
        MIN_COLUMN_WIDTH
    );

    return (
        <table className={styles['table']}>
            <thead className={styles['table-head']}>
                <tr>
                    {USER_COLUMNS.map((col, idx) => (
                        <th
                            key={col.key}
                            className={styles['table-header']}
                            style={{ width: columnWidths[idx] }}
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
                        onClick={() => onClick?.(user)}
                    >
                        {USER_COLUMNS.map((col, index) => (
                            <td
                                key={col.key}
                                className={styles['table-cell']}
                                style={{ width: columnWidths[index] }}
                            >
                                {col.render(user)}
                                <div
                                    className={styles['resize-handle']}
                                    onMouseDown={handleMouseDown(index)}
                                />
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default UsersTable;