import React, {useCallback, useEffect, useRef, useState} from 'react';
import './Table.module.css';
import {Label} from "../../atoms/Label";
import {Button} from "../../atoms/Button";
import {ButtonVariant} from "../../atoms/Button/Button";
import CanIcon from "../../../assets/icons/CanIcon";
import ChevronIcon from "../../../assets/icons/ChevronIcon";
import {StatusTag} from "../../molecules/StatusTag";
import {StatusTagType} from "../../molecules/StatusTag/StatusTag";

export interface SorterResult {
  columnKey: string;
  order: 'ascend' | 'descend';
}

export interface TableColumn {
  /**
   * Unique key for the column
   */
  key: string;
  /**
   * Display title for the column
   */
  title: string;
  /**
   * Width of the column (px, %, rem, or "auto")
   */
  width?: string | number;
  /**
   * Horizontal alignment of the column content
   */
  align?: 'left' | 'center' | 'right';
  /**
   * Whether the column is sortable
   */
  sortable?: boolean;
  /**
   * Whether the column is filterable
   */
  filterable?: boolean;
  /**
   * Type of the column
   */
  type?: 'Status';
  /**
   * Custom render function for the cell
   */
  render?: (text: any, record: any, index: number) => any;
}

export type RowActionType = 'edit' | 'delete' | 'check';

export interface RowAction {
  /**
   * Type of the action
   */
  type: RowActionType;

  /**
   * Handler for the action
   */
  onClick: (record: any, index: number) => void;
}

export interface TableProps {
  /**
   * Data to be displayed in the table
   */
  data: any[];

  /**
   * Column configuration
   */
  columns: TableColumn[];

  /**
   * Whether the header should be sticky
   */
  sticky?: boolean;

  /**
   * Cell configuration
   */
  cellConfig?: {
    defaultAlign?: 'left' | 'center' | 'right';
  };

  /**
   * Whether to enable virtualization for large datasets
   */
  enableVirtualization?: boolean;

  /**
   * Whether to enable pagination
   */
  enablePagination?: boolean;

  /**
   * Whether to enable drag and drop for rows
   */
  enableDragAndDrop?: boolean;

  /**
   * Row actions configuration
   */
  rowActions?: RowAction[];

  /**
   * Initial sorters configuration
   */
  initialSorters?: SorterResult[];

  /**
   * Pagination configuration
   */
  paginationConfig?: {
    pageSize: number;
    pageSizeOptions?: number[];
    showSizeChanger?: boolean;
  };

  /**
   * Click handler for table cells
   */
  onClick?: (record: any, index: number, cellInfo?: {
    columnKey: string,
    value: any
  }) => void;

  /**
   * Sort handler
   */
  onSort?: (sorter: SorterResult[]) => void;

  /**
   * Filter handler
   */
  onFilter?: (filters: Record<string, any>) => void;

  /**
   * Page change handler
   */
  onPageChange?: (page: number, pageSize: number) => void;

  /**
   * Row order change handler
   */
  onRowOrderChange?: (oldIndex: number, newIndex: number) => void;

  /**
   * Additional class name
   */
  className?: string;
}

/**
 * Table component for displaying tabular data with advanced features
 */
export const Table = ({
  data,
  columns,
  sticky = false,
  cellConfig = {
    defaultAlign: 'left'
  },
  enableVirtualization = false,
  enablePagination = false,
  enableDragAndDrop = false,
  rowActions,
  initialSorters = [],
  paginationConfig = {
    pageSize: 10,
    pageSizeOptions: [10, 20, 50, 100],
    showSizeChanger: false
  },
  onClick,
  onSort,
  onFilter,
  onPageChange,
  onRowOrderChange,
  className = '',
  ...props
}: TableProps) => {
  const baseClass = 'fs-table';
  const tableRef = useRef<HTMLDivElement>(null);

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(paginationConfig.pageSize);

  // State for sorting
  const [sorters, setSorters] = useState<SorterResult[]>(initialSorters);

  // State for filtering
  const [filters, setFilters] = useState<Record<string, any>>({});

  // State for virtualization
  const [visibleRange, setVisibleRange] = useState({start: 0, end: 0});

  // State for row hover
  const [hoveredRowIndex, setHoveredRowIndex] = useState<number | null>(null);

  // Calculate visible data based on pagination and virtualization
  const getVisibleData = useCallback(() => {
    let visibleData = [...data];

    // Apply filters if any
    if (Object.keys(filters).length > 0) {
      // Simple filtering implementation
      visibleData = visibleData.filter(item => {
        return Object.entries(filters).every(([key, value]) => {
          if (!value) return true;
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
          const {columnKey, order} = sorter;
          const aValue = a[columnKey];
          const bValue = b[columnKey];

          if (aValue === bValue) continue;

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
  const handleSort = (columnKey: string) => {
    const column = columns.find(col => col.key === columnKey);
    if (!column?.sortable) return;

    const currentSorter = sorters.find(s => s.columnKey === columnKey);
    let newSorters: SorterResult[];

    if (!currentSorter) {
      // Add new sorter
      newSorters = [...sorters, {columnKey, order: 'ascend'}];
    } else if (currentSorter.order === 'ascend') {
      // Change to descend
      newSorters = sorters.map(s =>
        s.columnKey === columnKey ? {...s, order: 'descend'} : s
      );
    } else {
      // Remove sorter
      newSorters = sorters.filter(s => s.columnKey !== columnKey);
    }

    setSorters(newSorters);
    if (onSort) {
      onSort(newSorters.length === 1 ? [newSorters[0]] : newSorters);
    }
  };

  // Handle pagination
  const handlePageChange = (page: number, size: number = pageSize) => {
    setCurrentPage(page);
    if (size !== pageSize) {
      setPageSize(size);
    }
    if (onPageChange) {
      onPageChange(page, size);
    }
  };

  // Handle filtering
  const handleFilter = (columnKey: string, value: any) => {
    const newFilters = {...filters, [columnKey]: value};
    setFilters(newFilters);
    if (onFilter) {
      onFilter(newFilters);
    }
  };

  // Handle row drag and drop
  const handleDragStart = (e: React.DragEvent, index: number) => {
    if (!enableDragAndDrop) return;
    e.dataTransfer.setData('text/plain', String(index));
  };

  const handleDragOver = (e: React.DragEvent) => {
    if (!enableDragAndDrop) return;
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, newIndex: number) => {
    if (!enableDragAndDrop) return;
    e.preventDefault();
    const oldIndex = Number(e.dataTransfer.getData('text/plain'));
    if (oldIndex === newIndex) return;

    if (onRowOrderChange) {
      onRowOrderChange(oldIndex, newIndex);
    }
  };

  // Handle cell click
  const handleCellClick = (record: any, rowIndex: number, columnKey: string) => {
    if (onClick) {
      onClick(record, rowIndex, {
        columnKey,
        value: record[columnKey]
      });
    }
  };

  // Update visible range for virtualization
  useEffect(() => {
    if (!enableVirtualization || !tableRef.current) return;

    const updateVisibleRange = () => {
      const tableRect = tableRef.current?.getBoundingClientRect();
      if (!tableRect) return;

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

    return (
      <div className={headerClasses}>
        <div className={`${baseClass}__row`}>
          {columns.map(column => {
            const sortable = column.sortable;
            const currentSorter = sorters.find(s => s.columnKey === column.key);
            const sortOrder = currentSorter?.order;

            const headerCellClasses = [
              `${baseClass}__header-cell`,
              sortable ? `${baseClass}__header-cell--sortable` : '',
              sortOrder ? `${baseClass}__header-cell--${sortOrder}` : ''
            ].filter(Boolean).join(' ');

            const cellStyle: React.CSSProperties = {
              width: column.width,
              textAlign: column.align || cellConfig.defaultAlign,
              justifyContent: column.align === 'right' ? 'flex-end' : column.align === 'center' ? 'center' : 'flex-start'
            };

            return (
              <div
                key={column.key}
                className={headerCellClasses}
                style={cellStyle}
                onClick={() => sortable && handleSort(column.key)}
              >
                <span className={`${baseClass}__header-cell-content`}>
                  <Label text={column.title}/>
                </span>
                {sortable && (
                  <span className={`${baseClass}__sort-icon`}>
                    {sortOrder === 'ascend' ? '↑' : sortOrder === 'descend' ? '↓' : '⇅'}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Handle row action click
  const handleRowActionClick = (actionType: RowActionType, record: any, rowIndex: number) => {
    if (!rowActions) return;

    const action = rowActions.find(action => action.type === actionType);
    if (action) {
      action.onClick(record, rowIndex);
    }
  };

  // Render row actions
  const renderRowActions = (record: any, rowIndex: number) => {
    if (!rowActions || rowActions.length === 0 || hoveredRowIndex !== rowIndex) return null;

    return (
      <div className={`${baseClass}__row-actions`}>
        {rowActions.map(action => {
          let actionIcon = '';
          let actionTitle = '';

          if (action.type === 'edit') {
            actionIcon = '✎';
            actionTitle = 'Edit';

            return (
              <button
                key={action.type}
                className={`${baseClass}__row-action ${baseClass}__row-action--${action.type}`}
                title={actionTitle}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRowActionClick(action.type, record, rowIndex);
                }}
              >
                {actionIcon}
              </button>
            );
          } else if (action.type === 'delete') {
            return (
              <Button
                key={action.type}
                variant={ButtonVariant.DESTRUCTIVE}
                className={`${baseClass}__row-action--delete`}
                icon={<CanIcon width="16" height="16"/>}
                onClick={() => {
                  // e.stopPropagation();
                  handleRowActionClick(action.type, record, rowIndex);
                }}
              />
            );
          } else if (action.type === 'check') {

            return (
              <Button
                key={action.type}
                className={`fs-table__row-action`}
                icon={<ChevronIcon width="16" height="16"/>}
                onClick={() => {
                  // e.stopPropagation();
                  handleRowActionClick(action.type, record, rowIndex);
                }}
              />
            );
          }

          return null;
        })}
      </div>
    );
  };

  // Render table body
  const renderBody = () => {
    const visibleData = getVisibleData();

    if (visibleData.length === 0) {
      return (
        <div className={`${baseClass}__empty`}>
          <Label text="No data to display"/>
        </div>
      );
    }

    return (
      <div className={`${baseClass}__body`}>
        {visibleData.map((record, rowIndex) => {
          const rowClasses = [
            `${baseClass}__row`,
            enableDragAndDrop ? `${baseClass}__row--draggable` : '',
            hoveredRowIndex === rowIndex ? `${baseClass}__row--hovered` : ''
          ].filter(Boolean).join(' ');

          return (
            <div
              key={rowIndex}
              className={rowClasses}
              draggable={enableDragAndDrop}
              onDragStart={e => { handleDragStart(e, rowIndex); }}
              onDragOver={handleDragOver}
              onDrop={e => { handleDrop(e, rowIndex); }}
              onMouseEnter={() => { setHoveredRowIndex(rowIndex); }}
              onMouseLeave={() => { setHoveredRowIndex(null); }}
            >
              {columns.map(column => {
                const cellClasses = [
                  `${baseClass}__cell`
                ].filter(Boolean).join(' ');

                const cellStyle: React.CSSProperties = {
                  width: column.width,
                  textAlign: column.align || cellConfig.defaultAlign,
                  justifyContent: column.align === 'right' ? 'flex-end' : column.align === 'center' ? 'center' : 'flex-start'
                };

                // Get the cell value
                const value = record[column.key];

                // Use custom render function if provided
                const renderFunction = (column as any).render;
                const displayValue = renderFunction ? renderFunction(value, record, rowIndex) : value;

                return (
                  <div
                    key={column.key}
                    className={cellClasses}
                    style={cellStyle}
                    onClick={() => { handleCellClick(record, rowIndex, column.key); }}
                  >
                    {column.type === 'Status' ? (
                      (() => {
                        return <StatusTag
                          text={String(displayValue.text)}
                          type={displayValue.type || StatusTagType.GRAY}
                        />
                      })()
                    ) : (
                      <Label text={displayValue} truncate={true}/>
                    )}
                  </div>
                );
              })}
              {renderRowActions(record, rowIndex)}
            </div>
          );
        })}
      </div>
    );
  };

  // Render pagination
  const renderPagination = () => {
    if (!enablePagination) return null;

    const totalPages = Math.ceil(data.length / pageSize);

    return (
      <div className={`${baseClass}__pagination`}>
        <button
          className={`${baseClass}__pagination-button`}
          disabled={currentPage === 1}
          onClick={() => { handlePageChange(currentPage - 1); }}
        >
          <Label text="Previous"/>
        </button>

        <span className={`${baseClass}__pagination-info`}>
          <Label text={`Page ${currentPage} of ${totalPages}`}/>
        </span>

        <button
          className={`${baseClass}__pagination-button`}
          disabled={currentPage === totalPages}
          onClick={() => { handlePageChange(currentPage + 1); }}
        >
          <Label text="Next"/>
        </button>

        {paginationConfig.showSizeChanger && (
          <select
            className={`${baseClass}__pagination-size-changer`}
            value={pageSize}
            onChange={e => { handlePageChange(1, Number(e.target.value)); }}
          >
            {paginationConfig.pageSizeOptions?.map(size => (
              <option key={size} value={size}>
                {size} / page
              </option>
            ))}
          </select>
        )}
      </div>
    );
  };

  const tableClasses = [
    baseClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <div
      ref={tableRef}
      className={tableClasses}
      {...props}
    >
      {renderHeader()}
      {renderBody()}
      {renderPagination()}
    </div>
  );
};

export default Table;
