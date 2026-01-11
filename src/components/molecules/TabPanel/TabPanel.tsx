import React, { useState } from 'react';
import styles from './TabPanel.module.css';
import { Label } from '../../atoms/Label';
import { ParagraphSize } from '../../atoms/Label/Label';

export interface TabItem {
  id: string;
  label: React.ReactNode;
  disabled?: boolean;
}

export interface TabPanelProps {
  tabs: TabItem[];
  initialActiveTab?: number;
  onTabChange?: (tabId: number) => void;
  className?: string;
}

// Small helper to compose class names
const cn = (...v: (string | false | undefined)[]) => v.filter(Boolean).join(' ');

export const TabPanel = ({
  tabs,
  initialActiveTab = 0,
  onTabChange,
  className = '',
}: TabPanelProps) => {
  const [activeTabId, setActiveTabId] = useState<number>(initialActiveTab);

  const handleTabClick = (tabId: number, disabled?: boolean) => {
    if (disabled) return;
    setActiveTabId(tabId);
    onTabChange?.(tabId);
  };

  return (
    <div className={cn(styles.fsTabPanel, className)}>
      <div className={styles.fsTabPanelTabs}>
        <div className={styles.fsTabPanelTabsbottom} />
        {tabs.map((tab, index) => {
          const isActive = index === activeTabId;

          return (
            <div
              key={tab.id}
              className={cn(
                styles.fsTabPanelTab,
                isActive && styles.fsTabPanelTabActive,
                tab.disabled && styles.fsTabPanelTabDisabled
              )}
              onClick={() => handleTabClick(index, tab.disabled)}
              aria-selected={isActive}
              role="tab"
            >
              <div
                className={cn(
                  styles.fsTabPanelTopIndicator,
                  isActive && styles.fsTabPanelTopIndicatorActive
                )}
              />
              <div
                className={cn(
                  styles.fsTabPanelBottomIndicator,
                  isActive && styles.fsTabPanelBottomIndicatorActive
                )}
              />
              <div
                className={cn(
                  styles.fsTabPanelLeftIndicator,
                  isActive && styles.fsTabPanelLeftIndicatorActive
                )}
              />
              <div
                className={cn(
                  styles.fsTabPanelRightIndicator,
                  isActive && styles.fsTabPanelRightIndicatorActive
                )}
              />
              <Label
                text={tab.label as string}
                paragraphSize={ParagraphSize.SIZE_18}
                className={cn(
                  styles.fsTabPanelTabLabel,
                  isActive && styles.fsTabPanelTabLabelActive
                )}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TabPanel;
