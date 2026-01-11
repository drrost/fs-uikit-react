import React from 'react';
import './SideNav.css';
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
export declare const SideNav: ({ menuItems, headerText, headerIcon, className, width, collapsed, onToggleCollapse, ...props }: SideNavProps) => import("react/jsx-runtime").JSX.Element;
export default SideNav;
