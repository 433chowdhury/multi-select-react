# Multi-Select React Component - Quick Start Guide

## Project Structure

```
multi-select-react/
├── src/
│   ├── components/
│   │   └── MultiSelect.tsx        # Main component
│   ├── hooks/
│   │   ├── useKeyboard.ts         # Keyboard navigation hook
│   │   └── useClickOutside.ts     # Click outside detection hook
│   ├── types.ts                   # TypeScript interfaces
│   ├── styles.css                 # Component styles
│   └── index.ts                   # Public exports
├── examples/
│   └── MultiSelectExample.tsx     # Usage examples
├── dist/                          # Build output (generated)
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

### 1. Install Dependencies

```bash
cd multi-select-react
npm install
```

### 2. Build the Package

```bash
npm run build
```

### 3. Development Watch Mode

```bash
npm run dev
```

## Component Features

✅ **Multi & Single Select** - Toggle between multiple and single selection modes
✅ **Search/Filter** - Built-in search functionality 
✅ **Keyboard Navigation** - Arrow keys, Enter, Escape support
✅ **Accessible** - WCAG compliant with proper ARIA attributes
✅ **Type-Safe** - Full TypeScript support
✅ **Customizable** - Custom labels, icons, styling
✅ **Zero Dependencies** - Only requires React

## Core Props

```typescript
interface MultiSelectProps {
  options: Option[];                    // Array of selectable options
  value: (string | number)[];          // Selected values
  onChange: (selected: (string | number)[]) => void;
  placeholder?: string;                // Placeholder text
  isSearchable?: boolean;              // Enable search (default: true)
  isMulti?: boolean;                   // Multi-select mode (default: true)
  isClearable?: boolean;               // Show clear button (default: true)
  isDisabled?: boolean;                // Disable component (default: false)
  closeMenuOnSelect?: boolean;         // Close menu after selection
  formatOptionLabel?: (option: Option) => React.ReactNode;  // Custom label renderer
  noOptionsMessage?: string;           // Message when no options match
}
```

## Usage Example

```tsx
import { MultiSelect } from '@tchowdhury/multi-select-react';
import '@tchowdhury/multi-select-react/styles';

function App() {
  const [selected, setSelected] = React.useState([]);

  const options = [
    { id: '1', label: 'Option 1' },
    { id: '2', label: 'Option 2' },
    { id: '3', label: 'Option 3' },
  ];

  return (
    <MultiSelect
      options={options}
      value={selected}
      onChange={setSelected}
      placeholder="Select options..."
      isSearchable
      isMulti
      isClearable
    />
  );
}
```

## Keyboard Navigation

- **Arrow Down** - Move to next option / Open menu
- **Arrow Up** - Move to previous option
- **Enter** - Select highlighted option
- **Escape** - Close menu
- **Backspace** - Remove last selected option (in multi-select)
- **Tab** - Navigate away

## Accessibility Features

- ARIA labels and roles (combobox, listbox, option)
- Keyboard-navigable menu
- Focus management
- High contrast support
- Reduced motion support

## Publishing to NPM

```bash
# Update version in package.json
npm version patch|minor|major

# Build the package
npm run build

# Publish (requires npm account)
npm publish

# Or publish as scoped package
npm publish --access public
```

## Customization Examples

### Custom Label Rendering
```tsx
<MultiSelect
  options={options}
  value={selected}
  onChange={setSelected}
  formatOptionLabel={(option) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      {option.icon}
      <span>{option.label}</span>
    </div>
  )}
/>
```

### Custom Styling
```tsx
<MultiSelect
  options={options}
  value={selected}
  onChange={setSelected}
  className="my-custom-select"
/>
```

```css
.my-custom-select .multi-select-control {
  background-color: #f9f9f9;
  border: 2px solid #1890ff;
}
```

## Development Notes

- Component uses React hooks internally
- Fully controlled component (value managed by parent)
- CSS is included as a separate import
- TypeScript definitions are auto-generated on build
- ESM and CJS formats are both generated

## License

MIT
