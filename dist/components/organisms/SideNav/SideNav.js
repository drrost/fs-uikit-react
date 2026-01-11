import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useCallback, useEffect, useState } from 'react';
import './SideNav.css';
import { Label } from "../../atoms/Label";
import { HeadingSize, LabelType, ParagraphSize } from "../../atoms/Label/Label";
import ChevronIcon from "../../../assets/icons/ChevronIcon";
/**
 * SideNav component for displaying a navigation menu with collapsible sub-menus
 */
export const SideNav = ({ menuItems, headerText, headerIcon, className = '', width = '276px', collapsed = false, onToggleCollapse, ...props }) => {
    const baseClass = 'fs-side-nav';
    const [expandedItems, setExpandedItems] = useState({});
    const [isCollapsed, setIsCollapsed] = useState(collapsed);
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
        const handleKeyDown = (event) => {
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
    const toggleSubMenu = (itemId) => {
        setExpandedItems(prev => ({
            ...prev,
            [itemId]: !prev[itemId]
        }));
    };
    const renderMenuItem = (item, level = 0) => {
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
        return (_jsxs("div", { className: itemClasses, children: [_jsxs("div", { className: `${baseClass}__item-content`, onClick: () => {
                        if (!isCollapsed && hasSubItems) {
                            toggleSubMenu(item.id);
                        }
                        if (item.onClick) {
                            item.onClick();
                        }
                    }, title: isCollapsed ? item.label : undefined, children: [item.icon && (_jsx("div", { className: `${baseClass}__item-icon`, children: item.icon })), !isCollapsed && (_jsx(Label, { text: item.label, type: LabelType.PARAGRAPH, bold: item.active, paragraphSize: level === 0 ? ParagraphSize.SIZE_18 : ParagraphSize.SIZE_16, className: `${baseClass}__item-label` })), !isCollapsed && hasSubItems && (_jsx("div", { className: `${baseClass}__item-arrow ${isExpanded ? `${baseClass}__item-arrow--expanded` : ''}`, children: _jsx(ChevronIcon, { width: "20", height: "20" }) }))] }), !isCollapsed && hasSubItems && isExpanded && (_jsx("div", { className: `${baseClass}__sub-menu`, children: item.subItems.map(subItem => renderMenuItem(subItem, level + 1)) }))] }, item.id));
    };
    return (_jsxs("div", { className: `${baseClass}__container`, children: [_jsxs("div", { className: sideNavClasses, style: { width: isCollapsed ? '0px' : width }, ...props, children: [_jsxs("div", { className: `${baseClass}__header ${(!headerText && !headerIcon) ? `${baseClass}__header--empty` : ''}`, children: [!isCollapsed && headerIcon && (_jsx("div", { className: `${baseClass}__header-icon`, children: headerIcon })), !isCollapsed && headerText && (_jsx(Label, { text: headerText, type: LabelType.HEADING, headingSize: HeadingSize.M, className: `${baseClass}__header-text` }))] }), _jsx("div", { className: `${baseClass}__menu`, children: menuItems.map(item => renderMenuItem(item)) }), !isCollapsed && (_jsx("div", { className: `${baseClass}__toggle-button`, onClick: handleToggleCollapse, title: "Collapse", children: "\u2190" }))] }), isCollapsed && (_jsx("div", { className: `${baseClass}__floating-toggle`, onClick: handleToggleCollapse, title: "Expand", children: "\u2192" }))] }));
};
export default SideNav;
