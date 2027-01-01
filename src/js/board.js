import {
  areCellsAvailable,
  getShipCoordinates,
  makeGrid,
  makeShips,
} from "./utilities.js";

class GameBoard {
  #grid = makeGrid();
  #unplacedShips = makeShips();
  #placedShips = [];
  #missedAttacks = new Set();


  placeShip(coordinates, arrangement) {
    const ship = this.#unplacedShips[0];
    const shipCoordinates = getShipCoordinates(
      coordinates,
      arrangement,
      ship.getLength(),
    );

    if (
      shipCoordinates === false ||
      !areCellsAvailable(shipCoordinates, this.#grid)
    ) {
      throw new Error("Unavailable");
    }

    for (const [x, y] of shipCoordinates) {
      this.#grid[x][y].ship = ship;
    }

    this.#unplacedShips.shift();
    this.#placedShips.push(ship);
  }

  receiveAttack([x, y]) {
    if (!(x >= 0 && x < 10) || !(y >= 0 && y < 10)) {
      throw new Error("Invalid Cooridinates");
    }

    const cell = this.#grid[x][y];

    if (cell.attacked) {
      return;
    }

    cell.attacked = true;

    if (cell.ship !== null) {
      cell.ship.hit();
    } else {
      this.#missedAttacks.add(`${x},${y}`);
    }
  }

  allShipsSunk() {
    for (const ship of this.#placedShips) {
      if (ship.isSunk() === false) {
        return false;
      }
    }
    return true;
  }

  getUnplacedShips() {
    return [...this.#unplacedShips];
  }

  getShipAt([x, y]) {
    return this.#grid[x][y].ship;
  }

  getMissedAttacks() {
    return new Set(this.#missedAttacks);
  }

  getGrid(){
    return this.#grid;
  }
}

export { GameBoard };
