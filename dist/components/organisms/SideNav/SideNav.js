import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useCallback, useEffect, useState } from 'react';
import styles from './SideNav.module.css';
import { Label } from "../../atoms/Label";
import { HeadingSize, LabelType, ParagraphSize } from "../../atoms/Label/Label";
import ChevronIcon from "../../../assets/icons/ChevronIcon";
function getExpandedItems(menuItems) {
    const expanded = {};
    const firstItem = menuItems[0];
    if (firstItem?.subItems?.length) {
        expanded[firstItem.id] = true;
    }
    function visit(item) {
        let hasActiveChild = false;
        for (const child of item.subItems ?? []) {
            if (visit(child))
                hasActiveChild = true;
        }
        if (hasActiveChild)
            expanded[item.id] = true;
        return !!item.active || hasActiveChild;
    }
    menuItems.forEach(visit);
    return expanded;
}
/**
 * SideNav component for displaying a navigation menu with collapsible sub-menus
 */
export const SideNav = ({ menuItems, headerText, headerIcon, className = '', width = '276px', collapsed = false, onToggleCollapse, ...props }) => {
    const [expandedItems, setExpandedItems] = useState(() => getExpandedItems(menuItems));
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
    // Expand active ancestors and preserve the first-item default.
    useEffect(() => {
        setExpandedItems(prev => ({
            ...prev,
            ...getExpandedItems(menuItems),
        }));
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
        styles.sideNav,
        isCollapsed ? styles.collapsed : '',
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
            styles.item,
            styles[`itemLevel${level}`],
            item.active ? styles.itemActive : '',
        ].filter(Boolean).join(' ');
        // Don't render sub-items when collapsed
        if (isCollapsed && level > 0) {
            return null;
        }
        return (_jsxs("div", { className: itemClasses, children: [_jsxs("div", { className: styles.itemContent, onClick: () => {
                        if (!isCollapsed && hasSubItems) {
                            toggleSubMenu(item.id);
                        }
                        if (item.onClick) {
                            item.onClick();
                        }
                    }, title: isCollapsed ? item.label : undefined, children: [item.icon && (_jsx("div", { className: styles.itemIcon, children: item.icon })), !isCollapsed && (_jsx(Label, { text: item.label, type: LabelType.PARAGRAPH, bold: item.active, paragraphSize: level === 0 ? ParagraphSize.SIZE_18 : ParagraphSize.SIZE_16, className: styles.itemLabel })), !isCollapsed && hasSubItems && (_jsx("div", { className: [styles.itemArrow, isExpanded ? styles.itemArrowExpanded : ''].filter(Boolean).join(' '), children: _jsx(ChevronIcon, { width: "20", height: "20" }) }))] }), !isCollapsed && hasSubItems && isExpanded && (_jsx("div", { className: styles.subMenu, children: item.subItems.map(subItem => renderMenuItem(subItem, level + 1)) }))] }, item.id));
    };
    return (_jsxs("div", { className: styles.container, children: [_jsxs("div", { className: sideNavClasses, style: { width: isCollapsed ? '0px' : width }, ...props, children: [_jsxs("div", { className: [styles.header, (!headerText && !headerIcon) ? styles.headerEmpty : ''].filter(Boolean).join(' '), children: [!isCollapsed && headerIcon && (_jsx("div", { className: styles.headerIcon, children: headerIcon })), !isCollapsed && headerText && (_jsx(Label, { text: headerText, type: LabelType.HEADING, headingSize: HeadingSize.M, className: styles.headerText }))] }), _jsx("div", { className: styles.menu, children: menuItems.map(item => renderMenuItem(item)) }), !isCollapsed && (_jsx("div", { className: styles.toggleButton, onClick: handleToggleCollapse, title: "Collapse", children: "\u2190" }))] }), isCollapsed && (_jsx("div", { className: styles.floatingToggle, onClick: handleToggleCollapse, title: "Expand", children: "\u2192" }))] }));
};
