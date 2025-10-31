// // src/App.js
// import React, { useRef, useEffect, useState } from "react";

// function App() {
//   const canvasRef = useRef(null);
//   const [rows] = useState(5);
//   const [cols] = useState(5);
//   const [cellSize] = useState(80);

//   // Generate a random color string
//   const randomColor = () => {
//     const r = Math.floor(Math.random() * 256);
//     const g = Math.floor(Math.random() * 256);
//     const b = Math.floor(Math.random() * 256);
//     return `rgb(${r},${g},${b})`;
//   };

//   // Draw the grid onto the canvas context
//   const drawGrid = (ctx) => {
//     // clear canvas
//     ctx.clearRect(0, 0, cols * cellSize, rows * cellSize);
//     for (let r = 0; r < rows; r++) {
//       for (let c = 0; c < cols; c++) {
//         ctx.fillStyle = randomColor();
//         ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
//         ctx.strokeStyle = "white";
//         ctx.lineWidth = 2;
//         ctx.strokeRect(c * cellSize, r * cellSize, cellSize, cellSize);
//       }
//     }
//   };

//   const handleDraw = () => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     drawGrid(ctx);
//   };

//   // initial draw
//   useEffect(() => {
//     handleDraw();
//   }, []);

//   return (
//     <div style={{ textAlign: "center", paddingTop: "40px" }}>
//       <h2>🎨 Color Matrix Visualizer</h2>
//       <canvas
//         ref={canvasRef}
//         width={cols * cellSize}
//         height={rows * cellSize}
//         style={{ border: "2px solid #444", display: "block", margin: "20px auto" }}
//       />
//       <button
//         onClick={handleDraw}
//         style={{
//           padding: "10px 18px",
//           fontSize: "16px",
//           borderRadius: "8px",
//           border: "none",
//           cursor: "pointer",
//           backgroundColor: "#007bff",
//           color: "white",
//         }}
//       >
//         Change Colors
//       </button>
//     </div>
//   );
// }

// export default App;


// 
// //it show cell-r,c
// import React, { useRef, useEffect, useState } from "react";

// function App() {
//   const canvasRef = useRef(null);
//   const [rows] = useState(5);
//   const [cols] = useState(5);
//   const [cellSize] = useState(80);
//   const [hoverInfo, setHoverInfo] = useState(null);

//   const randomColor = () => {
//     const r = Math.floor(Math.random() * 256);
//     const g = Math.floor(Math.random() * 256);
//     const b = Math.floor(Math.random() * 256);
//     return `rgb(${r},${g},${b})`;
//   };

//   const drawGrid = (ctx) => {
//     ctx.clearRect(0, 0, cols * cellSize, rows * cellSize);
//     for (let r = 0; r < rows; r++) {
//       for (let c = 0; c < cols; c++) {
//         ctx.fillStyle = randomColor();
//         ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
//         ctx.strokeStyle = "white";
//         ctx.lineWidth = 2;
//         ctx.strokeRect(c * cellSize, r * cellSize, cellSize, cellSize);
//       }
//     }
//   };

//   const handleDraw = () => {
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d");
//     drawGrid(ctx);
//   };

//   useEffect(() => {
//     handleDraw();
//     const canvas = canvasRef.current;
//     // mouse move to show coordinates
//     const onMove = (e) => {
//       const rect = canvas.getBoundingClientRect();
//       const x = e.clientX - rect.left;
//       const y = e.clientY - rect.top;
//       const col = Math.floor(x / cellSize);
//       const row = Math.floor(y / cellSize);
//       if (col >= 0 && col < cols && row >= 0 && row < rows) {
//         setHoverInfo({ row: row + 1, col: col + 1 }); // 1-based for display
//       } else {
//         setHoverInfo(null);
//       }
//     };
//     canvas.addEventListener("mousemove", onMove);
//     canvas.addEventListener("mouseleave", () => setHoverInfo(null));
//     return () => {
//       canvas.removeEventListener("mousemove", onMove);
//       canvas.removeEventListener("mouseleave", () => setHoverInfo(null));
//     };
//   }, []);

//   return (
//     <div style={{ textAlign: "center", paddingTop: "30px" }}>
//       <h2>🎨 Color Matrix Visualizer</h2>
//       <canvas
//         ref={canvasRef}
//         width={cols * cellSize}
//         height={rows * cellSize}
//         style={{ border: "2px solid #444", display: "block", margin: "20px auto" }}
//       />
//       {hoverInfo && (
//         <div style={{ marginBottom: "10px" }}>
//           Hovering: Row {hoverInfo.row}, Col {hoverInfo.col}
//         </div>
//       )}
//       <button
//         onClick={handleDraw}
//         style={{
//           padding: "10px 18px",
//           fontSize: "16px",
//           borderRadius: "8px",
//           border: "none",
//           cursor: "pointer",
//           backgroundColor: "#007bff",
//           color: "white",
//         }}
//       >
//         Change Colors
//       </button>
//     </div>
//   );
// }

// export default App;


import React from 'react';
import ColorMatrix from './components/ColorMatrix';

function App() {
  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: 20 }}>Color Matrix Visualizer</h1>
      <ColorMatrix />
    </div>
  );
}

export default App;

