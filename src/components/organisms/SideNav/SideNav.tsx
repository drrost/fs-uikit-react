import React, {useCallback, useEffect, useState} from 'react';
import './SideNav.css';
import {Label} from "../../atoms/Label";
import {HeadingSize, LabelType, ParagraphSize} from "../../atoms/Label/Label";
import ChevronIcon from "../../../assets/icons/ChevronIcon";

export interface MenuItem {
  /**
   * Unique identifier for the menu item
   */
  id: string;
  /**
   * Display text for the menu item
   */
  label: string;
  /**
   * Optional icon for the menu item
   */
  icon?: React.ReactNode;
  /**
   * Optional click handler for the menu item
   */
  onClick?: () => void;
  /**
   * Optional sub-menu items
   */
  subItems?: MenuItem[];
  /**
   * Whether the menu item is active
   */
  active?: boolean;
}

export interface SideNavProps {
  /**
   * Array of menu items
   */
  menuItems: MenuItem[];
  /**
   * Optional header text
   */
  headerText?: string;
  /**
   * Optional header icon
   */
  headerIcon?: React.ReactNode;
  /**
   * Optional additional className
   */
  className?: string;
  /**
   * Optional width of the SideNav
   */
  width?: string;
  /**
   * Whether the SideNav is collapsed
   */
  collapsed?: boolean;
  /**
   * Callback when the collapse state changes
   */
  onToggleCollapse?: (collapsed: boolean) => void;
}

/**
 * SideNav component for displaying a navigation menu with collapsible sub-menus
 */
export const SideNav = ({
  menuItems,
  headerText,
  headerIcon,
  className = '',
  width = '276px',
  collapsed = false,
  onToggleCollapse,
  ...props
}: SideNavProps) => {
  const baseClass = 'fs-side-nav';
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const [isCollapsed, setIsCollapsed] = useState<boolean>(collapsed);

  const handleToggleCollapse = useCallback(() => {
    const newCollapsedState = !isCollapsed;
    setIsCollapsed(newCollapsedState);
    if (onToggleCollapse) {
      onToggleCollapse(newCollapsedState);
    }
  }, [isCollapsed, onToggleCollapse, setIsCollapsed]);

  // Update internal state when prop changes
  React.useEffect(() => {
    setIsCollapsed(collapsed);
  }, [collapsed]);

  // Automatically expand the first menu item if it has subitems
  useEffect(() => {
    if (menuItems.length > 0 && menuItems[0].subItems && menuItems[0].subItems.length > 0) {
      setExpandedItems(prev => ({
        ...prev,
        [menuItems[0].id]: true
      }));
    }
  }, [menuItems]);

  // Add a keyboard shortcut (Alt+S) to toggle SideNav
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey && (event.code === 'KeyS')) {
        handleToggleCollapse();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleToggleCollapse]);

  const sideNavClasses = [
    baseClass,
    isCollapsed ? `${baseClass}--collapsed` : '',
    className
  ].filter(Boolean).join(' ');

  const toggleSubMenu = (itemId: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const renderMenuItem = (item: MenuItem, level = 0) => {
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isExpanded = expandedItems[item.id];
    const itemClasses = [
      `${baseClass}__item`,
      `${baseClass}__item--level-${level}`,
      item.active ? `${baseClass}__item--active` : '',
      hasSubItems ? `${baseClass}__item--has-children` : '',
      isExpanded ? `${baseClass}__item--expanded` : ''
    ].filter(Boolean).join(' ');

    // Don't render sub-items when collapsed
    if (isCollapsed && level > 0) {
      return null;
    }

    return (
      <div key={item.id} className={itemClasses}>
        <div 
          className={`${baseClass}__item-content`}
          onClick={() => {
            if (!isCollapsed && hasSubItems) {
              toggleSubMenu(item.id);
            }
            if (item.onClick) {
              item.onClick();
            }
          }}
          title={isCollapsed ? item.label : undefined}
        >
          {item.icon && (
            <div className={`${baseClass}__item-icon`}>
              {item.icon}
            </div>
          )}
          {!isCollapsed && (
            <Label 
              text={item.label}
              type={LabelType.PARAGRAPH}
              bold={item.active}
              paragraphSize={level === 0 ? ParagraphSize.SIZE_18 : ParagraphSize.SIZE_16}
              className={`${baseClass}__item-label`}
            />
          )}
          {!isCollapsed && hasSubItems && (
            <div className={`${baseClass}__item-arrow ${isExpanded ? `${baseClass}__item-arrow--expanded` : ''}`}>
              <ChevronIcon width="20" height="20" />
            </div>
          )}
        </div>
        {!isCollapsed && hasSubItems && isExpanded && (
          <div className={`${baseClass}__sub-menu`}>
            {item.subItems!.map(subItem => renderMenuItem(subItem, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`${baseClass}__container`}>
      <div 
        className={sideNavClasses}
        style={{ width: isCollapsed ? '0px' : width }}
        {...props}
      >
        <div className={`${baseClass}__header ${(!headerText && !headerIcon) ? `${baseClass}__header--empty` : ''}`}>
          {!isCollapsed && headerIcon && (
            <div className={`${baseClass}__header-icon`}>
              {headerIcon}
            </div>
          )}
          {!isCollapsed && headerText && (
            <Label 
              text={headerText}
              type={LabelType.HEADING}
              headingSize={HeadingSize.M}
              className={`${baseClass}__header-text`}
            />
          )}
        </div>
        <div className={`${baseClass}__menu`}>
          {menuItems.map(item => renderMenuItem(item))}
        </div>
        {!isCollapsed && (
          <div 
            className={`${baseClass}__toggle-button`}
            onClick={handleToggleCollapse}
            title="Collapse"
          >
            ←
          </div>
        )}
      </div>
      {isCollapsed && (
        <div 
          className={`${baseClass}__floating-toggle`}
          onClick={handleToggleCollapse}
          title="Expand"
        >
          →
        </div>
      )}
    </div>
  );
};

export default SideNav;
