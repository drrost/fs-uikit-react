import type {CSSProperties} from 'react';
import type {TableColumn} from './types';

export function getColumnStyle(
  column: TableColumn,
  defaultAlign?: TableColumn['align'],
): CSSProperties {
  return {
    width: column.width,
    flex: column.width === undefined || column.width === 'auto'
      ? '1 1 0' : '0 0 auto',
    minWidth: 0,
    textAlign: column.align || defaultAlign,
    justifyContent: column.align === 'right'
      ? 'flex-end' : column.align === 'center' ? 'center' : 'flex-start',
  };
}
