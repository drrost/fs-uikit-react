import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import './TabPanel.module.css';
import { Label } from "../../atoms/Label";
import { ParagraphSize } from "../../atoms/Label/Label";
/**
 * TabPanel component for switching between different content views
 */
export const TabPanel = ({ tabs, initialActiveTab, onTabChange, className = '', }) => {
    // Initialize with initialActiveTab or first tab
    const [activeTabId, setActiveTabId] = useState(initialActiveTab || 0);
    // Handle tab click - internal state management
    const handleTabClick = (tabId, disabled) => {
        if (disabled)
            return;
        setActiveTabId(tabId);
        // Notify via callback if provided
        if (onTabChange) {
            onTabChange(tabId);
        }
    };
    const baseClass = 'fs-tab-panel';
    const tabsClass = `${baseClass}__tabs`;
    const tabsBottomClass = `${baseClass}__tabsbottom`;
    // Find the active tab
    // const activeTab = tabs.find(tab => tab.id === activeTabId);
    return (_jsx("div", { className: `${baseClass} ${className}`, children: _jsxs("div", { className: tabsClass, children: [_jsx("div", { className: tabsBottomClass }), tabs.map((tab, index) => {
                    const isActive = index === activeTabId;
                    const tabClass = `${baseClass}__tab ${isActive ? `${baseClass}__tab--active` : ''} ${tab.disabled ? `${baseClass}__tab--disabled` : ''}`;
                    const topIndicatorClass = `${baseClass}__top-indicator ${isActive ? `${baseClass}__top-indicator--active` : ''}`;
                    const leftIndicatorClass = `${baseClass}__left-indicator ${isActive ? `${baseClass}__left-indicator--active` : ''}`;
                    const rightIndicatorClass = `${baseClass}__right-indicator ${isActive ? `${baseClass}__right-indicator--active` : ''}`;
                    const bottomIndicatorClass = `${baseClass}__bottom-indicator ${isActive ? `${baseClass}__bottom-indicator--active` : ''}`;
                    return (_jsxs("div", { className: tabClass, onClick: () => { handleTabClick(index, tab.disabled); }, "aria-selected": isActive, role: "tab", children: [_jsx("div", { className: topIndicatorClass }), _jsx("div", { className: bottomIndicatorClass }), _jsx("div", { className: leftIndicatorClass }), _jsx("div", { className: rightIndicatorClass }), _jsx(Label, { text: tab.label, paragraphSize: ParagraphSize.SIZE_18, className: `${baseClass}__tab-label` })] }, tab.id));
                })] }) }));
};
export default TabPanel;
