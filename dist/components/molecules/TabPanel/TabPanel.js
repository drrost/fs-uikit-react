import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import styles from './TabPanel.module.css';
import { Label } from '../../atoms/Label';
import { ParagraphSize } from '../../atoms/Label/Label';
import { cn } from '../../../utils/cn';
export const TabPanel = ({ tabs, initialActiveTab = 0, onTabChange, className = '', }) => {
    const [activeTabId, setActiveTabId] = useState(initialActiveTab);
    const handleTabClick = (tabId, disabled) => {
        if (disabled)
            return;
        setActiveTabId(tabId);
        onTabChange?.(tabId);
    };
    return (_jsx("div", { className: cn(styles.container, className), children: _jsxs("div", { className: styles.tabs, children: [_jsx("div", { className: styles.tabsBottom }), tabs.map((tab, index) => {
                    const isActive = index === activeTabId;
                    return (_jsxs("div", { className: cn(styles.tab, isActive && styles.tabActive, tab.disabled && styles.fsTabPanelTabDisabled), onClick: () => handleTabClick(index, tab.disabled), "aria-selected": isActive, role: "tab", children: [_jsx("div", { className: cn(styles.topIndicator, isActive && styles.topIndicatorActive) }), _jsx("div", { className: cn(styles.bottomIndicator, isActive && styles.bottomIndicatorActive) }), _jsx("div", { className: cn(styles.leftIndicator, isActive && styles.leftIndicatorActive) }), _jsx("div", { className: cn(styles.rightIndicator, isActive && styles.rightIndicatorActive) }), _jsxs("div", { className: styles.content, children: [_jsx(Label, { text: tab.label, paragraphSize: ParagraphSize.SIZE_18, className: cn(styles.label, isActive && styles.labelActive) }), tab.count !== undefined && (_jsx("span", { className: styles.badge, children: tab.count })), tab.alertCount !== undefined && (_jsx("span", { className: cn(styles.badge, styles.alertBadge), children: tab.alertCount }))] })] }, tab.id));
                })] }) }));
};
export default TabPanel;
