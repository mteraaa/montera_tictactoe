import type { SquareProps } from "../types/types";

export function Square({ value, onSquareClick }: SquareProps) {
  let textColor;
  if (value === "X") {
    textColor = "text-red-600";
  } else {
    textColor = "text-blue-700";
  }

  return (
    <button
      className={`w-40 h-40 bg-white border border-white rounded
           ${textColor} text-5xl font-bold shadow
           hover:bg-gray-100 hover:shadow-lg
           focus:bg-gray-100 focus:shadow-lg
           disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}
