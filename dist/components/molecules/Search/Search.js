import { jsx as _jsx } from "react/jsx-runtime";
import styles from './Search.module.css';
import SearchIcon from '../../../assets/icons/SearchIcon';
import { Input } from "../../atoms/Input";
/**
 * Search component for search functionality
 */
export const Search = ({ value, placeholder, onChange, className = '' }) => {
    const containerClasses = [
        styles.search,
        className
    ].filter(Boolean).join(' ');
    return (_jsx("div", { className: containerClasses, children: _jsx(Input, { value: value, placeholder: placeholder, onChange: onChange ? (e) => { onChange(e.target.value); } : undefined, leftIcon: _jsx(SearchIcon, {}) }) }));
};
export default Search;
