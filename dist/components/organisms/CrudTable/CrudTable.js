import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { Button } from "../../atoms/Button";
import { EmptyState } from "../../molecules/EmptyState/EmptyState";
import { NoResultsFound } from "../../molecules/NoResultsFound";
import { Search } from "../../molecules/Search";
import { Table } from "../Table";
import styles from "./CrudTable.module.css";
export function CrudTable({ data, getSearchText, searchPlaceholder, createLabel, emptyText, noResultsText = value => `Немає результатів за запитом “${value}”`, noResultsDescription = "Спробуйте змінити пошуковий термін.", loading = false, onCreate, ...tableProps }) {
    const [query, setQuery] = useState("");
    const search = query.trim().toLocaleLowerCase();
    const filtered = data.filter(row => getSearchText(row).toLocaleLowerCase().includes(search));
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: styles.toolbar, children: [_jsx(Search, { className: styles.search, value: query, onChange: setQuery, placeholder: searchPlaceholder }), _jsx(Button, { title: createLabel, onClick: onCreate })] }), loading ? (_jsx("div", { className: styles.loading, role: "status", "aria-busy": "true", children: _jsx("svg", { className: styles.spinner, viewBox: "0 0 84 84", "aria-hidden": "true", children: _jsx("path", { d: "M42 2a40 40 0 0 1 40 40", fill: "none", stroke: "currentColor", strokeWidth: "4" }) }) })) : data.length === 0 ? (_jsx(EmptyState, { text: emptyText })) : filtered.length === 0 ? (_jsx(NoResultsFound, { text: noResultsText(query), description: noResultsDescription })) : (_jsx(Table, { ...tableProps, data: filtered }))] }));
}
