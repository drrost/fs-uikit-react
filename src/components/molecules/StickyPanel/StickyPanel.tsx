import React, {useEffect, useRef, useState} from 'react';
import './StickyPanel.module.css';
import {Button} from "../../atoms/Button";
import {ButtonVariant} from "../../atoms/Button/Button";

export interface StickyPanelProps {
  /**
   * Primary button text
   */
  primaryButtonText?: string;
  /**
   * Primary button click handler
   */
  onPrimaryButtonClick?: () => void;
  /**
   * Is primary button disabled
   */
  primaryButtonDisabled?: boolean;
  /**
   * Is primary button in loading state
   */
  primaryButtonLoading?: boolean;
  /**
   * Secondary button text
   */
  secondaryButtonText?: string;
  /**
   * Secondary button click handler
   */
  onSecondaryButtonClick?: () => void;
  /**
   * Destructive button text
   */
  destructiveButtonText?: string;
  /**
   * Destructive button click handler
   */
  onDestructiveButtonClick?: () => void;
  /**
   * Optional additional className
   */
  className?: string;
  /**
   * Optional children to render in the panel
   */
  children?: React.ReactNode;
}

/**
 * StickyPanel component that sticks to the bottom of the page
 * Used for form actions like save, cancel, delete
 */
export const StickyPanel = ({
  primaryButtonText,
  onPrimaryButtonClick,
  primaryButtonDisabled = false,
  primaryButtonLoading = false,
  secondaryButtonText,
  onSecondaryButtonClick,
  destructiveButtonText,
  onDestructiveButtonClick,
  className = '',
  children,
}: StickyPanelProps) => {
  const baseClass = 'fs-sticky-panel';
  const panelRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<string>('100%');

  useEffect(() => {
    // Function to update the panel width based on the parent container
    const updatePanelWidth = () => {
      if (panelRef.current) {
        // Find the closest .main or .container element
        const mainElement = document.querySelector('.main');
        if (mainElement) {
          const mainWidth = mainElement.clientWidth;
          setWidth(`${mainWidth}px`);
        }
      }
    };

    // Update width on mount
    updatePanelWidth();

    // Update width on window resize
    window.addEventListener('resize', updatePanelWidth);
    return () => {
      window.removeEventListener('resize', updatePanelWidth);
    };
  }, []);

  const style = {
    width,
  };

  return (
    <div className={`${baseClass} ${className}`} ref={panelRef} style={style}>
      <div className={`${baseClass}__content`}>
        {children}
        <div className={`${baseClass}__buttons`}>
          {destructiveButtonText && onDestructiveButtonClick && (
            <Button
              title={destructiveButtonText}
              variant={ButtonVariant.DESTRUCTIVE}
              onClick={onDestructiveButtonClick}
              className={`${baseClass}__button`}
            />
          )}
          <div className={`${baseClass}__primary-actions`}>
            {primaryButtonText && onPrimaryButtonClick && (
              <Button
                title={primaryButtonText}
                variant={ButtonVariant.PRIMARY}
                onClick={onPrimaryButtonClick}
                disabled={primaryButtonDisabled}
                loading={primaryButtonLoading}
                className={`${baseClass}__button`}
              />
            )}
            {secondaryButtonText && onSecondaryButtonClick && (
              <Button
                title={secondaryButtonText}
                variant={ButtonVariant.SECONDARY}
                onClick={onSecondaryButtonClick}
                className={`${baseClass}__button`}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickyPanel;
