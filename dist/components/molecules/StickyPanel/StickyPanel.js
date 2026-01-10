import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import './StickyPanel.module.css';
import { Button } from "../../atoms/Button";
import { ButtonVariant } from "../../atoms/Button/Button";
/**
 * StickyPanel component that sticks to the bottom of the page
 * Used for form actions like save, cancel, delete
 */
export const StickyPanel = ({ primaryButtonText, onPrimaryButtonClick, primaryButtonDisabled = false, primaryButtonLoading = false, secondaryButtonText, onSecondaryButtonClick, destructiveButtonText, onDestructiveButtonClick, className = '', children, }) => {
    const baseClass = 'fs-sticky-panel';
    const panelRef = useRef(null);
    const [width, setWidth] = useState('100%');
    useEffect(() => {
        // Function to update the panel width based on the parent container
        const updatePanelWidth = () => {
            if (panelRef.current) {
                // Find the closest .main or .container element
                const mainElement = document.querySelector('.main');
                if (mainElement) {
                    const mainWidth = mainElement.clientWidth;
                    setWidth(`${mainWidth}px`);
                }
            }
        };
        // Update width on mount
        updatePanelWidth();
        // Update width on window resize
        window.addEventListener('resize', updatePanelWidth);
        return () => {
            window.removeEventListener('resize', updatePanelWidth);
        };
    }, []);
    const style = {
        width,
    };
    return (_jsx("div", { className: `${baseClass} ${className}`, ref: panelRef, style: style, children: _jsxs("div", { className: `${baseClass}__content`, children: [children, _jsxs("div", { className: `${baseClass}__buttons`, children: [destructiveButtonText && onDestructiveButtonClick && (_jsx(Button, { title: destructiveButtonText, variant: ButtonVariant.DESTRUCTIVE, onClick: onDestructiveButtonClick, className: `${baseClass}__button` })), _jsxs("div", { className: `${baseClass}__primary-actions`, children: [primaryButtonText && onPrimaryButtonClick && (_jsx(Button, { title: primaryButtonText, variant: ButtonVariant.PRIMARY, onClick: onPrimaryButtonClick, disabled: primaryButtonDisabled, loading: primaryButtonLoading, className: `${baseClass}__button` })), secondaryButtonText && onSecondaryButtonClick && (_jsx(Button, { title: secondaryButtonText, variant: ButtonVariant.SECONDARY, onClick: onSecondaryButtonClick, className: `${baseClass}__button` }))] })] })] }) }));
};
export default StickyPanel;
