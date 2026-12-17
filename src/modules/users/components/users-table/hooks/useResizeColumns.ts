import { useState, type MouseEvent as ReactMouseEvent, useRef, useEffect } from "react";

type tColumnIndex = number;

interface IResizeColumns {
    columnWidths: number[];
    handleMouseDown: (columnIndex: tColumnIndex) => (event: ReactMouseEvent<HTMLElement>) => void;
}

export const useResizeColumns = (
    DEFAULT_WIDTHS_COLUMNS: number[],
    MIN_COLUMN_WIDTH: number,
): IResizeColumns => {
    const [columnWidths, setColumnWidths] = useState<number[]>(
        () => [...DEFAULT_WIDTHS_COLUMNS]
    );

    const widthsRef = useRef(columnWidths);
    useEffect(() => {
        widthsRef.current = columnWidths;
    }, [columnWidths]);

    const handleMouseDown =
        (columnIndex: number) =>
            (event: ReactMouseEvent<HTMLElement>): void => {
                event.preventDefault();
                event.stopPropagation();

                const startX = event.clientX;
                const startWidth = widthsRef.current[columnIndex];

                document.body.style.userSelect = 'none';
                document.body.style.cursor = 'col-resize';

                const handleMouseMove = (moveEvent: MouseEvent): void => {
                    const delta = moveEvent.clientX - startX;
                    const newWidth = Math.max(
                        MIN_COLUMN_WIDTH,
                        startWidth + delta
                    );

                    setColumnWidths((prevWidths) => {
                        if (prevWidths[columnIndex] === newWidth) return prevWidths;
                        const newWidths = [...prevWidths];
                        newWidths[columnIndex] = newWidth;
                        return newWidths;
                    });
                };

                const handleMouseUp = (): void => {
                    document.removeEventListener('mousemove', handleMouseMove);
                    document.removeEventListener('mouseup', handleMouseUp);
                    document.body.style.userSelect = '';
                    document.body.style.cursor = '';
                };

                document.addEventListener('mousemove', handleMouseMove);
                document.addEventListener('mouseup', handleMouseUp);
            };

    return {
        columnWidths,
        handleMouseDown,
    };
};