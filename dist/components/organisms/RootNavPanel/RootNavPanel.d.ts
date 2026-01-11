import './RootNavPanel.module.css';
export interface RootNavPanelProps {
    /**
     * Optional additional className
     */
    className?: string;
    /**
     * Logo alt text
     */
    logoAlt?: string;
    /**
     * Logo image source
     */
    logoImage?: string;
    /**
     * Label text
     */
    labelText: string;
    /**
     * Optional onClick handler for the logo
     */
    onLogoClick?: () => void;
}
/**
 * RootNavPanel component with Logo and Label aligned to the left
 * and centered vertically with a height of 64px
 */
export declare const RootNavPanel: ({ className, logoAlt, logoImage, labelText, onLogoClick, ...props }: RootNavPanelProps) => import("react/jsx-runtime").JSX.Element;
export default RootNavPanel;
