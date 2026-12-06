import React, {useCallback, useEffect, useState} from 'react';
import styles from './SideNav.module.css';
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

function getExpandedItems(menuItems: MenuItem[]): Record<string, boolean> {
  const expanded: Record<string, boolean> = {};
  const firstItem = menuItems[0];

  if (firstItem?.subItems?.length) {
    expanded[firstItem.id] = true;
  }

  function visit(item: MenuItem): boolean {
    let hasActiveChild = false;

    for (const child of item.subItems ?? []) {
      if (visit(child)) hasActiveChild = true;
    }

    if (hasActiveChild) expanded[item.id] = true;
    return !!item.active || hasActiveChild;
  }

  menuItems.forEach(visit);
  return expanded;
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
  const [expandedItems, setExpandedItems] = useState(() =>
    getExpandedItems(menuItems)
  );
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

  // Expand active ancestors and preserve the first-item default.
  useEffect(() => {
    setExpandedItems(prev => ({
      ...prev,
      ...getExpandedItems(menuItems),
    }));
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
    styles.sideNav,
    isCollapsed ? styles.collapsed : '',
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
      styles.item,
      styles[`itemLevel${level}` as keyof typeof styles],
      item.active ? styles.itemActive : '',
    ].filter(Boolean).join(' ');

    // Don't render sub-items when collapsed
    if (isCollapsed && level > 0) {
      return null;
    }

    return (
      <div key={item.id} className={itemClasses}>
        <div
          className={styles.itemContent}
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
            <div className={styles.itemIcon}>
              {item.icon}
            </div>
          )}
          {!isCollapsed && (
            <Label
              text={item.label}
              type={LabelType.PARAGRAPH}
              bold={item.active}
              paragraphSize={level === 0 ? ParagraphSize.SIZE_18 : ParagraphSize.SIZE_16}
              className={styles.itemLabel}
            />
          )}
          {!isCollapsed && hasSubItems && (
            <div className={[styles.itemArrow, isExpanded ? styles.itemArrowExpanded : ''].filter(Boolean).join(' ')}>
              <ChevronIcon width="20" height="20" />
            </div>
          )}
        </div>
        {!isCollapsed && hasSubItems && isExpanded && (
          <div className={styles.subMenu}>
            {item.subItems!.map(subItem => renderMenuItem(subItem, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={styles.container}>
      <div
        className={sideNavClasses}
        style={{ width: isCollapsed ? '0px' : width }}
        {...props}
      >
        <div className={[styles.header, (!headerText && !headerIcon) ? styles.headerEmpty : ''].filter(Boolean).join(' ')}>
          {!isCollapsed && headerIcon && (
            <div className={styles.headerIcon}>
              {headerIcon}
            </div>
          )}
          {!isCollapsed && headerText && (
            <Label
              text={headerText}
              type={LabelType.HEADING}
              headingSize={HeadingSize.M}
              className={styles.headerText}
            />
          )}
        </div>
        <div className={styles.menu}>
          {menuItems.map(item => renderMenuItem(item))}
        </div>
        {!isCollapsed && (
          <div
            className={styles.toggleButton}
            onClick={handleToggleCollapse}
            title="Collapse"
          >
            ←
          </div>
        )}
      </div>
      {isCollapsed && (
        <div
          className={styles.floatingToggle}
          onClick={handleToggleCollapse}
          title="Expand"
        >
          →
        </div>
      )}
    </div>
  );
};
