import React, {useEffect} from 'react';
import './ModalPopup.module.css';
import {Label} from "../../atoms/Label";
import {HeadingSize, LabelType} from "../../atoms/Label/Label";
import CloseIcon from "../../../assets/icons/CloseIcon";
import {Button} from "../../atoms/Button";
import {ButtonVariant} from "../../atoms/Button/Button";

export enum ModalSizeV1 {
  SMALL = 'SMALL',
  BIG = 'BIG',
  FULLSCREEN = 'FULLSCREEN'
}

export interface ModalPopupProps {
  /**
   * Modal title
   */
  title: string;
  /**
   * Modal content
   */
  children: React.ReactNode;
  /**
   * Callback when the modal is closed
   */
  onClose: () => void;
  /**
   * Modal size
   * @default ModalSize.SMALL
   */
  size?: ModalSizeV1;
  /**
   * Primary button text
   */
  primaryButtonText?: string;
  /**
   * Primary button click handler
   */
  onPrimaryButtonClick?: () => void;
  /**
   * Whether the primary button is disabled
   * @default false
   */
  primaryButtonDisabled?: boolean;
  /**
   * Secondary button text
   */
  secondaryButtonText?: string;
  /**
   * Secondary button click handler
   */
  onSecondaryButtonClick?: () => void;
  /**
   * Optional additional className
   */
  className?: string;
}

/**
 * ModalPopup component for displaying modal dialogs with header, content, and footer
 */
export const ModalPopup = ({
  title,
  children,
  onClose,
  size = ModalSizeV1.SMALL,
  primaryButtonText,
  onPrimaryButtonClick,
  primaryButtonDisabled = false,
  secondaryButtonText,
  onSecondaryButtonClick,
  className = '',
  ...props
}: ModalPopupProps) => {

  const baseClass = 'fs-modal-popup';
  const sizeClass = `${baseClass}--${size.toLowerCase()}`;

  const modalClasses = [
    baseClass,
    sizeClass,
    className
  ].filter(Boolean).join(' ');

  // Close modal when clicking on the backdrop
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Close modal when pressing Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    // Add event listener
    document.addEventListener('keydown', handleKeyDown);

    // Clean up
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className={`${baseClass}__backdrop`} onClick={handleBackdropClick}>
      <div className={modalClasses} {...props}>
        <div className={`${baseClass}__header`}>
          <Label 
            text={title}
            type={LabelType.HEADING}
            headingSize={HeadingSize.M}
            className={`${baseClass}__title`}
          />
          <div className={`${baseClass}__close-icon`} onClick={onClose}>
            <CloseIcon />
          </div>
        </div>
        <div className={`${baseClass}__content`}>
          {children}
        </div>
        {(primaryButtonText || secondaryButtonText) && (
          <div className={`${baseClass}__footer`}>
            {primaryButtonText && (
              <Button
                variant={ButtonVariant.PRIMARY}
                onClick={onPrimaryButtonClick}
                disabled={primaryButtonDisabled}
                title={primaryButtonText}
              />
            )}
            {secondaryButtonText && (
              <Button 
                variant={ButtonVariant.SECONDARY}
                onClick={onSecondaryButtonClick}
                title={secondaryButtonText}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ModalPopup;
