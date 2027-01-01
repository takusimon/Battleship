import { Ship } from "./ship.js";

function cell() {
  return {
    ship: null,
    attacked: false,
    state() {
      if (!this.attacked) return "";

      return this.ship === null ? "miss" : "hit";
    },
  };
}

function areCellsAvailable(shipCoordinates, grid) {
  return shipCoordinates.every(([x, y]) => grid[x][y].ship === null);
}

function makeGrid() {
  const grid = [];

  for (let i = 0; i < 10; i++) {
    const row = [];
    for (let j = 0; j < 10; j++) {
      row.push(cell());
    }
    grid.push(row);
  }
  return grid;
}

function makeShips() {
  const shipLengths = [5, 4, 4, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 2, 2];
  const ships = [];

  for (let shipLength of shipLengths) {
    ships.push(new Ship(shipLength));
  }

  return ships;
}

function getShipCoordinates([x, y], arrangement, length) {
  if (
    x >= 0 &&
    x < 10 &&
    y >= 0 &&
    y < 10 &&
    (arrangement === "vertial" || arrangement === "horizontal") &&
    length >= 2 &&
    length <= 5
  ) {
    const [dx, dy] = arrangement === "horizontal" ? [1, 0] : [0, 1];

    const coordinates = [];

    for (let i = 0; i < length; i++) {
      coordinates.push([x + dx * i, y + dy * i]);
    }

    const isValid = coordinates.every(
      ([x, y]) => x >= 0 && x < 10 && y >= 0 && y < 10,
    );
    return isValid ? coordinates : false;
  } else {
    throw new Error("Invalid Input");
  }
}

export { cell, makeGrid, makeShips, getShipCoordinates, areCellsAvailable };
