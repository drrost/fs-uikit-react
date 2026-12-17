import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Button } from "../../atoms/Button";
import { TransparentButtonVariant, } from "../../atoms/TransparentButton/TransparentButton";
import CanIcon from "../../../assets/icons/CanIcon";
import EditIcon from "../../../assets/icons/EditIcon";
import ChevronIcon from "../../../assets/icons/ChevronIcon";
import { EmptyState } from "../../molecules/EmptyState/EmptyState";
import { NoResultsFound } from "../../molecules/NoResultsFound";
import { Search } from "../../molecules/Search";
import { Table } from "../Table";
import { DeleteDialog } from './DeleteDialog';
import styles from "./CrudTable.module.css";
const rowActionButtons = {
    edit: {
        variant: TransparentButtonVariant.PRIMARY,
        icon: _jsx(EditIcon, { width: "16", height: "16" }),
    },
    delete: {
        variant: TransparentButtonVariant.DESTRUCTIVE,
        icon: _jsx(CanIcon, { width: "16", height: "16" }),
    },
    check: {
        icon: _jsx(ChevronIcon, { width: "16", height: "16" }),
    },
};
export function CrudTable({ data, getSearchText, searchPlaceholder, createLabel, emptyText, noResultsText = value => `Немає результатів за запитом “${value}”`, noResultsDescription = "Спробуйте змінити пошуковий термін.", loading = false, onCreate, createDialog: CreateDialogComponent, rowActions, deleteDialog: DeleteDialogComponent = DeleteDialog, deleteTitle = 'Видалити запис?', deleteMessage = 'Ви впевнені, що хочете видалити цей запис?', ...tableProps }) {
    const [query, setQuery] = useState("");
    const [createOpen, setCreateOpen] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const search = query.trim().toLocaleLowerCase();
    const filtered = data.filter(row => getSearchText(row).toLocaleLowerCase().includes(search));
    const tableRowActions = rowActions?.map(action => {
        if ('key' in action)
            return action;
        const { type, onClick } = action;
        return {
            key: type,
            ...rowActionButtons[type],
            onClick: type === 'delete'
                ? (record, index) => {
                    setDeleteTarget({ record, index, onConfirm: onClick });
                }
                : onClick,
        };
    });
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: styles.toolbar, children: [_jsx(Search, { className: styles.search, value: query, onChange: setQuery, placeholder: searchPlaceholder }), _jsx(Button, { title: createLabel, onClick: () => {
                            if (CreateDialogComponent) {
                                setCreateOpen(true);
                            }
                            else {
                                onCreate?.();
                            }
                        } })] }), loading ? (_jsx(Table, { ...tableProps, data: filtered, rowActions: tableRowActions, loading: true })) : data.length === 0 ? (_jsx(EmptyState, { text: emptyText })) : filtered.length === 0 ? (_jsx(NoResultsFound, { text: noResultsText(query), description: noResultsDescription })) : (_jsx(Table, { ...tableProps, data: filtered, rowActions: tableRowActions })), createOpen && CreateDialogComponent && (_jsx(CreateDialogComponent, { onClose: () => setCreateOpen(false) })), deleteTarget && (_jsx(DeleteDialogComponent, { title: typeof deleteTitle === 'function'
                    ? deleteTitle(deleteTarget.record) : deleteTitle, message: typeof deleteMessage === 'function'
                    ? deleteMessage(deleteTarget.record) : deleteMessage, onConfirm: () => {
                    deleteTarget.onConfirm(deleteTarget.record, deleteTarget.index);
                    setDeleteTarget(null);
                }, onClose: () => setDeleteTarget(null) }))] }));
}
