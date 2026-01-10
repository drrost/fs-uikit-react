import React, {useState} from 'react';
import './TabPanel.module.css';
import {Label} from "../../atoms/Label";
import {ParagraphSize} from "../../atoms/Label/Label";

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
export const TabPanel = ({
  tabs,
  initialActiveTab,
  onTabChange,
  className = '',
}: TabPanelProps) => {
  // Initialize with initialActiveTab or first tab
  const [activeTabId, setActiveTabId] = useState<number>(
    initialActiveTab || 0
  );

  // Handle tab click - internal state management
  const handleTabClick = (tabId: number, disabled?: boolean) => {
    if (disabled) return;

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

  return (
    <div className={`${baseClass} ${className}`}>
      <div className={tabsClass}>
        <div className={tabsBottomClass}/>
        {tabs.map((tab, index) => {
          const isActive = index === activeTabId;
          const tabClass = `${baseClass}__tab ${isActive ? `${baseClass}__tab--active` : ''} ${tab.disabled ? `${baseClass}__tab--disabled` : ''}`;
          const topIndicatorClass = `${baseClass}__top-indicator ${isActive ? `${baseClass}__top-indicator--active` : ''}`;
          const leftIndicatorClass = `${baseClass}__left-indicator ${isActive ? `${baseClass}__left-indicator--active` : ''}`;
          const rightIndicatorClass = `${baseClass}__right-indicator ${isActive ? `${baseClass}__right-indicator--active` : ''}`;
          const bottomIndicatorClass = `${baseClass}__bottom-indicator ${isActive ? `${baseClass}__bottom-indicator--active` : ''}`;

          return (
            <div
              key={tab.id}
              className={tabClass}
              onClick={() => { handleTabClick(index, tab.disabled); }}
              aria-selected={isActive}
              role="tab"
            >
              <div className={topIndicatorClass}/>
              <div className={bottomIndicatorClass}/>
              <div className={leftIndicatorClass}/>
              <div className={rightIndicatorClass}/>
              <Label
                text={tab.label as string}
                paragraphSize={ParagraphSize.SIZE_18}
                className={`${baseClass}__tab-label`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TabPanel;
