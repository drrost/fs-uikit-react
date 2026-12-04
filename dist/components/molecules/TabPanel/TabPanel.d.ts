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
export declare const TabPanel: ({ tabs, initialActiveTab, onTabChange, className, }: TabPanelProps) => import("react/jsx-runtime").JSX.Element;
export default TabPanel;
