import {DateTime} from './DateTime';
import './RootNavPanel.module.css';
import {useCallback, useEffect, useState} from 'react';
import {Logo} from "../../atoms/Logo";
import {Label} from "../../atoms/Label";
import {HeadingSize, LabelType} from "../../atoms/Label/Label";

export interface RootNavPanelProps {
  /**
   * Optional additional className
   */
  className?: string;
  /**
   * Logo alt text
   */
  logoAlt?: string;
  /**
   * Logo image source
   */
  logoImage?: string;
  /**
   * Label text
   */
  labelText: string;
  /**
   * Optional onClick handler for the logo
   */
  onLogoClick?: () => void;
}

/**
 * RootNavPanel component with Logo and Label aligned to the left
 * and centered vertically with a height of 64px
 */
export const RootNavPanel = ({
  className = '',
  logoAlt = 'Logo',
  logoImage,
  labelText,
  onLogoClick,
  ...props
}: RootNavPanelProps) => {
  const baseClass = 'fs-root-nav-panel';
  const [isVisible, setIsVisible] = useState<boolean>(true);

  const handleToggleVisibility = useCallback(() => {
    setIsVisible(prevState => !prevState);
  }, []);

  // Add a keyboard shortcut (Alt+T) to toggle RootNavPanel visibility
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey && (event.code === 'KeyT')) {
        handleToggleVisibility();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleToggleVisibility]);

  const rootNavPanelClasses = [
    baseClass,
    isVisible ? '' : `${baseClass}--hidden`,
    className
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={rootNavPanelClasses}
      {...props}
    >
      <div className={`${baseClass}__content`}>
        <div className={`${baseClass}__left-content`}>
          <Logo
            alt={logoAlt}
            image={logoImage}
            onClick={onLogoClick}
            className={`${baseClass}__logo`}
          />
          <Label
            text={labelText}
            type={LabelType.HEADING}
            headingSize={HeadingSize.S}
            className={`${baseClass}__label`}
          />
        </div>
        <div>
          <DateTime/>
        </div>
      </div>
    </div>
  );
};

export default RootNavPanel;
