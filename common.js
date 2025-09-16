import readline from "node:readline";
import { getSymbol, getSymbolWithBombs } from "./board.js";

export function printBoard(board, isFailed) {
  const rowAbove = [];
  for (let i = 0; i < board.length; i++) {
    rowAbove.push(i);
  }

  console.log(`\t${rowAbove.join("\t")}`);

  for (let i = 0; i < board.length; i++) {
    const row = board[i];
    const symbols = row.map(isFailed ? getSymbolWithBombs : getSymbol);
    console.log(`${i}\t${symbols.join("\t")}\t${i}`);
  }

  console.log(`\t${rowAbove.join("\t")}`);
}

export async function readInput(question) {
  const result = await new Promise((res) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    rl.question(`${question}: `, (input) => {
      rl.close();
      res(input);
    });
  });
  return result;
}

export function printGameStatus({ size: { sizeX, sizeY }, difficulty }) {
  console.log(`Current board size: ${sizeX}x${sizeY}`);
  console.log(`Selected difficulty ${difficulty}`);
}

export function clearScreen() {
  process.stdout.write("\x1B[2J\x1B[3J\x1B[H");
}
