import React, {useEffect, useState} from 'react';
import styles from './Toast.module.css';
import SuccessIcon from '../../../assets/icons/SuccessIcon';
import ErrorIcon from '../../../assets/icons/ErrorIcon';
import InfoIcon from '../../../assets/icons/InfoIcon';
import CloseIcon from '../../../assets/icons/CloseIcon';
import {Label} from "../../atoms/Label";
import {ParagraphSize} from "../../atoms/Label/Label";

export enum ToastType {
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
  INFO = 'INFO'
}

export interface ToastProps {
  /**
   * Toast type
   * @default ToastType.INFO
   */
  type?: ToastType;
  /**
   * Toast title
   */
  title: string;
  /**
   * Toast message
   */
  message: string;
  /**
   * Whether the toast is visible
   * @default true
   */
  visible?: boolean;
  /**
   * Callback when toast is closed
   */
  onClose?: () => void;
  /**
   * Auto-close duration in milliseconds
   * @default 5000
   */
  duration?: number;
  /**
   * Optional additional className
   */
  className?: string;
}

/**
 * Toast component for displaying notifications
 */
export const Toast: React.FC<ToastProps> = ({
  type = ToastType.INFO,
  title,
  message,
  visible = true,
  onClose,
  duration = 5000,
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(visible);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    setIsVisible(visible);
  }, [visible]);

  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => { clearTimeout(timer); };
    }
  }, [isVisible, duration]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
      if (onClose) {
        onClose();
      }
    }, 300); // Match animation duration
  };

  if (!isVisible) {
    return null;
  }

  const typeClass = styles[type.toLowerCase()];
  const closingClass = isClosing ? styles.closing : '';
  const toastClasses = [
    styles.toast,
    typeClass,
    closingClass,
    className
  ].filter(Boolean).join(' ');

  const getIcon = () => {
    switch (type) {
      case ToastType.SUCCESS:
        return <SuccessIcon width={24} height={24} />;
      case ToastType.ERROR:
        return <ErrorIcon width={24} height={24} />;
      case ToastType.INFO:
      default:
        return <InfoIcon width={24} height={24} />;
    }
  };

  return (
    <div className={toastClasses}>
      <div className={styles.colorBar}></div>
      <div className={styles.icon}>
        {getIcon()}
      </div>
      <div className={styles.content}>
        <Label 
          text={title}
          paragraphSize={ParagraphSize.SIZE_16}
          bold
        />
        <Label 
          text={message}
          className={styles.message}
        />
      </div>
      <button className={styles.close} onClick={handleClose}>
        <CloseIcon width={16} height={16} />
      </button>
    </div>
  );
};

export default Toast;
