import React, {useEffect, useState} from 'react';
import styles from './ModalPopup.module.css';
import {Label} from "../../atoms/Label";
import {HeadingSize, LabelType} from "../../atoms/Label/Label";
import CloseIcon from "../../../assets/icons/CloseIcon";
import FullscreenIcon from "../../../assets/icons/FullscreenIcon";
import RestoreIcon from "../../../assets/icons/RestoreIcon";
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
   * Show a fullscreen toggle for small and big modals.
   * @default false
   */
  expandable?: boolean;
  /** Accessible label for the expand button. */
  expandLabel?: string;
  /** Accessible label for the restore button. */
  restoreLabel?: string;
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
   * Run the primary action on Enter outside multiline controls.
   * @default true
   */
  submitOnEnter?: boolean;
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
 * Modal dialog with header, content, footer and optional fullscreen toggle.
 */
export const ModalPopup = ({
  title,
  children,
  onClose,
  size = ModalSizeV1.SMALL,
  expandable = false,
  expandLabel = 'Expand to fullscreen',
  restoreLabel = 'Restore size',
  primaryButtonText,
  onPrimaryButtonClick,
  primaryButtonDisabled = false,
  submitOnEnter = true,
  secondaryButtonText,
  onSecondaryButtonClick,
  className = '',
  ...props
}: ModalPopupProps) => {
  const [expanded, setExpanded] = useState(false);
  const canExpand = expandable && size !== ModalSizeV1.FULLSCREEN;
  const isExpanded = canExpand && expanded;
  const toggleLabel = isExpanded ? restoreLabel : expandLabel;

  const sizeClass = size === ModalSizeV1.SMALL
    ? styles.small
    : size === ModalSizeV1.BIG
      ? styles.big
      : styles.fullscreen;

  const modalClasses = [
    styles.modal,
    isExpanded ? styles.expanded : sizeClass,
    className
  ].filter(Boolean).join(' ');

  // Close modal when clicking on the backdrop
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSubmitKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key !== 'Enter' || !submitOnEnter ||
        primaryButtonDisabled || !primaryButtonText ||
        !onPrimaryButtonClick || event.defaultPrevented ||
        event.repeat || event.nativeEvent.isComposing ||
        event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }
    const target = event.target;
    if (!(target instanceof HTMLElement) || target.isContentEditable ||
        target.closest(
          'textarea, select, button, a[href], [role="combobox"]'
        )) {
      return;
    }
    event.preventDefault();
    onPrimaryButtonClick();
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
    <div className={styles.backdrop} onClick={handleBackdropClick}>
      <div className={modalClasses} {...props}
        onKeyDown={handleSubmitKeyDown}>
        <div className={styles.header}>
          <Label 
            text={title}
            type={LabelType.HEADING}
            headingSize={HeadingSize.M}
            className={styles.title}
          />
          {canExpand && (
            <button
              type="button"
              className={styles.resizeButton}
              aria-label={toggleLabel}
              aria-pressed={isExpanded}
              title={toggleLabel}
              onClick={event => {
                setExpanded(value => !value);
                event.currentTarget.blur();
              }}
            >
              {isExpanded
                ? <RestoreIcon width={18} height={18} />
                : <FullscreenIcon width={18} height={18} />}
            </button>
          )}
          <div className={styles.closeIcon} onClick={onClose}>
            <CloseIcon />
          </div>
        </div>
        <div className={styles.content}>
          {children}
        </div>
        {(primaryButtonText || secondaryButtonText) && (
          <div className={styles.footer}>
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
