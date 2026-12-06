import { jsx as _jsx } from "react/jsx-runtime";
import { FilterButton } from '../../atoms/FilterButton';
import { cn } from '../../../utils/cn';
import styles from './FilterButtonGroup.module.css';
/** A controlled group of independently selectable filter buttons. */
export const FilterButtonGroup = ({ options, value, onChange, disabled = false, className, 'aria-label': ariaLabel, }) => (_jsx("div", { className: cn(styles.group, className), role: "group", "aria-label": ariaLabel, children: options.map(option => (_jsx(FilterButton, { label: option.label, count: option.count, selected: value.includes(option.value), disabled: disabled || option.disabled, onChange: selected => onChange(selected
            ? [...value, option.value]
            : value.filter(item => item !== option.value)) }, option.value))) }));
export default FilterButtonGroup;
