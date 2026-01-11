import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useRef, useState } from 'react';
import './Table.module.css';
import { Label } from "../../atoms/Label";
import { Button } from "../../atoms/Button";
import { ButtonVariant } from "../../atoms/Button/Button";
import CanIcon from "../../../assets/icons/CanIcon";
import ChevronIcon from "../../../assets/icons/ChevronIcon";
import { StatusTag } from "../../molecules/StatusTag";
import { StatusTagType } from "../../molecules/StatusTag/StatusTag";
/**
 * Table component for displaying tabular data with advanced features
 */
export const Table = ({ data, columns, sticky = false, cellConfig = {
    defaultAlign: 'left'
}, enableVirtualization = false, enablePagination = false, enableDragAndDrop = false, rowActions, initialSorters = [], paginationConfig = {
    pageSize: 10,
    pageSizeOptions: [10, 20, 50, 100],
    showSizeChanger: false
}, onClick, onSort, onFilter, onPageChange, onRowOrderChange, className = '', ...props }) => {
    const baseClass = 'fs-table';
    const tableRef = useRef(null);
    // State for pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(paginationConfig.pageSize);
    // State for sorting
    const [sorters, setSorters] = useState(initialSorters);
    // State for filtering
    const [filters, setFilters] = useState({});
    // State for virtualization
    const [visibleRange, setVisibleRange] = useState({ start: 0, end: 0 });
    // State for row hover
    const [hoveredRowIndex, setHoveredRowIndex] = useState(null);
    // Calculate visible data based on pagination and virtualization
    const getVisibleData = useCallback(() => {
        let visibleData = [...data];
        // Apply filters if any
        if (Object.keys(filters).length > 0) {
            // Simple filtering implementation
            visibleData = visibleData.filter(item => {
                return Object.entries(filters).every(([key, value]) => {
                    if (!value)
                        return true;
                    const itemValue = item[key];
                    return String(itemValue).toLowerCase().includes(String(value).toLowerCase());
                });
            });
        }
        // Apply sorting if any
        if (sorters.length > 0) {
            // Simple sorting implementation
            visibleData.sort((a, b) => {
                for (const sorter of sorters) {
                    const { columnKey, order } = sorter;
                    const aValue = a[columnKey];
                    const bValue = b[columnKey];
                    if (aValue === bValue)
                        continue;
                    const comparison = aValue > bValue ? 1 : -1;
                    return order === 'ascend' ? comparison : -comparison;
                }
                return 0;
            });
        }
        // Apply pagination if enabled
        if (enablePagination) {
            const start = (currentPage - 1) * pageSize;
            const end = start + pageSize;
            visibleData = visibleData.slice(start, end);
        }
        // Apply virtualization if enabled
        if (enableVirtualization) {
            visibleData = visibleData.slice(visibleRange.start, visibleRange.end);
        }
        return visibleData;
    }, [data, filters, sorters, currentPage, pageSize, enablePagination, enableVirtualization, visibleRange]);
    // Handle sorting
    const handleSort = (columnKey) => {
        const column = columns.find(col => col.key === columnKey);
        if (!column?.sortable)
            return;
        const currentSorter = sorters.find(s => s.columnKey === columnKey);
        let newSorters;
        if (!currentSorter) {
            // Add new sorter
            newSorters = [...sorters, { columnKey, order: 'ascend' }];
        }
        else if (currentSorter.order === 'ascend') {
            // Change to descend
            newSorters = sorters.map(s => s.columnKey === columnKey ? { ...s, order: 'descend' } : s);
        }
        else {
            // Remove sorter
            newSorters = sorters.filter(s => s.columnKey !== columnKey);
        }
        setSorters(newSorters);
        if (onSort) {
            onSort(newSorters.length === 1 ? [newSorters[0]] : newSorters);
        }
    };
    // Handle pagination
    const handlePageChange = (page, size = pageSize) => {
        setCurrentPage(page);
        if (size !== pageSize) {
            setPageSize(size);
        }
        if (onPageChange) {
            onPageChange(page, size);
        }
    };
    // Handle filtering
    const handleFilter = (columnKey, value) => {
        const newFilters = { ...filters, [columnKey]: value };
        setFilters(newFilters);
        if (onFilter) {
            onFilter(newFilters);
        }
    };
    // Handle row drag and drop
    const handleDragStart = (e, index) => {
        if (!enableDragAndDrop)
            return;
        e.dataTransfer.setData('text/plain', String(index));
    };
    const handleDragOver = (e) => {
        if (!enableDragAndDrop)
            return;
        e.preventDefault();
    };
    const handleDrop = (e, newIndex) => {
        if (!enableDragAndDrop)
            return;
        e.preventDefault();
        const oldIndex = Number(e.dataTransfer.getData('text/plain'));
        if (oldIndex === newIndex)
            return;
        if (onRowOrderChange) {
            onRowOrderChange(oldIndex, newIndex);
        }
    };
    // Handle cell click
    const handleCellClick = (record, rowIndex, columnKey) => {
        if (onClick) {
            onClick(record, rowIndex, {
                columnKey,
                value: record[columnKey]
            });
        }
    };
    // Update visible range for virtualization
    useEffect(() => {
        if (!enableVirtualization || !tableRef.current)
            return;
        const updateVisibleRange = () => {
            const tableRect = tableRef.current?.getBoundingClientRect();
            if (!tableRect)
                return;
            const rowHeight = 44; // As per requirements
            const visibleHeight = tableRect.height;
            const visibleRows = Math.ceil(visibleHeight / rowHeight);
            const scrollTop = tableRef.current?.scrollTop || 0;
            const startIndex = Math.floor(scrollTop / rowHeight);
            const endIndex = startIndex + visibleRows + 5; // Add buffer
            setVisibleRange({
                start: Math.max(0, startIndex),
                end: Math.min(data.length, endIndex)
            });
        };
        updateVisibleRange();
        const handleScroll = () => {
            updateVisibleRange();
        };
        tableRef.current.addEventListener('scroll', handleScroll);
        return () => {
            tableRef.current?.removeEventListener('scroll', handleScroll);
        };
    }, [enableVirtualization, data.length]);
    // Render table header
    const renderHeader = () => {
        const headerClasses = [
            `${baseClass}__header`,
            sticky ? `${baseClass}__header--sticky` : ''
        ].filter(Boolean).join(' ');
        return (_jsx("div", { className: headerClasses, children: _jsx("div", { className: `${baseClass}__row`, children: columns.map(column => {
                    const sortable = column.sortable;
                    const currentSorter = sorters.find(s => s.columnKey === column.key);
                    const sortOrder = currentSorter?.order;
                    const headerCellClasses = [
                        `${baseClass}__header-cell`,
                        sortable ? `${baseClass}__header-cell--sortable` : '',
                        sortOrder ? `${baseClass}__header-cell--${sortOrder}` : ''
                    ].filter(Boolean).join(' ');
                    const cellStyle = {
                        width: column.width,
                        textAlign: column.align || cellConfig.defaultAlign,
                        justifyContent: column.align === 'right' ? 'flex-end' : column.align === 'center' ? 'center' : 'flex-start'
                    };
                    return (_jsxs("div", { className: headerCellClasses, style: cellStyle, onClick: () => sortable && handleSort(column.key), children: [_jsx("span", { className: `${baseClass}__header-cell-content`, children: _jsx(Label, { text: column.title }) }), sortable && (_jsx("span", { className: `${baseClass}__sort-icon`, children: sortOrder === 'ascend' ? '↑' : sortOrder === 'descend' ? '↓' : '⇅' }))] }, column.key));
                }) }) }));
    };
    // Handle row action click
    const handleRowActionClick = (actionType, record, rowIndex) => {
        if (!rowActions)
            return;
        const action = rowActions.find(action => action.type === actionType);
        if (action) {
            action.onClick(record, rowIndex);
        }
    };
    // Render row actions
    const renderRowActions = (record, rowIndex) => {
        if (!rowActions || rowActions.length === 0 || hoveredRowIndex !== rowIndex)
            return null;
        return (_jsx("div", { className: `${baseClass}__row-actions`, children: rowActions.map(action => {
                let actionIcon = '';
                let actionTitle = '';
                if (action.type === 'edit') {
                    actionIcon = '✎';
                    actionTitle = 'Edit';
                    return (_jsx("button", { className: `${baseClass}__row-action ${baseClass}__row-action--${action.type}`, title: actionTitle, onClick: (e) => {
                            e.stopPropagation();
                            handleRowActionClick(action.type, record, rowIndex);
                        }, children: actionIcon }, action.type));
                }
                else if (action.type === 'delete') {
                    return (_jsx(Button, { variant: ButtonVariant.DESTRUCTIVE, className: `${baseClass}__row-action--delete`, icon: _jsx(CanIcon, { width: "16", height: "16" }), onClick: () => {
                            // e.stopPropagation();
                            handleRowActionClick(action.type, record, rowIndex);
                        } }, action.type));
                }
                else if (action.type === 'check') {
                    return (_jsx(Button, { className: `fs-table__row-action`, icon: _jsx(ChevronIcon, { width: "16", height: "16" }), onClick: () => {
                            // e.stopPropagation();
                            handleRowActionClick(action.type, record, rowIndex);
                        } }, action.type));
                }
                return null;
            }) }));
    };
    // Render table body
    const renderBody = () => {
        const visibleData = getVisibleData();
        if (visibleData.length === 0) {
            return (_jsx("div", { className: `${baseClass}__empty`, children: _jsx(Label, { text: "No data to display" }) }));
        }
        return (_jsx("div", { className: `${baseClass}__body`, children: visibleData.map((record, rowIndex) => {
                const rowClasses = [
                    `${baseClass}__row`,
                    enableDragAndDrop ? `${baseClass}__row--draggable` : '',
                    hoveredRowIndex === rowIndex ? `${baseClass}__row--hovered` : ''
                ].filter(Boolean).join(' ');
                return (_jsxs("div", { className: rowClasses, draggable: enableDragAndDrop, onDragStart: e => { handleDragStart(e, rowIndex); }, onDragOver: handleDragOver, onDrop: e => { handleDrop(e, rowIndex); }, onMouseEnter: () => { setHoveredRowIndex(rowIndex); }, onMouseLeave: () => { setHoveredRowIndex(null); }, children: [columns.map(column => {
                            const cellClasses = [
                                `${baseClass}__cell`
                            ].filter(Boolean).join(' ');
                            const cellStyle = {
                                width: column.width,
                                textAlign: column.align || cellConfig.defaultAlign,
                                justifyContent: column.align === 'right' ? 'flex-end' : column.align === 'center' ? 'center' : 'flex-start'
                            };
                            // Get the cell value
                            const value = record[column.key];
                            // Use custom render function if provided
                            const renderFunction = column.render;
                            const displayValue = renderFunction ? renderFunction(value, record, rowIndex) : value;
                            return (_jsx("div", { className: cellClasses, style: cellStyle, onClick: () => { handleCellClick(record, rowIndex, column.key); }, children: column.type === 'Status' ? ((() => {
                                    return _jsx(StatusTag, { text: String(displayValue.text), type: displayValue.type || StatusTagType.GRAY });
                                })()) : (_jsx(Label, { text: displayValue, truncate: true })) }, column.key));
                        }), renderRowActions(record, rowIndex)] }, rowIndex));
            }) }));
    };
    // Render pagination
    const renderPagination = () => {
        if (!enablePagination)
            return null;
        const totalPages = Math.ceil(data.length / pageSize);
        return (_jsxs("div", { className: `${baseClass}__pagination`, children: [_jsx("button", { className: `${baseClass}__pagination-button`, disabled: currentPage === 1, onClick: () => { handlePageChange(currentPage - 1); }, children: _jsx(Label, { text: "Previous" }) }), _jsx("span", { className: `${baseClass}__pagination-info`, children: _jsx(Label, { text: `Page ${currentPage} of ${totalPages}` }) }), _jsx("button", { className: `${baseClass}__pagination-button`, disabled: currentPage === totalPages, onClick: () => { handlePageChange(currentPage + 1); }, children: _jsx(Label, { text: "Next" }) }), paginationConfig.showSizeChanger && (_jsx("select", { className: `${baseClass}__pagination-size-changer`, value: pageSize, onChange: e => { handlePageChange(1, Number(e.target.value)); }, children: paginationConfig.pageSizeOptions?.map(size => (_jsxs("option", { value: size, children: [size, " / page"] }, size))) }))] }));
    };
    const tableClasses = [
        baseClass,
        className
    ].filter(Boolean).join(' ');
    return (_jsxs("div", { ref: tableRef, className: tableClasses, ...props, children: [renderHeader(), renderBody(), renderPagination()] }));
};
export default Table;
