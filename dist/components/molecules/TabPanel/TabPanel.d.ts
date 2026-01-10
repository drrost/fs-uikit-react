import React from 'react';
import './TabPanel.module.css';
export interface TabItem {
    /**
     * Unique identifier for the tab
     */
    id: string;
    /**
     * Tab label
     */
    label: React.ReactNode;
    /**
     * Whether the tab is disabled
     */
    disabled?: boolean;
}
export interface TabPanelProps {
    /**
     * Array of tab items
     */
    tabs: TabItem[];
    /**
     * Initial active tab ID (only used for initialization)
     */
    initialActiveTab?: number;
    /**
     * Callback when a tab is selected
     */
    onTabChange?: (tabId: number) => void;
    /**
     * Optional additional className
     */
    className?: string;
}
/**
 * TabPanel component for switching between different content views
 */
export declare const TabPanel: ({ tabs, initialActiveTab, onTabChange, className, }: TabPanelProps) => import("react/jsx-runtime").JSX.Element;
export default TabPanel;
