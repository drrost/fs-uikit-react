import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { DateTime } from './DateTime';
import styles from './RootNavPanel.module.css';
import { useCallback, useEffect, useState } from 'react';
import { Logo } from "../../atoms/Logo";
import { Label } from "../../atoms/Label";
import { HeadingSize, LabelType } from "../../atoms/Label/Label";
/**
 * RootNavPanel component with Logo and Label aligned to the left
 * and centered vertically with a height of 64px
 */
export const RootNavPanel = ({ className = '', logoAlt = 'Logo', logoImage, labelText, onLogoClick, ...props }) => {
    const [isVisible, setIsVisible] = useState(true);
    const handleToggleVisibility = useCallback(() => {
        setIsVisible(prevState => !prevState);
    }, []);
    // Add a keyboard shortcut (Alt+T) to toggle RootNavPanel visibility
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.altKey && (event.code === 'KeyT')) {
                handleToggleVisibility();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleToggleVisibility]);
    const rootNavPanelClasses = [
        styles.rootNavPanel,
        isVisible ? '' : styles.hidden,
        className
    ].filter(Boolean).join(' ');
    return (_jsx("div", { className: rootNavPanelClasses, ...props, children: _jsxs("div", { className: styles.content, children: [_jsxs("div", { className: styles.leftContent, children: [_jsx(Logo, { alt: logoAlt, image: logoImage, onClick: onLogoClick, className: styles.logo }), _jsx(Label, { text: labelText, type: LabelType.HEADING, headingSize: HeadingSize.S, className: styles.label })] }), _jsx("div", { children: _jsx(DateTime, {}) })] }) }));
};
export default RootNavPanel;
