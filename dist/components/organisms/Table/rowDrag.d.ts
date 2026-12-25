import type { DragEvent } from 'react';
import type { TableProps } from './types';
type RowEvent = DragEvent<HTMLDivElement>;
type Options = Pick<TableProps, 'onRowDrop' | 'canDropRow' | 'onRowOrderChange'>;
export declare function createRowDrag(): {
    rowDrag: (target: unknown, targetIndex: number, { onRowDrop, canDropRow, onRowOrderChange, }: Options) => {
        draggable: boolean;
        onDragStart(event: RowEvent): void;
        onDragOver(event: RowEvent): void;
        onDragLeave(event: RowEvent): void;
        onDragEnd: () => void;
        onDrop(event: RowEvent): void;
    };
    finish: () => void;
};
export {};
