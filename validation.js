import { VALID_DIFFICULTIES } from "./constants.js";

export function validateDifficulty(difficulty) {
  if (!VALID_DIFFICULTIES.includes(difficulty))
    throw new Error(
      `Provided difficulty must be in ${VALID_DIFFICULTIES.join(",")}`
    );
}

export function validateCoords({ size: { sizeX, sizeY }, coords: { x, y } }) {
  const errText = (axis, value) => `${axis} coord must be from 0 to ${value}`;
  if (x < 0 || x > sizeX) throw new Error(errText("X", sizeX));
  if (y < 0 || y > sizeY) throw new Error(errText("Y", sizeY));
}
