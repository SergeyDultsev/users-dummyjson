import { useState, type MouseEvent as ReactMouseEvent } from "react";

type tColumnIndex = number;

interface IResizeColumns {
    columnWidths: number[];
    handleMouseDown?: (columnIndex: tColumnIndex) => (event: ReactMouseEvent<HTMLElement>) => void;
}

export const useResizeColumns = (
    DEFAULT_WIDTHS_COLUMNS: number[],
    MAX_COLUMN_WIDTH: number,
    MIN_COLUMN_WIDTH: number,
): IResizeColumns => {
    const [columnWidths, setColumnWidths] = useState(DEFAULT_WIDTHS_COLUMNS);

    const handleMouseDown =
        (columnIndex: tColumnIndex) =>
        (event: ReactMouseEvent<HTMLElement>): void => {
            event.preventDefault();
            const x = event.clientX;
            const width = columnWidths[columnIndex];

            const handleMouseMove = (event: MouseEvent) => {
                const newWidth = Math.min(
                    MAX_COLUMN_WIDTH,
                    Math.max(MIN_COLUMN_WIDTH, width + (event.clientX - x))
                );

                setColumnWidths((prevWidths) => {
                    const newWidths = [...prevWidths];
                    newWidths[columnIndex] = newWidth;
                    return newWidths;
                });
            };

            const handleMouseUp = () => {
                document.removeEventListener('mousemove', handleMouseMove);
                document.removeEventListener('mouseup', handleMouseUp);
            };

            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
    };

    return {
        columnWidths,
        handleMouseDown,
    };
};