import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Input, InputType } from '../../../atoms/Input/Input';
import { Label } from '../../../atoms/Label';
import { TransparentButton, TransparentButtonVariant, } from '../../../atoms/TransparentButton/TransparentButton';
import ChevronIcon from '../../../../assets/icons/ChevronIcon';
import { cn } from '../../../../utils/cn';
import styles from './TablePagination.module.css';
export function TablePagination({ page, pageSize, totalPages, pageSizeOptions, showSizeChanger, empty, onPageChange, }) {
    return (_jsxs("div", { className: styles.pagination, children: [showSizeChanger && (_jsxs("div", { className: styles.paginationSizeChanger, children: [_jsx(Label, { text: "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0456\u0432 \u043D\u0430 \u0441\u0442\u043E\u0440\u0456\u043D\u0446\u0456:" }), _jsx("div", { className: styles.paginationSelect, children: _jsx(Input, { type: InputType.SELECT, value: String(pageSize), options: pageSizeOptions?.map(size => ({
                                value: String(size),
                                label: String(size),
                            })), disabled: empty, onChange: event => {
                                onPageChange(1, Number(event.target.value));
                            } }) })] })), _jsxs("div", { className: styles.pager, children: [_jsx(Label, { className: styles.paginationInfo, text: `Сторінка ${page} з ${totalPages}` }), _jsxs("div", { className: styles.paginationButtons, children: [_jsx(TransparentButton, { variant: TransparentButtonVariant.TERTIARY, className: cn(styles.paginationButton, styles.paginationPrevious), icon: _jsx(ChevronIcon, { width: "24", height: "24" }), disabled: page === 1, onClick: () => onPageChange(page - 1) }), _jsx(TransparentButton, { variant: TransparentButtonVariant.TERTIARY, className: styles.paginationButton, icon: _jsx(ChevronIcon, { width: "24", height: "24" }), disabled: page === totalPages, onClick: () => onPageChange(page + 1) })] })] })] }));
}
