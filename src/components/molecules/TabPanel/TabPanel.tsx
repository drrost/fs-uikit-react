import React, { useState } from 'react';
import styles from './TabPanel.module.css';
import { Label } from '../../atoms/Label';
import { ParagraphSize } from '../../atoms/Label/Label';
import {cn} from '../../../utils/cn';

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
  count?: number;
  alertCount?: number;
}

export interface TabPanelProps {
  tabs: TabItem[];
  initialActiveTab?: number;
  onTabChange?: (tabId: number) => void;
  className?: string;
}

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
    <div className={cn(styles.container, className)}>
      <div className={styles.tabs}>
        <div className={styles.tabsBottom} />
        {tabs.map((tab, index) => {
          const isActive = index === activeTabId;

          return (
            <div
              key={tab.id}
              className={cn(
                styles.tab,
                isActive && styles.tabActive,
                tab.disabled && styles.fsTabPanelTabDisabled
              )}
              onClick={() => handleTabClick(index, tab.disabled)}
              aria-selected={isActive}
              role="tab"
            >
              <div
                className={cn(
                  styles.topIndicator,
                  isActive && styles.topIndicatorActive
                )}
              />
              <div
                className={cn(
                  styles.bottomIndicator,
                  isActive && styles.bottomIndicatorActive
                )}
              />
              <div
                className={cn(
                  styles.leftIndicator,
                  isActive && styles.leftIndicatorActive
                )}
              />
              <div
                className={cn(
                  styles.rightIndicator,
                  isActive && styles.rightIndicatorActive
                )}
              />
              <div className={styles.content}>
                <Label
                  text={tab.label}
                  paragraphSize={ParagraphSize.SIZE_18}
                  className={cn(
                    styles.label,
                    isActive && styles.labelActive
                  )}
                />
                {tab.count !== undefined && (
                  <span className={styles.badge}>{tab.count}</span>
                )}
                {tab.alertCount !== undefined && (
                  <span className={cn(styles.badge, styles.alertBadge)}>
                    {tab.alertCount}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TabPanel;
