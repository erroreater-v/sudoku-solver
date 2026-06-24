# Interactive Sudoku Solver & Visualizer

A responsive full-stack frontend application built to visualize the classic backtracking algorithm in real-time. This project explores the intersection of core Data Structures & Algorithms (DSA) and React's state management ecosystem.

## 🚀 Features
- **Real-time Backtracking Visualization:** Watch the algorithm test numbers, hit dead-ends, and backtrack dynamically on the UI grid.
- **Smart Validation:** Prevents illegal user inputs (non-digits or board-rule violations) during the initial board setup.
- **Optimized Rendering:** Built using decoupled component layouts to minimize unnecessary React re-renders during rapid state changes.

## 🧠 The DSA Behind It
The solver uses a deterministic **Backtracking (Depth-First Search)** approach over a decision space of 1 to 9 for each empty cell. 
- **Time Complexity:** $O(9^{m})$ where $m$ is the number of empty spaces. While upper-bounded by a massive combinatorial space, local constraints drastically prune the search tree.
- **Space Complexity:** $O(1)$ auxiliary space as the grid is solved in-place over a deep copy of the board matrix, maintaining a max recursion depth of 81.

## 🛠️ Tech Stack
- **Frontend:** React (Hooks: `useState`, `useCallback`, `useRef`)
- **Build Tool:** Vite
- **Styling:** CSS3 / Tailwind CSS

## ⚡ How to Run Locally
1. Clone the repository:
```bash
   git clone <https://github.com/erroreater-v/sudoku-solver>