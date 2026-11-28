import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import SortingIcon from '../../../../assets/icons/SortingIcon';
import { cn } from '../../../../utils/cn';
import styles from './TableSortIndicator.module.css';
export function TableSortIndicator({ order, className, }) {
    return (_jsxs("div", { className: cn(styles.indicator, className), children: [_jsx(SortingIcon, { className: cn(styles.arrow, order === 'ascend' && styles.active) }), _jsx(SortingIcon, { className: cn(styles.arrow, styles.descending, order === 'descend' && styles.active) })] }));
}
