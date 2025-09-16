import { fillTheBoard, initBoard, updateBoardState } from "./board.js";
import {
  clearScreen,
  printBoard,
  printGameStatus,
  readInput,
} from "./common.js";
import { validateCoords, validateDifficulty } from "./validation.js";

export function isGameFailed(board, x, y) {
  return board[x][y].isBomb;
}

export async function runGame() {
  // read input, show the message about the size
  console.log("Set the map size x and y:");

  const sizeX = parseInt(await readInput("x"));
  const sizeY = parseInt(await readInput("y"));

  const difficulty = await readInput("Set the difficulty (easy, middle, hard)");
  validateDifficulty(difficulty);

  const initialBoard = initBoard({ x: sizeX, y: sizeY });
  const prefilledBoard = fillTheBoard(initialBoard, difficulty);

  clearScreen();
  printGameStatus({ size: { sizeX, sizeY }, difficulty });

  while (true) {
    const x = await readInput("Fill the coordinate x");
    const y = await readInput("Fill the coordinate y");

    try {
      validateCoords({ size: { sizeX, sizeY }, coords: { x, y } });
    } catch (e) {
      console.warn("Error: " + e.message);
      continue;
    }

    clearScreen();

    const [updatedBoard, isFailed] = updateBoardState(prefilledBoard, { x, y });
    printGameStatus({ size: { sizeX, sizeY }, difficulty });
    printBoard(updatedBoard, isFailed);
    console.log(`Last shot at coords: ${x} and ${y}`);
    if (isFailed) {
      console.log("You failed, 😞");
      break;
    }
  }
}
