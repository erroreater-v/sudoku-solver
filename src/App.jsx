import { useState } from "react";
import "./App.css";

const EMPTY_BOARD = Array.from({ length: 9 }, () => Array(9).fill(0));

export default function SudokuSolver() {
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [isSolving, setIsSolving] = useState(false);
  const [error, setError] = useState("");

  // ---- INPUT HANDLING ----
  const handleInputChange = (row, col, value) => {
    // Allow clearing the cell
    if (value === "") {
      updateCell(row, col, 0);
      return;
    }

    // Only allow a single digit 1-9, ignore everything else
    if (!/^[1-9]$/.test(value)) {
      return;
    }

    updateCell(row, col, Number(value));
  };

  const updateCell = (row, col, num) => {
    setBoard((prevBoard) => {
      // Deep copy: map each row to a new array, don't mutate prevBoard
      const newBoard = prevBoard.map((r) => [...r]);
      newBoard[row][col] = num;
      return newBoard;
    });
  };

  // ---- SOLVER LOGIC ----

  // Checks if placing `num` at board[row][col] breaks any Sudoku rule
  const isValid = (grid, row, col, num) => {
    for (let i = 0; i < 9; i++) {
      // Check row and column
      if (grid[row][i] === num || grid[i][col] === num) return false;
    }

    // Check the 3x3 subgrid
    const boxRowStart = Math.floor(row / 3) * 3;
    const boxColStart = Math.floor(col / 3) * 3;
    for (let r = boxRowStart; r < boxRowStart + 3; r++) {
      for (let c = boxColStart; c < boxColStart + 3; c++) {
        if (grid[r][c] === num) return false;
      }
    }

    return true;
  };

  // Small helper: pause for `ms` milliseconds before continuing.
  // Awaiting this is what lets the browser actually repaint between steps —
  // without it, React batches everything and you'd only ever see the final result.
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // Async backtracking solver. Still mutates `grid` in place (our own private
  // copy, never the real state array) — but now every placement and every
  // backtrack is mirrored into React state via setBoard, with a delay so you
  // can watch it happen.
  const solveSudokuAnimated = async (grid, delay = 20) => {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (grid[row][col] === 0) {
          for (let num = 1; num <= 9; num++) {
            if (isValid(grid, row, col, num)) {
              grid[row][col] = num;

              // Show this attempt on screen. We pass a fresh copy of `grid`
              // to setBoard so React sees a new reference and re-renders.
              setBoard(grid.map((r) => [...r]));
              await sleep(delay);

              if (await solveSudokuAnimated(grid, delay)) {
                return true; // solution found further down the recursion
              }

              // That number didn't lead anywhere — backtrack and show it.
              grid[row][col] = 0;
              setBoard(grid.map((r) => [...r]));
              await sleep(delay);
            }
          }
          return false; // no number 1-9 works here -> trigger backtrack upstream
        }
      }
    }
    return true; // no empty cells left = solved
  };

  // ---- BUTTON HANDLER ----
  const handleSolveClick = async () => {
    setError("");
    setIsSolving(true);

    // Deep copy BEFORE mutating, so the solver never touches React state
    // directly — it only ever reaches React through setBoard calls above.
    const boardCopy = board.map((row) => [...row]);

    const solved = await solveSudokuAnimated(boardCopy, 20);

    if (!solved) {
      setError("This puzzle has no valid solution. Check your entries.");
    }

    setIsSolving(false);
  };

  const handleClear = () => {
    setBoard(EMPTY_BOARD.map((row) => [...row]));
    setError("");
  };

  // ---- UI ----
  return (
    <div className="sudoku-page">
      <h1 className="sudoku-title">Sudoku Solver by VANSH.DUBEY</h1>

      <div className="sudoku-grid">
        {board.map((rowArr, row) =>
          rowArr.map((cellValue, col) => {
            // Thicker borders every 3rd line to outline the 3x3 subgrids
            const borderClasses = [
              "sudoku-cell",
              col % 3 === 0 ? "border-left-thick" : "",
              col === 8 ? "border-right-thick" : "",
              row % 3 === 0 ? "border-top-thick" : "",
              row === 8 ? "border-bottom-thick" : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <input
                key={`${row}-${col}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={cellValue === 0 ? "" : cellValue}
                onChange={(e) => handleInputChange(row, col, e.target.value)}
                className={borderClasses}
              />
            );
          })
        )}
      </div>

      {error && <p className="sudoku-error">{error}</p>}

      <div className="sudoku-buttons">
        <button
          onClick={handleSolveClick}
          disabled={isSolving}
          className="btn btn-solve"
        >
          {isSolving ? "Solving for vansh..." : "Solved yee vansh is happy"}
        </button>

        <button onClick={handleClear} className="btn btn-clear for vansh">
          Clear
        </button>
      </div>
    </div>
  );
}