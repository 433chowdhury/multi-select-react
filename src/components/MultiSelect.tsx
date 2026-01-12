import React, { useState, useCallback, useMemo } from 'react';
import { Option, MultiSelectProps } from '../types';
import { useClickOutside } from '../hooks/useClickOutside';
import { useKeyboard } from '../hooks/useKeyboard';
import '../styles.css';

/**
 * MultiSelect Component
 * A flexible, accessible, customizable multi-select dropdown component
 */
export const MultiSelect = React.forwardRef<HTMLDivElement, MultiSelectProps>(
  (
    {
      options,
      value,
      onChange,
      placeholder = 'Select options...',
      isSearchable = true,
      isMulti = true,
      isClearable = true,
      isDisabled = false,
      maxHeight = 300,
      className,
      closeMenuOnSelect = !isMulti,
      formatOptionLabel,
      onBlur,
      onFocus,
      noOptionsMessage = 'No options',
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchValue, setSearchValue] = useState('');
    const [highlightedIndex, setHighlightedIndex] = useState(0);
    const containerRef = useClickOutside(() => {
      setIsOpen(false);
      onBlur?.();
    }, isOpen);

    // Filter options based on search
    const filteredOptions = useMemo(() => {
      if (!isSearchable || !searchValue) return options;
      const lowerSearch = searchValue.toLowerCase();
      return options.filter((opt) =>
        opt.label.toLowerCase().includes(lowerSearch)
      );
    }, [options, isSearchable, searchValue]);

    // Get selected options
    const selectedOptions = useMemo(
      () => options.filter((opt) => value.includes(opt.id)),
      [options, value]
    );

    // Handle option selection
    const handleSelectOption = useCallback(
      (option: Option) => {
        if (option.disabled) return;

        let newValue: (string | number)[];

        if (isMulti) {
          newValue = value.includes(option.id)
            ? value.filter((v) => v !== option.id)
            : [...value, option.id];
        } else {
          newValue = value.includes(option.id) ? [] : [option.id];
        }

        onChange(newValue);

        if (closeMenuOnSelect && (!isMulti || !isSearchable)) {
          setIsOpen(false);
        }

        setSearchValue('');
        setHighlightedIndex(0);
      },
      [value, onChange, isMulti, closeMenuOnSelect, isSearchable]
    );

    // Handle removing a selected option
    const handleRemoveOption = useCallback(
      (optionId: string | number) => {
        onChange(value.filter((v) => v !== optionId));
      },
      [value, onChange]
    );

    // Handle clear all
    const handleClearAll = useCallback(
      (e: React.MouseEvent) => {
        e.stopPropagation();
        onChange([]);
        setSearchValue('');
      },
      [onChange]
    );

    // Keyboard navigation
    useKeyboard(
      {
        onArrowDown: () => {
          if (!isOpen) {
            setIsOpen(true);
          } else {
            setHighlightedIndex((prev) =>
              prev < filteredOptions.length - 1 ? prev + 1 : 0
            );
          }
        },
        onArrowUp: () => {
          if (isOpen) {
            setHighlightedIndex((prev) =>
              prev > 0 ? prev - 1 : filteredOptions.length - 1
            );
          }
        },
        onEnter: () => {
          if (isOpen && filteredOptions[highlightedIndex]) {
            handleSelectOption(filteredOptions[highlightedIndex]);
          }
        },
        onEscape: () => {
          if (isOpen) {
            setIsOpen(false);
            onBlur?.();
          }
        },
        onBackspace: () => {
          if (!searchValue && isMulti && value.length > 0) {
            handleRemoveOption(value[value.length - 1]);
          }
        },
      },
      isOpen
    );

    const handleControlClick = () => {
      if (!isDisabled) {
        setIsOpen(!isOpen);
        if (!isOpen) {
          onFocus?.();
        } else {
          onBlur?.();
        }
      }
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setSearchValue(e.target.value);
      setHighlightedIndex(0);
      if (!isOpen) {
        setIsOpen(true);
      }
    };

    return (
      <div
        ref={(node) => {
          if (containerRef) {
            (containerRef.current as any) = node;
          }
          if (ref) {
            if (typeof ref === 'function') {
              ref(node);
            } else {
              ref.current = node;
            }
          }
        }}
        className={`multi-select-container ${className || ''}`}
      >
        <div
          className={`multi-select-control ${isDisabled ? 'disabled' : ''} ${
            isOpen ? 'open' : ''
          }`}
          onClick={handleControlClick}
          role="combobox"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          tabIndex={isDisabled ? -1 : 0}
        >
          <div className="multi-select-input-container">
            {selectedOptions.length === 0 ? (
              isOpen && isSearchable ? (
                <input
                  type="text"
                  className="multi-select-search-input"
                  placeholder={placeholder}
                  value={searchValue}
                  onChange={handleSearchChange}
                  onClick={(e) => e.stopPropagation()}
                  autoFocus
                  aria-label="Search options"
                />
              ) : (
                <span
                  className="multi-select-search-input"
                  style={{ color: '#bfbfbf' }}
                >
                  {placeholder}
                </span>
              )
            ) : (
              <>
                {selectedOptions.map((opt) => (
                  <div key={opt.id} className="multi-select-value">
                    {formatOptionLabel ? formatOptionLabel(opt) : opt.label}
                    {isMulti && (
                      <button
                        className="multi-select-value-remove"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveOption(opt.id);
                        }}
                        aria-label={`Remove ${opt.label}`}
                        type="button"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
                {isOpen && isSearchable && (
                  <input
                    type="text"
                    className="multi-select-search-input"
                    placeholder="Search..."
                    value={searchValue}
                    onChange={handleSearchChange}
                    onClick={(e) => e.stopPropagation()}
                  />
                )}
              </>
            )}
          </div>

          <div className="multi-select-indicators">
            {isClearable && value.length > 0 && (
              <button
                className="multi-select-clear-button"
                onClick={handleClearAll}
                type="button"
                aria-label="Clear all"
              >
                ×
              </button>
            )}
            <div className={`multi-select-caret ${isOpen ? 'open' : ''}`}>
              ▼
            </div>
          </div>
        </div>

        {isOpen && (
          <ul
            className="multi-select-menu"
            role="listbox"
            style={{ maxHeight }}
          >
            {filteredOptions.length === 0 ? (
              <div className="multi-select-no-options">{noOptionsMessage}</div>
            ) : (
              filteredOptions.map((option, index) => (
                <li
                  key={option.id}
                  className={`multi-select-option ${
                    index === highlightedIndex ? 'highlighted' : ''
                  } ${value.includes(option.id) ? 'selected' : ''} ${
                    option.disabled ? 'disabled' : ''
                  }`}
                  onClick={() => handleSelectOption(option)}
                  onMouseEnter={() => setHighlightedIndex(index)}
                  role="option"
                  aria-selected={value.includes(option.id)}
                >
                  {isMulti && (
                    <div className="multi-select-option-checkbox">
                      {value.includes(option.id) && '✓'}
                    </div>
                  )}
                  {formatOptionLabel ? formatOptionLabel(option) : option.label}
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    );
  }
);

MultiSelect.displayName = 'MultiSelect';
