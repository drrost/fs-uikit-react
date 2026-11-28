import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Label } from '../../../atoms/Label';
import { cn } from '../../../../utils/cn';
import { getColumnStyle } from '../getColumnStyle';
import { TableSortIndicator } from '../TableSortIndicator';
import styles from './TableHeader.module.css';
export function TableHeader({ columns, defaultAlign, sorters, onSort, }) {
    return (_jsx("div", { className: styles.header, children: columns.map(column => {
            const sortable = column.sortable;
            const sorter = sorters.find(item => item.columnKey === column.key);
            return (_jsxs("div", { className: cn(styles.headerCell, sortable && styles.headerCellSortable), style: getColumnStyle(column, defaultAlign), role: sortable ? 'button' : undefined, tabIndex: sortable ? 0 : undefined, onClick: () => sortable && onSort(column.key), onKeyDown: event => {
                    if (!sortable)
                        return;
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        onSort(column.key);
                    }
                }, children: [_jsx(Label, { className: styles.headerCellContent, text: column.title, bold: true }), sortable && (_jsx(TableSortIndicator, { order: sorter?.order, className: styles.sortIcon }))] }, column.key));
        }) }));
}
