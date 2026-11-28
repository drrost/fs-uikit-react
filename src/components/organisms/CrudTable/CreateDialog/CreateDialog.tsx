import type {ReactNode} from 'react';
import {Button} from '../../../atoms/Button';
import {ButtonVariant} from '../../../atoms/Button/Button';
import {ModalPopup} from '../../ModalPopup/ModalPopup';
import styles from './CreateDialog.module.css';

export interface CreateDialogComponentProps {
  onClose: () => void;
}

export interface CreateDialogProps extends CreateDialogComponentProps {
  title: string;
  children: ReactNode;
  onConfirm: () => void;
  confirmDisabled?: boolean;
  confirmLoading?: boolean;
}

export function CreateDialog({
  title,
  children,
  onConfirm,
  onClose,
  confirmDisabled = false,
  confirmLoading = false,
}: CreateDialogProps) {
  return (
    <ModalPopup title={title} onClose={onClose}>
      {children}
      <div className={styles.actions}>
        <Button
          title="Створити"
          onClick={onConfirm}
          disabled={confirmDisabled}
          loading={confirmLoading}
        />
        <Button
          variant={ButtonVariant.SECONDARY}
          title="Скасувати"
          onClick={onClose}
        />
      </div>
    </ModalPopup>
  );
}
