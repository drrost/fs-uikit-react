import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import styles from './TabPanel.module.css';
import { Label } from '../../atoms/Label';
import { ParagraphSize } from '../../atoms/Label/Label';
// Small helper to compose class names
const cn = (...v) => v.filter(Boolean).join(' ');
export const TabPanel = ({ tabs, initialActiveTab = 0, onTabChange, className = '', }) => {
    const [activeTabId, setActiveTabId] = useState(initialActiveTab);
    const handleTabClick = (tabId, disabled) => {
        if (disabled)
            return;
        setActiveTabId(tabId);
        onTabChange?.(tabId);
    };
    return (_jsx("div", { className: cn(styles.fsTabPanel, className), children: _jsxs("div", { className: styles.fsTabPanelTabs, children: [_jsx("div", { className: styles.fsTabPanelTabsbottom }), tabs.map((tab, index) => {
                    const isActive = index === activeTabId;
                    return (_jsxs("div", { className: cn(styles.fsTabPanelTab, isActive && styles.fsTabPanelTabActive, tab.disabled && styles.fsTabPanelTabDisabled), onClick: () => handleTabClick(index, tab.disabled), "aria-selected": isActive, role: "tab", children: [_jsx("div", { className: cn(styles.fsTabPanelTopIndicator, isActive && styles.fsTabPanelTopIndicatorActive) }), _jsx("div", { className: cn(styles.fsTabPanelBottomIndicator, isActive && styles.fsTabPanelBottomIndicatorActive) }), _jsx("div", { className: cn(styles.fsTabPanelLeftIndicator, isActive && styles.fsTabPanelLeftIndicatorActive) }), _jsx("div", { className: cn(styles.fsTabPanelRightIndicator, isActive && styles.fsTabPanelRightIndicatorActive) }), _jsx(Label, { text: tab.label, paragraphSize: ParagraphSize.SIZE_18, className: cn(styles.fsTabPanelTabLabel, isActive && styles.fsTabPanelTabLabelActive) })] }, tab.id));
                })] }) }));
};
export default TabPanel;
