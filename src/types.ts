/**
 * Option interface for the multi-select component
 */
export interface Option {
  id: string | number;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  [key: string]: any;
}

/**
 * Multi-select component props
 */
export interface MultiSelectProps {
  options: Option[];
  value: (string | number)[];
  onChange: (selected: (string | number)[]) => void;
  placeholder?: string;
  isSearchable?: boolean;
  isMulti?: boolean;
  isClearable?: boolean;
  isDisabled?: boolean;
  maxHeight?: number;
  className?: string;
  closeMenuOnSelect?: boolean;
  formatOptionLabel?: (option: Option) => React.ReactNode;
  onBlur?: () => void;
  onFocus?: () => void;
  noOptionsMessage?: string;
}

/**
 * Menu state for the component
 */
export interface MenuState {
  isOpen: boolean;
  highlightedIndex: number;
}
