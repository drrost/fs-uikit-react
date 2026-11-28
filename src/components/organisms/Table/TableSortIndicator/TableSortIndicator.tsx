import SortingIcon from '../../../../assets/icons/SortingIcon';
import {cn} from '../../../../utils/cn';
import styles from './TableSortIndicator.module.css';

interface TableSortIndicatorProps {
  order?: 'ascend' | 'descend';
  className?: string;
}

export function TableSortIndicator({
  order,
  className,
}: TableSortIndicatorProps) {
  return (
    <div className={cn(styles.indicator, className)}>
      <SortingIcon
        className={cn(styles.arrow, order === 'ascend' && styles.active)}
      />
      <SortingIcon
        className={cn(
          styles.arrow,
          styles.descending,
          order === 'descend' && styles.active,
        )}
      />
    </div>
  );
}
