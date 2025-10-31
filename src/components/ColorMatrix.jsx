import React, { useState } from 'react';
import ColorPicker from './ColorPicker';

const ColorMatrix = () => {
  const rows = 10;
  const cols = 10;

  // Initialize matrix with default grey color
  const [matrix, setMatrix] = useState(
    Array(rows).fill(null).map(() => Array(cols).fill('#cccccc'))
  );

  // Selected color for painting cells
  const [selectedColor, setSelectedColor] = useState('#FF6633');

  // Change color of a specific cell
  const changeColor = (row, col) => {
    const newMatrix = matrix.map((r, rIdx) =>
      r.map((c, cIdx) => (rIdx === row && cIdx === col ? selectedColor : c))
    );
    setMatrix(newMatrix);
  };

  return (
    <div style={{ maxWidth: 350, margin: '20px auto' }}>
      <ColorPicker selectedColor={selectedColor} onColorChange={setSelectedColor} />
      <div
        className="matrix-container"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 30px)`,
          gap: '4px',
          marginTop: 20,
        }}
      >
        {matrix.map((row, rIdx) =>
          row.map((color, cIdx) => (
            <div
              key={`${rIdx}-${cIdx}`}
              onClick={() => changeColor(rIdx, cIdx)}
              style={{
                backgroundColor: color,
                width: 30,
                height: 30,
                border: '1px solid #999',
                cursor: 'pointer',
                borderRadius: 4,
                transition: 'background-color 0.3s',
              }}
              title={`Row ${rIdx + 1}, Col ${cIdx + 1}`}
              aria-label={`Cell at row ${rIdx + 1} and column ${cIdx + 1}`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  changeColor(rIdx, cIdx);
                }
              }}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ColorMatrix;
