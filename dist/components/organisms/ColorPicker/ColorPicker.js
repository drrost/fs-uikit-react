import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Input, InputType } from '../../atoms/Input';
import { cn } from '../../../utils/cn';
import styles from './ColorPicker.module.css';
// Apple Crayons sRGB components, rounded to 8-bit HEX values.
export const DEFAULT_COLOR_PALETTE = [
    '#000000', '#212121', '#424242', '#5E5E5E', '#797979', '#919191',
    '#929292', '#A9A9A9', '#C0C0C0', '#D6D6D6', '#EBEBEB', '#FFFFFF',
    '#941100', '#945200', '#929000', '#4F8F00', '#008F00', '#009051',
    '#009193', '#005493', '#011993', '#531B93', '#942193', '#941751',
    '#FF2600', '#FF9300', '#FFFB00', '#8EFA00', '#00F900', '#00FA92',
    '#00FDFF', '#0096FF', '#0433FF', '#9437FF', '#FF40FF', '#FF2F92',
    '#FF7E79', '#FFD479', '#FFFC79', '#D4FB79', '#73FA79', '#73FCD6',
    '#73FDFF', '#76D6FF', '#7A81FF', '#D783FF', '#FF85FF', '#FF8AD8'
];
// Names follow the macOS Crayons palette in pencil order.
const COLOR_NAMES = {
    '#000000': 'Licorice', '#212121': 'Lead',
    '#424242': 'Tungsten', '#5E5E5E': 'Iron',
    '#797979': 'Steel', '#919191': 'Tin',
    '#929292': 'Nickel', '#A9A9A9': 'Aluminum',
    '#C0C0C0': 'Magnesium', '#D6D6D6': 'Silver',
    '#EBEBEB': 'Mercury', '#FFFFFF': 'Snow',
    '#941100': 'Cayenne', '#945200': 'Mocha',
    '#929000': 'Asparagus', '#4F8F00': 'Fern',
    '#008F00': 'Clover', '#009051': 'Moss',
    '#009193': 'Teal', '#005493': 'Ocean',
    '#011993': 'Midnight', '#531B93': 'Eggplant',
    '#942193': 'Plum', '#941751': 'Maroon',
    '#FF2600': 'Maraschino', '#FF9300': 'Tangerine',
    '#FFFB00': 'Lemon', '#8EFA00': 'Lime',
    '#00F900': 'Spring', '#00FA92': 'Sea Foam',
    '#00FDFF': 'Turquoise', '#0096FF': 'Aqua',
    '#0433FF': 'Blueberry', '#9437FF': 'Grape',
    '#FF40FF': 'Magenta', '#FF2F92': 'Strawberry',
    '#FF7E79': 'Salmon', '#FFD479': 'Cantaloupe',
    '#FFFC79': 'Banana', '#D4FB79': 'Honeydew',
    '#73FA79': 'Flora', '#73FCD6': 'Spindrift',
    '#73FDFF': 'Ice', '#76D6FF': 'Sky',
    '#7A81FF': 'Orchid', '#D783FF': 'Lavender',
    '#FF85FF': 'Bubblegum', '#FF8AD8': 'Carnation'
};
const describeColor = (hex) => {
    const name = COLOR_NAMES[hex];
    return name ? `${name} · ${hex}` : hex;
};
const isHex = (value) => /^#[\da-f]{6}$/i.test(value);
const Pencil = ({ color }) => {
    const id = useId();
    const woodId = `${id}-wood`;
    const shadeId = `${id}-shade`;
    return (_jsxs(_Fragment, { children: [_jsx("span", { className: styles.pencilBody, style: { backgroundColor: color }, "aria-hidden": "true" }), _jsxs("svg", { viewBox: "0 0 32 140", preserveAspectRatio: "none", "aria-hidden": "true", children: [_jsxs("defs", { children: [_jsxs("linearGradient", { id: woodId, children: [_jsx("stop", { offset: "0", stopColor: "#B79A68" }), _jsx("stop", { offset: ".3", stopColor: "#E7D3A7" }), _jsx("stop", { offset: ".5", stopColor: "#F3E4C4" }), _jsx("stop", { offset: ".8", stopColor: "#D8BD8B" }), _jsx("stop", { offset: "1", stopColor: "#AA8C5A" })] }), _jsxs("linearGradient", { id: shadeId, children: [_jsx("stop", { offset: "0", stopColor: "#000", stopOpacity: ".3" }), _jsx("stop", { offset: ".4", stopColor: "#FFF", stopOpacity: ".2" }), _jsx("stop", { offset: "1", stopColor: "#000", stopOpacity: ".25" })] })] }), _jsx("path", { d: "M13.5 1Q16 0 18.5 1L32 46Q16 49 0 46Z", fill: `url(#${woodId})` }), _jsx("path", { d: "M8 20 3 44M12 21 9 45M16 21V45M20 21 24 45M23 20 29 44", fill: "none", stroke: "#A18453", strokeOpacity: ".25", strokeWidth: ".4" }), _jsx("path", { d: "M13.5 1Q16 0 18.5 1L23.3 17Q16 19 8.7 17Z", fill: color }), _jsx("path", { d: "M13.5 1Q16 0 18.5 1L23.3 17Q16 19 8.7 17Z", fill: `url(#${shadeId})` })] })] }));
};
export const ColorPicker = ({ value, onChange, palette = DEFAULT_COLOR_PALETTE, placeholder = '#RRGGBB', disabled = false, required = false, error = false, errorMessage, className, name, label = 'Color' }) => {
    const [draft, setDraft] = useState(value);
    const [isOpen, setIsOpen] = useState(false);
    const [wasBlurred, setWasBlurred] = useState(false);
    const [hoveredColor, setHoveredColor] = useState(null);
    const [focusedColor, setFocusedColor] = useState(null);
    const [panelPosition, setPanelPosition] = useState(null);
    const rootRef = useRef(null);
    const fieldRef = useRef(null);
    const triggerRef = useRef(null);
    const panelRef = useRef(null);
    const panelId = useId();
    const errorId = useId();
    const invalid = draft !== '' && !isHex(draft);
    const color = isHex(draft) ? draft.toUpperCase() : '';
    const previewColor = hoveredColor || focusedColor || color;
    const visibleError = error && errorMessage
        ? errorMessage
        : wasBlurred && invalid ? 'Use #RRGGBB format.' : undefined;
    useEffect(() => {
        setDraft(value);
        setWasBlurred(false);
    }, [value]);
    useEffect(() => {
        if (disabled)
            setIsOpen(false);
    }, [disabled]);
    useLayoutEffect(() => {
        if (!isOpen || disabled)
            return;
        const field = fieldRef.current;
        const panel = panelRef.current;
        const view = field?.ownerDocument.defaultView;
        if (!field || !panel || !view)
            return;
        const updatePosition = () => {
            const anchor = field.getBoundingClientRect();
            const menu = panel.getBoundingClientRect();
            const margin = 8;
            const gap = 4;
            const below = view.innerHeight - anchor.bottom - gap - margin;
            const above = anchor.top - gap - margin;
            const openAbove = menu.height > below && above > below;
            const top = openAbove
                ? anchor.top - menu.height - gap
                : anchor.bottom + gap;
            const maxTop = Math.max(margin, view.innerHeight - menu.height - margin);
            const maxLeft = Math.max(margin, view.innerWidth - menu.width - margin);
            setPanelPosition({
                top: Math.max(margin, Math.min(top, maxTop)),
                left: Math.max(margin, Math.min(anchor.left, maxLeft))
            });
        };
        updatePosition();
        view.addEventListener('resize', updatePosition);
        view.addEventListener('scroll', updatePosition, true);
        const observer = new ResizeObserver(updatePosition);
        observer.observe(field);
        observer.observe(panel);
        return () => {
            view.removeEventListener('resize', updatePosition);
            view.removeEventListener('scroll', updatePosition, true);
            observer.disconnect();
        };
    }, [isOpen, disabled]);
    const containsTarget = (target) => {
        return rootRef.current?.contains(target)
            || panelRef.current?.contains(target);
    };
    useEffect(() => {
        if (!isOpen)
            return;
        const buttons = panelRef.current?.querySelectorAll('button');
        const selected = panelRef.current?.querySelector('[aria-pressed="true"]');
        (selected || buttons?.[0])?.focus({ preventScroll: true });
        const closeOutside = (event) => {
            if (!containsTarget(event.target)) {
                setIsOpen(false);
            }
        };
        const doc = rootRef.current.ownerDocument;
        doc.addEventListener('pointerdown', closeOutside);
        return () => doc.removeEventListener('pointerdown', closeOutside);
    }, [isOpen]);
    const closeAndFocus = () => {
        setIsOpen(false);
        triggerRef.current?.focus();
    };
    const handlePaletteKey = (event) => {
        if (event.key === 'Tab') {
            closeAndFocus();
            return;
        }
        const buttons = Array.from(panelRef.current?.querySelectorAll('button') || []);
        const index = buttons.indexOf(event.target);
        const offsets = {
            ArrowRight: 1, ArrowLeft: -1, ArrowDown: 12, ArrowUp: -12
        };
        if (event.key in offsets && buttons.length) {
            event.preventDefault();
            const next = (index + offsets[event.key]) % buttons.length;
            buttons[(next + buttons.length) % buttons.length].focus();
        }
    };
    return (_jsxs("div", { ref: rootRef, className: cn(styles.colorPicker, className), onKeyDown: (event) => {
            if (event.key === 'Escape' && isOpen) {
                event.preventDefault();
                event.stopPropagation();
                closeAndFocus();
            }
        }, onBlur: (event) => {
            if (!containsTarget(event.relatedTarget)) {
                setIsOpen(false);
                setWasBlurred(true);
            }
        }, children: [_jsxs("div", { className: styles.field, ref: fieldRef, children: [_jsx(Input, { type: InputType.TEXT, value: draft, name: name, "aria-label": `${label} HEX`, "aria-describedby": visibleError ? errorId : undefined, pattern: "#[a-fA-F0-9]{6}", placeholder: placeholder, disabled: disabled, required: required, error: error || (wasBlurred && invalid), onChange: (event) => {
                            const next = event.target.value;
                            setDraft(next);
                            if (next === '' || isHex(next))
                                onChange(next.toUpperCase());
                        } }), _jsx("button", { ref: triggerRef, type: "button", className: styles.trigger, "aria-label": `Choose ${label.toLowerCase()}`, "aria-expanded": isOpen && !disabled, "aria-controls": isOpen ? panelId : undefined, disabled: disabled, onClick: () => {
                            setHoveredColor(null);
                            setFocusedColor(null);
                            setIsOpen(!isOpen);
                        }, children: _jsx("span", { className: cn(styles.swatch, !color && styles.empty), style: color ? { backgroundColor: color } : undefined }) }), isOpen && !disabled && createPortal(_jsxs("div", { ref: panelRef, id: panelId, role: "group", "aria-label": `${label} palette`, className: styles.panel, style: {
                            top: panelPosition?.top ?? 0,
                            left: panelPosition?.left ?? 0,
                            visibility: panelPosition ? 'visible' : 'hidden'
                        }, onKeyDown: handlePaletteKey, children: [_jsx("div", { className: styles.pencils, onMouseLeave: () => setHoveredColor(null), onBlur: (event) => {
                                    if (!event.currentTarget.contains(event.relatedTarget)) {
                                        setFocusedColor(null);
                                    }
                                }, children: palette.map((pencilColor, index) => {
                                    const hex = pencilColor.toUpperCase();
                                    const description = describeColor(hex);
                                    return (_jsx("button", { type: "button", className: styles.pencil, "aria-label": description, "aria-pressed": color === hex, title: description, onMouseEnter: () => setHoveredColor(hex), onFocus: () => setFocusedColor(hex), onClick: () => {
                                            setDraft(hex);
                                            setWasBlurred(false);
                                            onChange(hex);
                                            closeAndFocus();
                                        }, children: _jsx(Pencil, { color: hex }) }, `${hex}-${index}`));
                                }) }), _jsx("div", { className: styles.caption, "aria-live": "polite", children: describeColor(previewColor) || '\u00A0' })] }), rootRef.current.ownerDocument.body)] }), visibleError && (_jsx("div", { id: errorId, className: styles.errorMessage, role: "alert", children: visibleError }))] }));
};
export default ColorPicker;
