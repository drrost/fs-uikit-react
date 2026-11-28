import {Input, InputType} from '../../../atoms/Input/Input';
import {Label} from '../../../atoms/Label';
import {
  TransparentButton,
  TransparentButtonVariant,
} from '../../../atoms/TransparentButton/TransparentButton';
import ChevronIcon from '../../../../assets/icons/ChevronIcon';
import {cn} from '../../../../utils/cn';
import styles from './TablePagination.module.css';

interface TablePaginationProps {
  page: number;
  pageSize: number;
  totalPages: number;
  pageSizeOptions?: number[];
  showSizeChanger?: boolean;
  empty: boolean;
  onPageChange: (page: number, pageSize?: number) => void;
}

export function TablePagination({
  page,
  pageSize,
  totalPages,
  pageSizeOptions,
  showSizeChanger,
  empty,
  onPageChange,
}: TablePaginationProps) {
  return (
    <div className={styles.pagination}>
      {showSizeChanger && (
        <div className={styles.paginationSizeChanger}>
          <Label text="Результатів на сторінці:" />
          <div className={styles.paginationSelect}>
            <Input
              type={InputType.SELECT}
              value={String(pageSize)}
              options={pageSizeOptions?.map(size => ({
                value: String(size),
                label: String(size),
              }))}
              disabled={empty}
              onChange={event => {
                onPageChange(1, Number(event.target.value));
              }}
            />
          </div>
        </div>
      )}
      <div className={styles.pager}>
        <Label
          className={styles.paginationInfo}
          text={`Сторінка ${page} з ${totalPages}`}
        />
        <div className={styles.paginationButtons}>
          <TransparentButton
            variant={TransparentButtonVariant.TERTIARY}
            className={cn(
              styles.paginationButton, styles.paginationPrevious,
            )}
            icon={<ChevronIcon width="24" height="24" />}
            disabled={page === 1}
            onClick={() => onPageChange(page - 1)}
          />
          <TransparentButton
            variant={TransparentButtonVariant.TERTIARY}
            className={styles.paginationButton}
            icon={<ChevronIcon width="24" height="24" />}
            disabled={page === totalPages}
            onClick={() => onPageChange(page + 1)}
          />
        </div>
      </div>
    </div>
  );
}
