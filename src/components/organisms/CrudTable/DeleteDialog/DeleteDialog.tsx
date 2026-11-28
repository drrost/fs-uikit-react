import {Button} from '../../../atoms/Button';
import {ButtonVariant} from '../../../atoms/Button/Button';
import {Label} from '../../../atoms/Label';
import {ModalPopup} from '../../ModalPopup/ModalPopup';
import styles from './DeleteDialog.module.css';

export interface DeleteDialogProps {
  title: string;
  message: string;
  onConfirm: () => void;
  onClose: () => void;
}

export function DeleteDialog({
  title,
  message,
  onConfirm,
  onClose,
}: DeleteDialogProps) {
  return (
    <ModalPopup title={title} onClose={onClose}>
      <Label className={styles.message} text={message} />
      <div className={styles.actions}>
        <Button
          variant={ButtonVariant.DESTRUCTIVE}
          title="Видалити"
          onClick={onConfirm}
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
