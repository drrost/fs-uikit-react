import React, {useRef} from 'react';
import classes from './ModalPopupV2.module.css';
import {ModalSize} from './ModalContext';
import {useKeyboardShortcut} from "../../../utils/keyboardHooks";
import {Label} from "../../atoms/Label";
import {HeadingSize, LabelType} from "../../atoms/Label/Label";
import CloseIcon from "../../../assets/icons/CloseIcon";

export interface ModalPopupV2Props {
  /**
   * Modal title
   */
  title: string;
  /**
   * Modal content
   */
  content: React.ReactNode;
  /**
   * Callback when the modal is closed
   */
  onClose: () => void;
  /**
   * Modal size
   * @default ModalSize.SMALL
   */
  size?: ModalSize;
  /**
   * Optional additional className
   */
  className?: string;
}

/**
 * ModalPopupV2 component for displaying modal dialogs with header and content
 */
export const ModalPopupV2: React.FC<ModalPopupV2Props> = ({
  title,
  content,
  onClose,
  size = ModalSize.SMALL,
  className = '',
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Get the size class based on the size prop
  const sizeClass = classes[size.toLowerCase()];

  // Close modal when clicking on the backdrop
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Close modal when pressing Escape key
  useKeyboardShortcut('Escape', [], onClose);

  return (
    <div
      className={classes.backdrop}
      onClick={handleBackdropClick}
    >
      <div 
        ref={modalRef}
        className={`${classes.modal} ${sizeClass} ${className}`}
        tabIndex={-1}
      >
        <div className={classes.header}>
          <Label 
            text={title}
            type={LabelType.HEADING}
            headingSize={HeadingSize.M}
            className={classes.title}
          />
          <div className={classes.closeIcon} onClick={onClose}>
            <CloseIcon />
          </div>
        </div>
        <div className={classes.content}>
          {content}
        </div>
      </div>
    </div>
  );
};

export default ModalPopupV2;
