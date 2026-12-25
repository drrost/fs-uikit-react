import React, {useState} from 'react';
import {Label} from '../../../atoms/Label';
import {TransparentButton} from '../../../atoms/TransparentButton';
import {StatusTag, StatusTagType} from '../../../molecules/StatusTag/StatusTag';
import {cn} from '../../../../utils/cn';
import {getColumnStyle} from '../getColumnStyle';
import type {TableColumn, TableProps} from '../types';
import styles from './TableRow.module.css';

interface TableRowProps extends Pick<TableProps,
  'columns' | 'rowActions' | 'onClick'
> {
  dragProps?: React.HTMLAttributes<HTMLDivElement>;
  record: any;
  rowIndex: number;
  defaultAlign?: TableColumn['align'];
}

export function TableRow({
  record,
  rowIndex,
  columns,
  defaultAlign,
  rowActions,
  dragProps,
  onClick,
}: TableRowProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={cn(
        styles.row,
        dragProps && styles.rowDraggable,
        hovered && styles.rowHovered,
      )}
      {...dragProps}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {columns.map(column => {
        const value = record[column.key];
        const displayValue = column.render
          ? column.render(value, record, rowIndex) : value;

        return (
          <div
            key={column.key}
            className={styles.cell}
            style={getColumnStyle(column, defaultAlign)}
            onClick={() => onClick?.(record, rowIndex, {
              columnKey: column.key,
              value,
            })}
          >
            {column.type === 'Status' ? (
              <StatusTag
                text={String(displayValue.text)}
                type={displayValue.type || StatusTagType.GRAY}
              />
            ) : (
              <Label text={displayValue} truncate={true} />
            )}
          </div>
        );
      })}
      {hovered && !!rowActions?.length && (
        <div className={styles.rowActions}>
          {rowActions.map(({key, onClick: onActionClick, ...buttonProps}) => (
            <TransparentButton
              key={key}
              {...buttonProps}
              onClick={(event?: React.MouseEvent) => {
                event?.stopPropagation();
                onActionClick(record, rowIndex);
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
