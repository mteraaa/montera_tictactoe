import { useState } from "react";
import { Board } from "./components/Board";
import type { Squares, MoveStack } from "./types/types";

export default function Game() {
  const [history, setHistory] = useState<MoveStack>([
    Array(9).fill(null) as Squares,
  ]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares: Squares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove: number) {
    if (nextMove === 0) {
      const squares = history[currentMove];
      const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
      ];

      let winner = null;
      for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (
          squares[a] &&
          squares[a] === squares[b] &&
          squares[a] === squares[c]
        ) {
          winner = squares[a];
          break;
        }
      }

      const isBoardFull = squares.every((square) => square !== null);
      const gameFinished = winner || isBoardFull;

      if (gameFinished) {
        setHistory([Array(9).fill(null) as Squares]);
        setCurrentMove(0);
        return;
      }
    }

    setCurrentMove(nextMove);
  }

  const moves = (
    <div className="fixed right-8 top-0 flex flex-col items-center justify-center min-h-screen w-80 space-y-4">
      {history.map((squares, move) => {
        let description;
        if (move > 0) {
          description = "Go to move #" + move;
        } else {
          description = "Go to game start";
        }

        return (
          <button
            key={move}
            onClick={() => jumpTo(move)}
            className="w-full bg-white border-2 border-blue-300 rounded-lg
                     text-blue-700 text-lg font-semibold py-4 px-6 shadow-md
                     hover:bg-blue-50 hover:border-blue-400 hover:shadow-lg
                     focus:bg-blue-50 focus:border-blue-400 focus:shadow-lg
                     transition-all duration-200 ease-in-out"
          >
            {description}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-blue-500">
      <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      <div className="w-1/3 flex flex-col items-center justify-center p-8 space-y-4">
        {moves}
      </div>
    </div>
  );
}
