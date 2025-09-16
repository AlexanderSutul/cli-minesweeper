import { BOMB, CHECK, EMPTY, EXPLODE } from "./constants.js";
import { isGameFailed } from "./game.js";

export function calculateMines(size, difficulty) {
  switch (difficulty) {
    case "easy":
      return Math.round(size / 4);
    case "middle":
      return Math.round(size / 3);
    case "hard":
      return Math.round(size / 2);
  }
}

export function getSymbol(cell) {
  if (cell.selected && cell.isBomb) return EXPLODE;
  if (cell.selected && !cell.isBomb) return CHECK;
  return EMPTY;
}

export function getSymbolWithBombs(cell) {
  if (cell.selected && cell.isBomb) return EXPLODE;
  if (cell.selected && !cell.isBomb) return CHECK;
  if (!cell.selected && cell.isBomb) return BOMB;
  return EMPTY;
}

const random = () => Math.random() < 0.5;

export function fillTheBoard(board, difficulty) {
  let minesAmount = calculateMines(board.length * board[0].length, difficulty);

  const fillCell = (cell) => {
    if (minesAmount <= 0) {
      return { ...cell, isBomb: false };
    }
    const isBomb = random(); // true or false
    if (isBomb) {
      minesAmount--;
      return { ...cell, isBomb: true };
    }
    return cell;
  };

  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[0].length; j++) {
      board[i][j] = fillCell(board[i][j]);
    }
  }
  return board;
}

export function updateBoardState(board, { x, y }) {
  board[x][y] = { ...board[x][y], selected: true };
  if (isGameFailed(board, x, y)) {
    return [board, true];
  }
  return [board, false];
}

export function initBoard({ x, y }) {
  const board = [];
  for (let i = 0; i < x; i++) {
    const row = Array(y).fill({ selected: false, isBomb: false });
    board.push(row);
  }
  return board;
}
