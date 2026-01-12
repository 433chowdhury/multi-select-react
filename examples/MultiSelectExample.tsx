import React, { useState } from 'react';
import { MultiSelect, Option } from '../src';
import '../src/styles.css';

const mockOptions: Option[] = [
  { id: '1', label: 'Apple' },
  { id: '2', label: 'Banana' },
  { id: '3', label: 'Cherry' },
  { id: '4', label: 'Date' },
  { id: '5', label: 'Elderberry' },
  { id: '6', label: 'Fig' },
  { id: '7', label: 'Grape' },
  { id: '8', label: 'Honeydew' },
];

export const MultiSelectExample = () => {
  const [selectedMulti, setSelectedMulti] = useState<(string | number)[]>([]);
  const [selectedSingle, setSelectedSingle] = useState<(string | number)[]>([]);

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Multi-Select Component Examples</h1>

      <div style={{ marginBottom: '40px' }}>
        <h2>Multi-Select (Multiple)</h2>
        <MultiSelect
          options={mockOptions}
          value={selectedMulti}
          onChange={setSelectedMulti}
          placeholder="Choose fruits..."
          isSearchable
          isMulti
          isClearable
        />
        <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
          Selected: {JSON.stringify(selectedMulti)}
        </div>
      </div>

      <div style={{ marginBottom: '40px' }}>
        <h2>Single-Select</h2>
        <MultiSelect
          options={mockOptions}
          value={selectedSingle}
          onChange={setSelectedSingle}
          placeholder="Choose a fruit..."
          isSearchable
          isMulti={false}
          isClearable
          closeMenuOnSelect
        />
        <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
          Selected: {JSON.stringify(selectedSingle)}
        </div>
      </div>

      <div>
        <h2>Disabled State</h2>
        <MultiSelect
          options={mockOptions}
          value={[]}
          onChange={() => {}}
          placeholder="This is disabled..."
          isDisabled
        />
      </div>
    </div>
  );
};

export default MultiSelectExample;
