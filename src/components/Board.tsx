import { Square } from "./Square";
import { calculateWinner } from "../utils/calculateWinner";
import type { BoardProps, Squares } from "../types/types";

export function Board({ xIsNext, squares, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice() as Squares;
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    let currentPlayer;
    if (xIsNext) {
      currentPlayer = "X";
    } else {
      currentPlayer = "O";
    }
    status = "Next player: " + currentPlayer;
  }

  return (
    <>
      <div className="w-2/3 min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center justify-center">
          <div className="text-white text-xl font-bold mb-8 text-center">
            {status}
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex gap-6">
              <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
              <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
              <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
            </div>
            <div className="flex gap-6">
              <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
              <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
              <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
            </div>
            <div className="flex gap-6">
              <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
              <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
              <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
