import styles from './Search.module.css';
import SearchIcon from '../../../assets/icons/SearchIcon';
import {Input} from "../../atoms/Input";

export interface SearchProps {
  /**
   * Input value
   */
  value?: string;
  /**
   * Placeholder text for the search input
   */
  placeholder?: string;
  /**
   * Callback for value changes
   */
  onChange?: (value: string) => void;
  /**
   * Optional additional className for the container
   */
  className?: string;
}

/**
 * Search component for search functionality
 */
export const Search = ({
  value,
  placeholder,
  onChange,
  className = ''
}: SearchProps) => {
  const containerClasses = [
    styles.search,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      <Input
        value={value}
        placeholder={placeholder}
        onChange={onChange ? (e) => { onChange(e.target.value); } : undefined}
        leftIcon={<SearchIcon/>}
      />
    </div>
  );
};

export default Search;
