import * as React from "react";

import style from './UsersTable.module.scss';
import { useResizeColumns } from "@shared/utils/useResizeColumns.ts";
import {
    DEFAULT_WIDTHS_COLUMNS,
    MAX_COLUMN_WIDTH,
    MIN_COLUMN_WIDTH,
    USER_COLUMNS
} from "@components/users-table/config/users-table.config.ts";

interface IUsersTableProps {
    data: object[];
    onClick?: () => void;
}

export const UsersTable: React.FC<IUsersTableProps> = (
    {
        data,
        onClick,
    }) =>
{
    const { columnWidths, handleMouseDown } = useResizeColumns(
        DEFAULT_WIDTHS_COLUMNS,
        MAX_COLUMN_WIDTH,
        MIN_COLUMN_WIDTH
    );

    return (
        <table className={style.table}>
            <thead className={style['table-head']}>
            <tr>
                {USER_COLUMNS.map((col, idx) => (
                    <th
                        key={col.key}
                        className={style['table-header']}
                        style={{ width: columnWidths[idx] }}
                    >
                        {col.label}
                        <div
                            className={style['resize-handle']}
                            onMouseDown={handleMouseDown(idx)}
                        />
                    </th>
                ))}
            </tr>
            </thead>
            <tbody className={style['table-body']}>
                {data.map((item) => (
                    <tr
                        key={item.id}
                        className={style['table-row']}
                    >
                        {USER_COLUMNS.map((col, index) => (
                            <td
                                key={col.key}
                                className={style['table-cell']}
                                style={{ width: columnWidths[index] }}
                                onClick={() => onClick(item)}
                            >
                                {col.render(item)}
                                <div
                                    className={style['resize-handle']}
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