import React from 'react';

const ColorPicker = ({ selectedColor, onColorChange }) => {
  const colors = [
    '#FF6633', '#FFB399', '#FF33FF', '#FFFF99',
    '#00B3E6', '#E6B333', '#3366E6', '#999966',
    '#99FF99', '#B34D4D', '#80B300', '#809900',
    '#E6B3B3', '#6680B3', '#66991A', '#FF99E6',
  ];

  return (
    <div style={{ margin: '10px 0', textAlign: 'center' }}>
      <label htmlFor="color-input" style={{ marginRight: '8px', fontWeight: 'bold' }}>
        Select Color:
      </label>
      <input
        type="color"
        id="color-input"
        value={selectedColor}
        onChange={(e) => onColorChange(e.target.value)}
        style={{ width: 50, height: 30, border: 'none', cursor: 'pointer' }}
      />
      <div style={{ marginTop: 10, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 8 }}>
        {colors.map((color) => (
          <div
            key={color}
            onClick={() => onColorChange(color)}
            style={{
              backgroundColor: color,
              width: 30,
              height: 30,
              borderRadius: 4,
              cursor: 'pointer',
              border: color === selectedColor ? '3px solid black' : '1px solid #ccc',
              boxShadow: color === selectedColor ? '0 0 5px black' : 'none',
            }}
            title={color}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onColorChange(color);
              }
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorPicker;
