import ModalPopup, {ModalPopupProps, ModalSizeV1} from '../ModalPopup/ModalPopup';
import './DeleteConfirmationPopup.module.css';
import {Button} from "../../atoms/Button";
import {ButtonVariant} from "../../atoms/Button/Button";

export type DeleteConfirmationPopupProps = Omit<ModalPopupProps, 'primaryButtonText' | 'secondaryButtonText' | 'onPrimaryButtonClick' | 'onSecondaryButtonClick' | 'children' | 'title'> & {
  name: string;
  /**
   * Confirm button text
   */
  confirmButtonText?: string;
  /**
   * Confirm button click handler
   */
  onConfirmButtonClick?: () => void;
  /**
   * Whether the confirm button is disabled
   * @default false
   */
  confirmButtonDisabled?: boolean;
  /**
   * Cancel button text
   */
  cancelButtonText?: string;
  /**
   * Cancel button click handler
   */
  onCancelButtonClick?: () => void;
};

/**
 * DeleteConfirmationPopup component for displaying confirmation dialogs for
 * delete operations with a destructive left button for confirming the
 * delete action
 */
export const DeleteConfirmationPopup = ({
  name,
  onClose,
  confirmButtonText = 'Видалити',
  onConfirmButtonClick,
  cancelButtonText = 'Відмінити',
  onCancelButtonClick,
  className = '',
  ...props
}: DeleteConfirmationPopupProps) => {
  // Custom footer with a destructive left button
  const customFooter = (
    <div className="fs-delete-confirmation-popup__footer">
      {confirmButtonText && (
        <Button
          variant={ButtonVariant.DESTRUCTIVE}
          onClick={onConfirmButtonClick}
          title={confirmButtonText}
        />
      )}
      {cancelButtonText && (
        <Button
          variant={ButtonVariant.SECONDARY}
          onClick={onCancelButtonClick || onClose}
          title={cancelButtonText}
        />
      )}
    </div>
  );

  return (
    <ModalPopup
      title={'Видалити ' + name + '?'}
      onClose={onClose}
      size={ModalSizeV1.SMALL}
      className={`fs-delete-confirmation-popup ${className}`}
      {...props}
    >
      <div className="fs-delete-confirmation-popup__content">
        {'Ви впевнені, що хочете видалити ' + name + '?'}
      </div>
      {customFooter}
    </ModalPopup>
  );
};

export default DeleteConfirmationPopup;
