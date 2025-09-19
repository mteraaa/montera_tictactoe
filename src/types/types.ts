export type Player = "X" | "O";

export type Move = "X" | "O" | null;

export type Squares = [Move, Move, Move, Move, Move, Move, Move, Move, Move];

export type MoveStack = Squares[];

export interface SquareProps {
  value: Move;
  onSquareClick: () => void;
}

export interface BoardProps {
  xIsNext: boolean;
  squares: Squares;
  onPlay: (nextSquares: Squares) => void;
}
